import gsap from "gsap";

export function bindProjectHover(
  root: HTMLElement,
  preview: HTMLElement,
  setFocus: (index: number | null) => void,
) {
  const rows = [...root.querySelectorAll<HTMLElement>(".project-index-row")];
  const cards = [...preview.querySelectorAll<HTMLElement>("[data-preview]")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const xTo = gsap.quickTo(preview, "x", { duration: 0.29, ease: "power3" });
  const yTo = gsap.quickTo(preview, "y", { duration: 0.33, ease: "power3" });
  let active: number | null = null;
  let pointer: { x: number; y: number } | null = null;

  function move(x: number, y: number, immediate: boolean) {
    const left = gsap.utils.clamp(
      8,
      innerWidth - preview.offsetWidth - 8,
      x + 18,
    );
    const top = gsap.utils.clamp(
      8,
      innerHeight - preview.offsetHeight - 8,
      y + 20,
    );
    if (immediate || reduced.matches) {
      xTo.tween.pause();
      yTo.tween.pause();
      gsap.set(preview, { x: left, y: top });
    } else {
      xTo(left);
      yTo(top);
    }
  }

  function select(index: number | null) {
    const mouse = String(pointer !== null && index !== null);
    if (root.dataset.pointerPreview !== mouse)
      root.dataset.pointerPreview = mouse;
    if (active === index) return;
    // Update all loop copies and the cover together before the next paint.
    if (active !== null) cards[active].removeAttribute("data-shown");
    if (index !== null) cards[index].dataset.shown = "";
    rows.forEach((row, i) => {
      const project = i % cards.length;
      if (project === active || project === index)
        row.dataset.active = String(project === index);
    });
    active = index;
    root.dataset.previewActive = String(index !== null);
    setFocus(index);
  }

  function leave() {
    pointer = null;
    select(null);
  }

  // Native scrolling can move a different row under a stationary pointer.
  function refresh() {
    if (!pointer) return;
    const row = document
      .elementFromPoint(pointer.x, pointer.y)
      ?.closest<HTMLElement>(".project-index-row");
    const i = row ? rows.indexOf(row) : -1;
    select(i < 0 ? null : i % cards.length);
  }

  function follow(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !fine.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    move(pointer.x, pointer.y, active === null);
    refresh();
  }

  function exit() {
    if (pointer) leave();
  }

  function focus(event: FocusEvent) {
    const row = event.target;
    if (
      !(row instanceof HTMLElement) ||
      !row.matches(".project-index-row:focus-visible")
    )
      return;
    pointer = null;
    const box = row.getBoundingClientRect();
    move(
      Math.min(box.right - 10, innerWidth * 0.78),
      box.top + box.height * 0.25,
      true,
    );
    select(rows.indexOf(row) % cards.length);
  }

  function blur() {
    if (!pointer) leave();
  }

  // Restoring the list beneath a stationary mouse also fires pointerenter.
  // Start previews on actual movement so history navigation keeps focus.
  root.addEventListener("pointermove", follow);
  root.addEventListener("pointerleave", exit);
  root.addEventListener("pointercancel", exit);
  root.addEventListener("focusin", focus);
  root.addEventListener("focusout", blur);
  window.addEventListener("scroll", refresh, { passive: true });
  return {
    leave,
    destroy() {
      root.removeEventListener("pointermove", follow);
      root.removeEventListener("pointerleave", exit);
      root.removeEventListener("pointercancel", exit);
      root.removeEventListener("focusin", focus);
      root.removeEventListener("focusout", blur);
      window.removeEventListener("scroll", refresh);
      leave();
      xTo.tween.kill();
      yTo.tween.kill();
    },
  };
}
