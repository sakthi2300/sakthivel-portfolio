// Orthographic exploded view. World units are shared by all four boards.
export function mountStack(canvas) {
  const g = canvas.getContext("2d");
  const { sin, cos, PI } = Math,
    cyan = "#61efff",
    violet = "#c595ff",
    ice = "#e0faff",
    blue = "#619cff";
  let angle, C, S, t, scale, compact;
  function project(x, y, z) {
    return [x * C - y * S, 0.34 * (x * S + y * C) - z];
  }
  function grad(a, b, x, y, u, v) {
    let f = g.createLinearGradient(x, y, u, v);
    f.addColorStop(0, a);
    f.addColorStop(1, b);
    return f;
  }
  function path(points, line, fill, w = 1) {
    g.beginPath();
    points.forEach(([x, y]) => g.lineTo(x, y));
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    if (line) {
      g.strokeStyle = line;
      g.lineWidth = w;
      g.stroke();
    }
  }
  function dot(x, y, r, color, h = r) {
    g.beginPath();
    g.ellipse(x, y, r, h, 0, 0, 2 * PI);
    g.fillStyle = color;
    g.fill();
  }
  // Reuse the two soft halos instead of constructing gradients for each packet.
  function halo(color) {
    const image = document.createElement("canvas");
    image.width = image.height = 64;
    const ctx = image.getContext("2d");
    const fill = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    fill.addColorStop(0, color);
    fill.addColorStop(1, color + "00");
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 64, 64);
    return image;
  }
  const halos = { [cyan]: halo(cyan), [violet]: halo(violet) };
  function light(x, y, col, r = 2) {
    const radius = 7 * r;
    g.drawImage(halos[col], x - radius, y - radius, radius * 2, radius * 2);
    dot(x, y, r, ice);
  }
  function box(x, y, z, w, d, h, col = cyan, top = "#21476a") {
    let corners = [
      [x - w / 2, y - d / 2],
      [x + w / 2, y - d / 2],
      [x + w / 2, y + d / 2],
      [x - w / 2, y + d / 2],
    ];
    let a = corners.map(([i, j]) => project(i, j, z)),
      b = corners.map(([i, j]) => project(i, j, z + h));
    for (let i of [1, 2])
      path(
        [a[i], a[i + 1], b[i + 1], b[i]],
        col + "88",
        i === 2 ? "#123252" : "#211d49",
      );
    path(b, col, top, 1.15);
  }
  function wire(pts, col, k) {
    let a = pts.map((p) => project(...p));
    path(a, col + "65", null, 1.4);
    const vertical = a.length === 2;
    const progress = ((vertical ? 5 : 6) * phase + k) % 1;
    const position = progress * (a.length - 1);
    const n = Math.floor(position);
    const u = position - n;
    const [x, y] = a[n];
    const dx = a[n + 1][0] - x;
    const dy = a[n + 1][1] - y;
    const opacity = Math.min(1, progress * 8, (1 - progress) * 8);
    if (vertical) {
      for (let i = 1; i <= 5 && u > i * 0.03; i++) {
        g.globalAlpha = opacity * (6 - i) * 0.11;
        dot(x, y + dy * (u - i * 0.03), 1.25, col, 2);
      }
    }
    g.globalAlpha = opacity;
    light(x + dx * u, y + dy * u, col, vertical ? 2 : 1.7);
    g.globalAlpha = 1;
  }
  function label(x, y, str, skew = 0, size = 16) {
    size = compact ? 20 : size;
    skew = Math.max(-0.36, Math.min(0.36, skew));
    g.save();
    g.translate(x, y);
    g.transform(1, skew, 0, 1, 0, 0);
    g.font = "600 " + size + "px Arial";
    g.textAlign = "center";
    g.textBaseline = "middle";
    let w = g.measureText(str).width + 16;
    g.fillStyle = "#07172eef";
    g.strokeStyle = "#699ce6aa";
    g.lineWidth = 1;
    g.beginPath();
    g.roundRect(-w / 2, -size / 2 - 5, w, size + 10, 5);
    g.fill();
    g.stroke();
    g.fillStyle = ice;
    g.fillText(str, 0, 1);
    g.restore();
  }
  function screen(x, y, z, w, h, side, mode) {
    let [px, py] = project(x, y, z);
    g.save();
    g.translate(px, py);
    g.transform(side ? S : C, side ? -0.34 * C : 0.34 * S, 0, 1, 0, 0);
    g.translate(-w / 2, -h);
    function rect(x, y, w, h, c, r = 2) {
      g.fillStyle = c;
      g.beginPath();
      g.roundRect(x, y, w, h, r);
      g.fill();
    }
    rect(4, -3, w, h, "#475694", 6);
    rect(0, 0, w, h, grad("#174866", "#191839", 0, 0, w, h), 6);
    g.strokeStyle = side ? violet : cyan;
    g.stroke();
    rect(3, 3, w - 6, 13, "#a6f6ff33");
    [cyan, blue, violet].forEach((c, i) => dot(9 + i * 7, 9, 2, c));
    if (mode === 0) {
      rect(7, 21, w * 0.19, h - 28, "#06193099");
      for (let i = 0; i < 5; i++)
        rect(11, 28 + 9 * i, w * 0.13, 3, i ? blue : cyan);
      rect(
        w * 0.27,
        22,
        w * 0.68,
        h * 0.36,
        grad("#2898bb", "#7659c0", 0, 0, w, 0),
      );
      for (let i = 0; i < 3; i++)
        rect(w * (0.27 + i * 0.235), h * 0.63, w * 0.21, h * 0.29, "#9acfff55");
      path(
        Array.from({ length: 9 }, (_, i) => [
          w * (0.3 + i * 0.077),
          h * (0.48 - 0.018 * i + 0.04 * sin(i * 4 + 2 * t)),
        ]),
        ice,
        null,
        2,
      );
    } else if (mode === 1) {
      for (let i = 0; i < Math.floor((h - 22) / 7); i++) {
        g.globalAlpha = 0.84 + 0.16 * cos(3 * t - i * 0.7);
        let a = 8 + (i % 3) * 5;
        rect(a, 21 + i * 7, w * 0.23, 2.5, [cyan, blue, violet][i % 3]);
        rect(
          a + w * 0.26,
          21 + i * 7,
          w * (0.14 + 0.15 * (1 + sin(i))),
          2.5,
          "#b7ceef",
        );
      }
    } else {
      for (let i = 0; i < 6; i++)
        rect(
          6 + (i % 2) * (w / 2 - 3),
          21 + (Math.floor(i / 2) * (h - 24)) / 3,
          w / 2 - 9,
          (h - 32) / 3,
          [blue, "#9f87fb", "#54cce3"][i % 3],
        );
    }
    g.restore();
  }
  function rack(x, y, z, col) {
    for (let i = 0; i < 3; i++) {
      let h = z + 14 * i;
      box(x, y, h, 52, 40, 11, col);
      for (let j = 0; j < 3; j++)
        dot(
          ...project(x - 18 + j * 6, y + 20, h + 5),
          1.5 + 0.3 * cos(4 * t - i - j),
          j === 0 ? ice : col,
        );
    }
  }
  function db(x, y, z, col) {
    let [u, v] = project(x, y, z);
    for (let i = 0; i < 3; i++) {
      let b = v - 15 * i;
      let f = grad("#092c53", col, u - 23, b, u + 25, b);
      dot(u, b, 24, f, 8);
      g.fillStyle = f;
      g.fillRect(u - 24, b - 12, 48, 12);
      g.globalAlpha = 0.87 + 0.13 * cos(3 * t - i);
      dot(u, b - 12, 24, col, 8);
      g.globalAlpha = 1;
      dot(u, b - 13, 22, "#19356488", 6);
    }
  }
  function chip(x, y, z, col, caption) {
    for (let i = -16; i <= 16; i += 8)
      for (let s of [-1, 1])
        path(
          [
            project(x + s * 23, y + i, z + 4),
            project(x + s * 32, y + i, z + 4),
          ],
          col,
          null,
          2,
        );
    box(x, y, z, 46, 46, 10, col);
    box(x, y, z + 10, 30, 30, 3, col, col + "aa");
    const [cx, cy] = project(x, y, z + 14);
    light(cx, cy, col, 3);
    if (caption) label(cx, cy - 22, caption, (0.34 * (S - C)) / (S + C), 17);
  }
  // Integer harmonics of a single cycle keep every effect continuous at wrap.
  const cycleMs = 12000;
  let phase;
  function draw(clock) {
    phase = (clock % cycleMs) / cycleMs;
    t = phase * 2 * PI;
    angle = 0.74 + 0.24 * sin(t);
    C = cos(angle);
    S = sin(angle);
    g.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height * 0.812);
    g.clearRect(
      -canvas.width / scale,
      -canvas.height / scale,
      (2 * canvas.width) / scale,
      (2 * canvas.height) / scale,
    );
    g.lineJoin = "round";
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.ellipse(0, 14, 192 + i * 10, 65 + i * 3.6, 0, 0, PI * 2);
      g.strokeStyle = "#477fc75a";
      g.lineWidth = 1;
      g.setLineDash([12 + i * 8, 9 + i]);
      const period = 21 + i * 9;
      g.lineDashOffset = phase * period * Math.round(180 / period) * (i % 2 ? 1 : -1);
      g.stroke();
    }
    g.setLineDash([]);
    const captions = [
      ["Docker", "AWS"],
      ["MySQL", "MongoDB"],
      ["Spring Boot", "Node.js"],
      ["Angular", "React"],
    ];
    let prev;
    for (let i = 0; i < 4; i++) {
      let z = i * 122 + 4 * sin(t * 3 - i * 0.7);
      if (i)
        for (let s of [-1, 1])
          for (let j = 0; j < 3; j++) {
            let x = s * 111 + j * 5;
            wire(
              [
                [x, -x, prev],
                [x, -x, z - 10],
              ],
              s < 0 ? cyan : violet,
              j * 0.31 + i * 0.17,
            );
          }
      prev = z;

      box(
        0,
        0,
        z - 10,
        302,
        302,
        10,
        "#78adff",
        grad("#13506a", "#362359", -204, 0, 204, 0),
      );
      for (let k = 0; k < 3; k++) {
        let a = 144 - k * 6;
        path(
          [
            [-a, -a],
            [a, -a],
            [a, a],
            [-a, a],
            [-a, -a],
          ].map(([x, y]) => project(x, y, z + 1)),
          k ? "#8fbfff28" : "#77eaff99",
        );
      }
      for (let s of [-1, 1])
        for (let j = 0; j < 3; j++) {
          let p = 10 * j;
          wire(
            [
              [s * 108, -s * 87 + p, z + 1],
              [s * 48, -s * 87 + p, z + 1],
              [s * 48, p, z + 1],
              [p, p, z + 1],
              [p, 90, z + 1],
            ],
            s < 0 ? cyan : violet,
            j * 0.27 + i * 0.11,
          );
        }
      if (i === 0) {
        rack(-89, 81, z, cyan);
        for (let a = 0; a < 3; a++)
          for (let b = 0; b < 2; b++)
            box(12 + a * 21, 76 + b * 21, z, 18, 18, 18, cyan, "#2875ac");
        let [x, y] = project(91, -74, z + 1);
        g.save();
        g.translate(x, y - 15);
        g.shadowColor = violet;
        g.shadowBlur = 14 + 3 * sin(2 * t);
        dot(-19, 0, 14, blue);
        dot(0, -10, 21, blue);
        dot(20, -1, 15, blue);
        g.fillStyle = blue;
        g.fillRect(-20, -8, 41, 22);
        g.restore();
      } else if (i === 1) {
        db(-90, 83, z, cyan);
        db(91, -82, z, violet);
        screen(45, 69, z, 70, 44, true, 2);
      } else if (i === 2) {
        rack(-88, 82, z, cyan);
        chip(82, -83, z, violet);
        chip(68, 68, z, cyan, "Java");
      } else {
        screen(-58, -52, z, 165, 105, false, 0);
        screen(70, -78, z, 80, 88, true, 2);
        screen(-57, 69, z, 51, 95, false, 2);
        screen(54, 54, z, 90, 58, false, 1);
      }
      for (let s of [-1, 1]) {
        let p = s < 0 ? project(0, 151, z) : project(151, 0, z);
        label(
          p[0],
          p[1] + 5,
          captions[i][s < 0 ? 0 : 1],
          s < 0 ? (0.34 * S) / C : (-0.34 * C) / S,
          17,
        );
      }
    }
    if (compact) return;
    for (let s of [-1, 1]) {
      let x = 224 * s;
      path(
        [
          [x, -70],
          [x, -274],
          [x * 0.8, -302],
          [x * 0.8, -418],
        ],
        "#619cff88",
        null,
        1,
      );
      const travel = (phase * 3 + (s + 1) * 0.25) % 1;
      g.globalAlpha = sin(PI * travel) ** 2;
      light(
        x,
        -75 - travel * 190,
        s < 0 ? cyan : violet,
        2.2,
      );
      g.globalAlpha = 1;
      label(x, -172 + 7 * sin(2 * t + s), s < 0 ? "Git" : "JPA", s * 0.24);
      label(
        x * 0.84,
        -409 + 6 * sin(2 * t + s),
        s < 0 ? "RxJS" : "TypeScript",
        s * 0.2,
        15,
      );
      label(x, -293 + 6 * cos(2 * t + s), s < 0 ? "REST" : "JWT", s * 0.18, 15);
    }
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
    const d = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * d);
    canvas.height = Math.round(canvas.clientHeight * d);
    compact = canvas.clientWidth < 470;
    scale = Math.min(canvas.width / (compact ? 504 : 550), canvas.height / 688);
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
