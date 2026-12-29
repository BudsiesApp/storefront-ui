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
        jest
          .spyOn(component.element, "getBoundingClientRect")
          .mockReturnValue({ top: 700, bottom: 750 });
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
  });
});
