import { mount, shallowMount } from "@vue/test-utils";
import SfSelect from "./SfSelect.vue";
import { onMediaMatch } from "../../../utilities/mobile-observer";

describe("SfSelect.vue", () => {
  it("renders a component", () => {
    const component = shallowMount(SfSelect);
    expect(component.contains(".sf-select")).toBe(true);
  });

  describe("when a long list opens", () => {
    const optionCount = 20;
    let scrolls;
    let component;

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
          maxHeight: select.querySelector("ul").style.maxHeight,
          isFlipped: select.classList.contains("sf-select--is-flipped"),
        });
      };
      jest
        .spyOn(HTMLElement.prototype, "offsetHeight", "get")
        .mockReturnValue(40);
      jest.spyOn(document.body, "clientHeight", "get").mockReturnValue(800);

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

    // Places the field on the screen, with the list 16px below it, or above it when flipped
    const placeField = (top, bottom) => {
      const dropdown = component.find(".sf-select__dropdown").element;

      jest
        .spyOn(dropdown.parentNode, "getBoundingClientRect")
        .mockReturnValue({ top, bottom });
      jest
        .spyOn(dropdown, "getBoundingClientRect")
        .mockImplementation(() =>
          component.classes("sf-select--is-flipped")
            ? { top: 0, bottom: top - 16 }
            : { top: bottom + 16, bottom: 0 }
        );
    };

    afterEach(() => {
      component.destroy();
      onMediaMatch({ matches: false });
      delete Element.prototype.scrollIntoView;
      jest.restoreAllMocks();
    });

    it.each([
      ["downward on desktop", false, false],
      ["upward on mobile", true, true],
    ])(
      "reveals the list and then the selection after layout, %s",
      async (_, isMobile, isFlipped) => {
        onMediaMatch({ matches: isMobile });
        placeField(700, 750);
        await settle();

        const list = component.find("ul").element;
        const expected = [list, list.children[optionCount - 1]].map(
          (target) => ({
            target,
            options: { block: "nearest" },
            maxHeight: "200px",
            isFlipped,
          })
        );

        for (let opening = 0; opening < 2; opening++) {
          scrolls = [];
          component.trigger("click");
          await settle();

          expect(scrolls).toEqual(expected);

          component.trigger("click");
          await settle();
        }
      }
    );

    it.each([
      ["below", 8, 50, false],
      ["above", 270, 312, true],
    ])(
      "fits the list %s the field on a short mobile screen",
      async (_, top, bottom, isFlipped) => {
        jest.spyOn(document.body, "clientHeight", "get").mockReturnValue(320);
        jest
          .spyOn(HTMLElement.prototype, "offsetHeight", "get")
          .mockReturnValue(60);
        onMediaMatch({ matches: true });
        placeField(top, bottom);
        await settle();

        for (let opening = 0; opening < 2; opening++) {
          component.trigger("click");
          await settle();

          expect(component.find("ul").element.style.maxHeight).toBe("254px");
          expect(component.classes("sf-select--is-flipped")).toBe(isFlipped);

          component.trigger("click");
          await settle();
        }
      }
    );
  });
});
