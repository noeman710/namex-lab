// Rasterize the existing vector once so the fold follows the die-cut edge.
export function prepareSticker(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  const style = getComputedStyle(svg);
  const { width, height } = svg.viewBox.baseVal;
  copy.setAttribute("width", String(width * 3));
  copy.setAttribute("height", String(height * 3));
  copy.style.color = style.color;
  for (const token of ["--sweep-pink", "--sweep-lime"]) {
    copy.style.setProperty(token, style.getPropertyValue(token));
  }
  const img = new Image();
  img.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(copy));
  return img;
}

export function beginPeel(button: HTMLButtonElement, image: HTMLImageElement) {
  const canvas = button.querySelector("canvas")!;
  const ctx = canvas.getContext("2d")!;
  if (!ctx || !image.naturalWidth) return;
  const w = button.offsetWidth,
    h = button.offsetHeight;
  const rotation =
    (parseFloat(getComputedStyle(button).rotate) * Math.PI) / 180;
  const side = Math.ceil(3.3 * Math.hypot(w, h));
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.height = Math.ceil(side * ratio);
  canvas.style.width = canvas.style.height = side + "px";
  const mid = side / 2;
  let angle = 0,
    extent = 0,
    amount = 0;
  function animate(duration: number, draw: (t: number) => void) {
    const start = performance.now();
    let frame = requestAnimationFrame(tick);
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      draw(t);
      if (t < 1) frame = requestAnimationFrame(tick);
      else delete button.dataset.peeling;
    }
    return () => cancelAnimationFrame(frame);
  }

  function paint(progress: number) {
    const fold = extent * (progress - 0.5);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, side, side);
    ctx.translate(mid, mid);
    ctx.rotate(angle);
    ctx.save();
    ctx.beginPath();
    ctx.rect(fold, -side, side, side * 2);
    ctx.clip();

    // Reflect the lifted portion across the moving crease, then shade
    // just its alpha silhouette with a narrow highlight and a soft curl.
    ctx.save();
    ctx.translate(2 * fold, 0);
    ctx.scale(-1, 1);
    ctx.rotate(-angle);
    ctx.drawImage(image, -w / 2, -h / 2, w, h);
    ctx.restore();
    const paper = ctx.createLinearGradient(fold, 0, fold + extent * 0.48, 0);
    paper.addColorStop(0, "#a6a29b");
    paper.addColorStop(0.055, "#fffef8");
    paper.addColorStop(0.23, "#edeae4");
    paper.addColorStop(0.65, "#c6c3c0");
    paper.addColorStop(1, "#f5f3ec");
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = paper;
    ctx.fillRect(fold, -side, side, side * 2);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "destination-over";
    ctx.rotate(-angle);
    ctx.drawImage(image, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
  return {
    pull(dx: number, dy: number) {
      angle = Math.atan2(dy, dx) - rotation;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      extent = button.dataset.round ? w : Math.abs(w * c) + Math.abs(h * s);
      amount = Math.min(1, Math.hypot(dx, dy) / (1.55 * extent));
      button.dataset.peeling = "";
      paint(amount);
      return amount;
    },
    // The loose sticker turns face-up around the same axis as the fold.
    // Offset the first frame to meet the peeled edge before following the hand.
    unfold(dx: number, dy: number) {
      const offset = extent - Math.hypot(dx, dy);
      function flip(t: number) {
        const scale = -Math.cos(t * Math.PI);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, side, side);
        ctx.translate(mid, mid);
        ctx.rotate(angle);
        ctx.translate(offset * (1 - t) ** 2, 0);
        ctx.scale(scale, 1);
        ctx.rotate(-angle);
        ctx.drawImage(image, -w / 2, -h / 2, w, h);
        if (scale < 0) {
          ctx.globalCompositeOperation = "source-atop";
          ctx.fillStyle = "#edeae4f2";
          ctx.fillRect(-w / 2, -h / 2, w, h);
          ctx.globalCompositeOperation = "source-over";
        }
      }
      flip(0);
      return animate(230, flip);
    },
    rewind() {
      return animate(260, (t) => paint(amount * (1 - t) ** 3));
    },
  };
}
