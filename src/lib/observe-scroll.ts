// Start just before a pinned section comes into view. Sync once more on exit
// so a fast swipe can't leave the following section clipped or translated.
export function observeScroll(section: HTMLElement, schedule: () => void) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting)
        window.addEventListener("scroll", schedule, { passive: true });
      else window.removeEventListener("scroll", schedule);
      schedule();
    },
    { rootMargin: "300px 0px" },
  );
  observer.observe(section);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
  };
}
