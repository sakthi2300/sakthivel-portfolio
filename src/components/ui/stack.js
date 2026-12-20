import { drawPlatform, drawStack } from "./metal";

export function mountStack(canvas) {
  canvas.setAttribute("aria-label", "Frontend: Angular and React. Backend: Express.js and Spring Boot. Database: MySQL and MongoDB. Cloud: AWS, Docker and Cloudflare.");
  const g = canvas.getContext("2d");
  const cycleMs = 12000;
  let scale;

  function draw(clock) {
    g.resetTransform();
    g.clearRect(0, 0, canvas.width, canvas.height);
    const widthScale = Math.min(canvas.width / 640, scale * 1.16);
    g.setTransform(widthScale, 0, 0, scale, canvas.width / 2, (canvas.height - 530 * scale) / 2);
    g.save();
    g.translate(0, 45);
    drawPlatform(g);
    g.restore();
    drawStack(g, clock / cycleMs);
  }

  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const interval = 1000 / 30;
  let visible = false;
  let elapsed = 0;
  let previous = 0;
  let nextPaint = 0;
  let frame;

  function loop(now) {
    if (now >= nextPaint) {
      elapsed = (elapsed + Math.max(0, now - previous)) % cycleMs;
      previous = now;
      nextPaint = now + interval - ((now - nextPaint) % interval);
      draw(elapsed);
    }
    frame = requestAnimationFrame(loop);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || !scale) return;
    draw(media.matches ? 0 : elapsed);
    if (!media.matches) {
      previous = performance.now();
      nextPaint = previous + interval;
      frame = requestAnimationFrame(loop);
    }
  }

  function resize() {
    const pixelRatio = Math.min(2, Math.max(1.5, devicePixelRatio));
    canvas.width = Math.round(canvas.clientWidth * pixelRatio);
    canvas.height = Math.round(canvas.clientHeight * pixelRatio);
    scale = Math.min(canvas.width / 640, canvas.height / 530);
    refresh();
  }

  const size = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  size.observe(canvas);
  visibility.observe(canvas);
  media.addEventListener("change", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    visible = false;
    size.disconnect();
    visibility.disconnect();
    media.removeEventListener("change", refresh);
    document.removeEventListener("visibilitychange", refresh);
    cancelAnimationFrame(frame);
  };
}
