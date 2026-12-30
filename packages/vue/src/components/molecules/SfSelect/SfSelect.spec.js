import { mount, shallowMount } from "@vue/test-utils";
import SfSelect from "./SfSelect.vue";
import {
  onMediaMatch,
  setupListener,
} from "../../../utilities/mobile-observer";

describe("SfSelect.vue", () => {
  it("renders a component", () => {
    const component = shallowMount(SfSelect);
    expect(component.contains(".sf-select")).toBe(true);
  });

  describe("when a long list opens", () => {
    const optionCount = 20;
    let scrolls;
    let component;
    let prefersReducedMotion;

    const settle = async () => {
      for (let tick = 0; tick < 3; tick++) {
        await component.vm.$nextTick();
      }
    };

    beforeEach(() => {
      scrolls = [];
      Element.prototype.scrollIntoView = function (options) {
        const select = this.closest(".sf-select");

        scrolls.push({
          target: this,
          options,
          listScrollTop: select.querySelector("ul").scrollTop,
          maxHeight: select.querySelector("ul").style.maxHeight,
          isFlipped: select.classList.contains("sf-select--is-flipped"),
        });
      };
      jest
        .spyOn(HTMLElement.prototype, "offsetHeight", "get")
        .mockReturnValue(40);
      jest.spyOn(document.body, "clientHeight", "get").mockReturnValue(800);
      prefersReducedMotion = false;
      window.matchMedia = (query) => ({
        matches: prefersReducedMotion && query.includes("reduced-motion"),
        addListener() {},
        removeListener() {},
      });
      setupListener();

      component = mount(SfSelect, {
        sync: false,
        propsData: { selected: optionCount - 1 },
        slots: {
          default: Array.from(
            { length: optionCount },
            (_, value) =>
              `<SfSelectOption :value="${value}">${value}</SfSelectOption>`
          ),
        },
      });
    });

    afterEach(() => {
      component.destroy();
      onMediaMatch({ matches: false });
      delete Element.prototype.scrollIntoView;
      delete window.matchMedia;
      jest.restoreAllMocks();
    });

    // Puts the selected last option below the visible part of the 200px list
    const placeSelectionBelowList = () => {
      const list = component.find("ul").element;

      jest
        .spyOn(list, "getBoundingClientRect")
        .mockReturnValue({ top: 0, bottom: 200, height: 200 });
      jest
        .spyOn(list.children[optionCount - 1], "getBoundingClientRect")
        .mockReturnValue({ top: 760, bottom: 800 });
      Object.defineProperty(list, "scrollTop", { value: 0, writable: true });

      return list;
    };

    it.each([
      ["downward on desktop", false, false, false, "smooth"],
      ["upward on mobile", true, true, false, "smooth"],
      ["at once with reduced motion", false, false, true, "auto"],
    ])(
      "shows the selection and then glides to the list after layout, %s",
      async (_, isMobile, isFlipped, reducedMotion, behavior) => {
        prefersReducedMotion = reducedMotion;
        onMediaMatch({ matches: isMobile });
        jest
          .spyOn(component.element, "getBoundingClientRect")
          .mockReturnValue({ top: 700, bottom: 750 });
        await settle();
        const list = placeSelectionBelowList();

        for (let opening = 0; opening < 2; opening++) {
          scrolls = [];
          list.scrollTop = 0;
          component.trigger("click");
          await settle();

          expect(scrolls).toEqual([
            {
              target: list,
              options: { block: "nearest", behavior },
              listScrollTop: 600,
              maxHeight: "200px",
              isFlipped,
            },
          ]);

          component.trigger("click");
          await settle();
        }
      }
    );

    it.each(["ArrowUp", "ArrowDown", "Home", "End"])(
      "keeps the whole list in view at once on %s",
      async (key) => {
        await settle();
        const list = placeSelectionBelowList();
        component.trigger("click");
        await settle();
        scrolls = [];

        component.find('[role="combobox"]').trigger("keydown", { key });

        expect(
          scrolls.map(({ target, options }) => ({ target, options }))
        ).toEqual([
          { target: list, options: { block: "nearest", behavior: "auto" } },
        ]);
      }
    );
  });
});
