import { RefObject, useEffect } from "react";

const SETTLE = 130; // ms without movement before the page counts as stopped
const CATCH = 0.5; // how near the section must be, as a share of the screen
const RELEASE = 0.7; // how far away it must get before it can catch again

// Gently lines a section up with the screen when someone scrolls to it and stops.
// It catches once, only on the way in, so scrolling on is never pulled back.
export function useMagnet(section: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let armed = true;
    let scrolling = false; // by wheel, touch or keys, not by a link or scrollbar
    let touching = false;
    let timer = 0;
    let from = Infinity; // distance when the page last stopped

    // Distance from here to the section sitting centred below the sticky menu
    const offset = () => {
      const el = section.current!;
      const nav =
        document.querySelector<HTMLElement>(".site-nav")?.offsetHeight ?? 0;
      const spare = innerHeight - nav - el.offsetHeight;
      return el.getBoundingClientRect().top - nav - Math.max(0, spare / 2);
    };

    const settle = () => {
      if (touching) return;
      const distance = offset();
      const away = Math.abs(distance);
      const arriving = armed && scrolling && away < from;
      scrolling = false;
      from = away;
      if (away <= 2) armed = false; // already in place, e.g. from a menu link
      if (!arriving || away <= 2 || away > innerHeight * CATCH) return;
      armed = false;
      window.scrollTo({ top: scrollY + distance, behavior: "smooth" });
    };

    const wait = () => {
      clearTimeout(timer);
      timer = window.setTimeout(settle, SETTLE);
    };
    const onScroll = () => {
      if (Math.abs(offset()) > innerHeight * RELEASE) armed = true;
      wait();
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) scrolling = true;
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(e.key))
        scrolling = true;
    };
    const onTouchMove = () => {
      scrolling = true;
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      wait();
    };
    const onPress = (e: PointerEvent) => {
      if (e.pointerType === "mouse") scrolling = false;
    };

    const passive = { passive: true };
    addEventListener("scroll", onScroll, passive);
    addEventListener("wheel", onWheel, passive);
    addEventListener("keydown", onKey);
    addEventListener("touchmove", onTouchMove, passive);
    addEventListener("touchend", onTouchEnd, passive);
    addEventListener("touchcancel", onTouchEnd, passive);
    addEventListener("pointerdown", onPress, passive);
    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", onScroll);
      removeEventListener("wheel", onWheel);
      removeEventListener("keydown", onKey);
      removeEventListener("touchmove", onTouchMove);
      removeEventListener("touchend", onTouchEnd);
      removeEventListener("touchcancel", onTouchEnd);
      removeEventListener("pointerdown", onPress);
    };
  }, [section]);
}
