import { useEffect, useRef } from "react";

const trailLifetime = 1500;
const trailSpacing = 8;
const trailRadius = 155;
const maxTrailPoints = 32;
const cellWidth = 22;
const cellHeight = 22;

const MatrixSpotlight = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const supportsPointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const canvas = canvasRef.current;
    if (!supportsPointer || prefersReducedMotion || !canvas) return undefined;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("The browser could not create the matrix trail canvas.");
    }

    let trail = [];
    let cursor = null;
    let animationFrame = 0;

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const renderTrail = () => {
      const now = performance.now();
      trail = trail.filter((point) => now - point.createdAt < trailLifetime);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const visiblePoints = cursor
        ? [...trail, { ...cursor, createdAt: now }]
        : trail;

      if (visiblePoints.length === 0) {
        animationFrame = 0;
        return;
      }

      const minX = Math.min(...visiblePoints.map((point) => point.x)) - trailRadius;
      const maxX = Math.max(...visiblePoints.map((point) => point.x)) + trailRadius;
      const minY = Math.min(...visiblePoints.map((point) => point.y)) - trailRadius;
      const maxY = Math.max(...visiblePoints.map((point) => point.y)) + trailRadius;
      const maxColumn = Math.ceil(window.innerWidth / cellWidth);
      const maxRow = Math.ceil(window.innerHeight / cellHeight);

      context.font = "15px 'Courier New', monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "#51ff9a";
      context.shadowColor = "rgb(60 255 145 / 90%)";
      context.shadowBlur = 12;

      for (
        let row = Math.max(0, Math.floor(minY / cellHeight));
        row <= Math.min(maxRow, Math.ceil(maxY / cellHeight));
        row += 1
      ) {
        for (
          let column = Math.max(0, Math.floor(minX / cellWidth));
          column <= Math.min(maxColumn, Math.ceil(maxX / cellWidth));
          column += 1
        ) {
          const x = column * cellWidth + cellWidth / 2;
          const y = row * cellHeight + cellHeight / 2;
          let intensity = 0;

          for (const point of visiblePoints) {
            const distance = Math.hypot(x - point.x, y - point.y);
            if (distance >= trailRadius) continue;
            const age = Math.max(0, (now - point.createdAt) / trailLifetime);
            const strength = (1 - age) * (1 - distance / trailRadius);
            intensity = Math.max(intensity, strength);
          }

          if (intensity <= 0.04) continue;

          context.globalAlpha = intensity;
          context.fillText((row * 13 + column * 7) % 2 ? "1" : "0", x, y);
        }
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;
      animationFrame = trail.length
        ? window.requestAnimationFrame(renderTrail)
        : 0;
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;
      cursor = { x: event.clientX, y: event.clientY };
      const lastPoint = trail[trail.length - 1];
      if (
        lastPoint &&
        Math.hypot(event.clientX - lastPoint.x, event.clientY - lastPoint.y) <
          trailSpacing
      ) {
        if (!animationFrame) {
          animationFrame = window.requestAnimationFrame(renderTrail);
        }
        return;
      }

      trail.push({ ...cursor, createdAt: performance.now() });
      if (trail.length > maxTrailPoints) trail.shift();
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(renderTrail);
      }
    };
    const handlePointerLeave = () => {
      cursor = null;
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(renderTrail);
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      aria-hidden="true"
      className="matrix-trail-canvas"
      ref={canvasRef}
    />
  );
};

export default MatrixSpotlight;
