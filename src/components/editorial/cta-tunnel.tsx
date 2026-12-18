"use client";

import { useEffect, useRef } from "react";

export function CtaTunnel() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let dispose: (() => void) | undefined;
    // Keep the 3D bundle and textures out of the initial page load.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!canvas.getContext("webgl2", { antialias: true, alpha: false }))
          return;
        void import("./tunnel-scene")
          .then(({ mountTunnel }) => {
            if (!disposed) dispose = mountTunnel(canvas);
          })
          .catch(() => {
            // The static background and contact link work without WebGL.
            canvas.removeAttribute("data-ready");
          });
      },
      { rootMargin: "1600px" },
    );
    observer.observe(canvas);
    return () => {
      disposed = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return <canvas ref={ref} className="cta-tunnel" aria-hidden="true" />;
}
