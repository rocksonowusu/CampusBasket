/**
 * "Fly to basket": clones a product photo and arcs it into whichever basket is on screen
 * (desktop basket panel, header basket button, or the phone tab-bar basket).
 * Targets opt in with a data-basket-target attribute. Skipped for reduced motion.
 */
export function flyToBasket(source: Element | null | undefined) {
  if (!source || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // lower data-basket-target number wins (the desktop basket panel is 1)
  const ranked = [...document.querySelectorAll<HTMLElement>("[data-basket-target]")].sort(
    (a, b) => Number(a.dataset.basketTarget || 9) - Number(b.dataset.basketTarget || 9),
  );
  const target = ranked.find((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= window.innerHeight;
  });
  if (!target) return;

  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = Math.min(from.width, from.height, 140);

  const ghost = source.cloneNode(true) as HTMLElement;
  ghost.removeAttribute("data-fly");
  ghost.querySelectorAll("span.absolute").forEach((b) => b.remove()); // drop "-40%" / "only 3 left" badges
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${from.left + (from.width - size) / 2}px`,
    top: `${from.top + (from.height - size) / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    margin: "0",
    borderRadius: "999px",
    overflow: "hidden",
    zIndex: "70",
    pointerEvents: "none",
    boxShadow: "0 12px 30px -10px rgba(24,32,27,0.45)",
  });
  document.body.appendChild(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const lift = Math.min(160, Math.abs(dy) * 0.35 + 60);

  const anim = ghost.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - lift}px) scale(0.6)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.12)`, opacity: 0.4 },
    ],
    { duration: 720, easing: "cubic-bezier(0.45, 0, 0.25, 1)" },
  );
  const done = () => {
    ghost.remove();
    target.animate([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], {
      duration: 380,
      easing: "cubic-bezier(0.3, 1.6, 0.5, 1)",
    });
  };
  anim.onfinish = done;
  anim.oncancel = () => ghost.remove();
}
