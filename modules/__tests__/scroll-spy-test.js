import expect from "expect";
import sinon from "sinon";
import scrollSpy from "../mixins/scroll-spy.js";

describe("Scroll spy", () => {
  [
    { name: "cancels a pending scroll callback on unmount", shouldUnmount: true },
    { name: "delivers a pending scroll callback while mounted", shouldUnmount: false },
  ].forEach(({ name, shouldUnmount }) => {
    it(name, () => {
      const container = document.createElement("div");
      const clock = sinon.useFakeTimers();
      const onScroll = sinon.spy();
      const unmount = scrollSpy.mount(container, 20);

      try {
        scrollSpy.addSpyHandler(onScroll, container);
        container.dispatchEvent(new Event("scroll"));
        container.dispatchEvent(new Event("scroll"));
        expect(onScroll.callCount).toBe(1);

        if (shouldUnmount) unmount();
        clock.tick(20);

        expect(onScroll.callCount).toBe(shouldUnmount ? 1 : 2);
      } finally {
        if (scrollSpy.isMounted(container)) unmount();
        clock.restore();
      }
    });
  });
});
