/**
 * Lets a mouse drag a screen the way a finger does, with momentum, and keeps
 * the wheel inside it. Every live app in the iPhone loads it for its whole
 * page; the portfolio loads it for the phone only ([data-drag-scroll]).
 */
(() => {
  const isApp = location.pathname.startsWith("/apps/");
  const style = document.createElement("style");
  if (isApp) style.textContent = `
    * { overscroll-behavior: contain; scrollbar-width: none; }
    html { user-select: none; -webkit-user-select: none; }
    input, textarea, [contenteditable=true] { user-select: text; -webkit-user-select: text; }
    *::-webkit-scrollbar { display: none; }
    html.dragging, html.dragging * { cursor: grabbing !important; user-select: none !important; -webkit-user-select: none !important; }
  `;
  document.head.append(style);

  const START = 6;
  const FRICTION = 0.95;
  let drag = null;
  let glide = 0;
  let blockClick = false;

  const scrollsOn = (element, axis) => {
    const isX = axis === "x";
    const room = isX
      ? element.scrollWidth - element.clientWidth
      : element.scrollHeight - element.clientHeight;
    return room > 1 && /auto|scroll/.test(getComputedStyle(element)[isX ? "overflowX" : "overflowY"]);
  };

  /** The nearest list that scrolls this way, unless the app handles the drag itself. */
  const findScroller = (target, axis) => {
    for (let element = target; element; element = element.parentElement) {
      if (scrollsOn(element, axis)) return element;
      if (getComputedStyle(element).touchAction === "none") return null;
      if (!isApp && element.hasAttribute("data-drag-scroll")) return null;
    }
    return null;
  };

  const release = (scroller, snap) => {
    if (!snap || snap === "none") return;
    // Turning snapping back on jumps, so glide to the nearest card first.
    const origin = scroller.getBoundingClientRect().left;
    const nearest = [...scroller.querySelectorAll("*")]
      .filter((child) => getComputedStyle(child).scrollSnapAlign !== "none")
      .map((child) => child.getBoundingClientRect().left - origin)
      .sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    if (nearest) scroller.scrollBy({ left: nearest, behavior: "smooth" });
    setTimeout(() => (scroller.style.scrollSnapType = ""), 400);
  };

  addEventListener(
    "pointerdown",
    (event) => {
      cancelAnimationFrame(glide);
      blockClick = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      if (!isApp && !event.target.closest?.("[data-drag-scroll]")) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable=true]")) return;
      drag = { target: event.target, x: event.clientX, y: event.clientY, scroller: null };
    },
    true,
  );

  addEventListener(
    "pointermove",
    (event) => {
      if (!drag) return;
      if (!event.buttons) return end();
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.scroller) {
        if (Math.hypot(dx, dy) < START) return;
        drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        drag.scroller = findScroller(drag.target, drag.axis);
        if (!drag.scroller) return void (drag = null);
        drag.snap = getComputedStyle(drag.scroller).scrollSnapType;
        drag.scroller.style.scrollSnapType = "none";
        drag.from = drag.axis === "x" ? drag.scroller.scrollLeft : drag.scroller.scrollTop;
        drag.speed = 0;
        drag.last = drag.axis === "x" ? event.clientX : event.clientY;
        drag.time = event.timeStamp;
        drag.origin = drag.last;
        document.documentElement.classList.add("dragging");
        blockClick = true;
      }
      const at = drag.axis === "x" ? event.clientX : event.clientY;
      const time = Math.max(1, event.timeStamp - drag.time);
      drag.speed = 0.7 * ((drag.last - at) / time) * 16 + 0.3 * drag.speed;
      drag.last = at;
      drag.time = event.timeStamp;
      drag.scroller[drag.axis === "x" ? "scrollLeft" : "scrollTop"] = drag.from + drag.origin - at;
    },
    true,
  );

  function end(event) {
    const done = drag;
    drag = null;
    document.documentElement.classList.remove("dragging");
    if (!done?.scroller) return;
    const side = done.axis === "x" ? "scrollLeft" : "scrollTop";
    const isStill = event && event.timeStamp - done.time > 80;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let speed = isStill || reduced ? 0 : done.speed;
    let position = done.scroller[side];
    const step = () => {
      if (Math.abs(speed) < 0.4) return release(done.scroller, done.snap);
      position += speed;
      speed *= FRICTION;
      done.scroller[side] = position;
      glide = requestAnimationFrame(step);
    };
    step();
  }
  addEventListener("pointerup", end, true);
  addEventListener("pointercancel", end, true);
  addEventListener("blur", () => end());

  // The phone keeps the wheel: where nothing is left to scroll, the page behind it stays still.
  if (isApp) {
    addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey || event.defaultPrevented) return;
        const isX = Math.abs(event.deltaX) > Math.abs(event.deltaY);
        const scroller = findScroller(event.target, isX ? "x" : "y");
        const delta = isX ? event.deltaX : event.deltaY;
        const position = scroller && (isX ? scroller.scrollLeft : scroller.scrollTop);
        const room = scroller && (isX ? scroller.scrollWidth - scroller.clientWidth : scroller.scrollHeight - scroller.clientHeight);
        if (!scroller || (delta > 0 ? position >= room - 1 : position <= 0)) event.preventDefault();
      },
      { passive: false },
    );
  }

  // A drag that ends on a button is not a tap.
  addEventListener(
    "click",
    (event) => {
      if (!blockClick) return;
      blockClick = false;
      event.preventDefault();
      event.stopPropagation();
    },
    true,
  );
  addEventListener(
    "dragstart",
    (event) => {
      if (isApp || event.target.closest?.("[data-drag-scroll]")) event.preventDefault();
    },
    true,
  );
})();
