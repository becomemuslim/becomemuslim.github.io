// Artwork stays local. All coordinates in the prayer scene are relative to the mat.
const practiceArt = (() => {
  const wash = [
    "drop",
    "hands",
    "mouth",
    "nose",
    "face",
    "arm",
    "head",
    "ears",
    "foot",
  ];
  function ablution(host, tile) {
    const pos = [
      [55, 75],
      [59, 50],
      [43, 60],
      [70, 55],
      [50, 48],
      [48, 63],
      [50, 20],
      [54, 42],
      [54, 69],
    ][tile];
    host.innerHTML = `<div class="wash-art" style="background-position:${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%">
<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(${pos.join(" ")})">
${[
  [-10, 2],
  [5, 10],
  [14, -6],
  [-2, -7],
  [-13, 7],
]
  .map(
    ([x, y], i) =>
      `<g transform="translate(${x} ${y})"><path class="trickle" style="animation-delay:${i * 0.31}s" fill="#c1f7ff" stroke="#387984" stroke-width=".3" d="M0-3Q-4 2 0 2Q4 2 0-3Z"/></g>`,
  )
  .join("")}
</g></svg></div>`;
  }
  const rad = Math.PI / 180;
  const point = ([x, y], degrees, length) => [
    x + Math.sin(degrees * rad) * length,
    y - Math.cos(degrees * rad) * length,
  ];
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const deg = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) / rad;
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const group = ([x, y], angle, body) =>
    `<g transform="translate(${x} ${y}) rotate(${angle})">${body}</g>`;
  const path = (d, fill, attrs = "") =>
    `<path d="${d}" fill="${fill}" ${attrs}/>`;
  const skin = "url(#skinTone)",
    silk = "url(#silk)",
    coat = "url(#coat)",
    shade = "#061f2e38",
    shine = "#fffde831",
    gold = "#d9b273";
  const gradient = (name, colors) =>
    `<linearGradient id="${name}">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  function stage(w) {
    return `<svg viewBox="0 0 400 318" aria-hidden="true">
<defs>
${gradient("coat", w ? ["#102c3f", "#285567", "#447082", "#214356"] : ["#073c39", "#14675b", "#368778", "#125049"])}
${gradient("silk", ["#baa889", "#e6d9b8", "#fff5db", "#d2bd99"])}
${gradient("skinTone", ["#a66039", "#d99260", "#f2bf89"])}
${gradient("limb", ["#0b302e", "#195447", "#358770"])}
<pattern id="rug" width="22" height="16" patternUnits="userSpaceOnUse"><path d="M0 8 11 0 22 8 11 16Z" fill="none" stroke="#ffc779" stroke-width="1"/><circle cx="11" cy="8" r="2" fill="#f3d5a4"/></pattern>
</defs>
<path d="M12 265H388L400 301H0Z" fill="#7e612344"/>
<path d="M24 262H376L394 297H6Z" fill="#113f3c" stroke="#bd9658" stroke-width="2"/>
<path d="M32 265H368L381 294H19Z" fill="url(#rug)" stroke="#ecc386"/>
<path d="M48 268H349L366 280 349 291H34Z" fill="#226558" stroke="#e5bf80"/>
<ellipse cx="195" cy="281" rx="133" ry="7" fill="#061d2480"/>
<g class="pose"></g></svg>`;
  }
  // Shin, thigh, spine and neck angles, elbow and wrist offsets from the shoulder,
  // hand direction, kneeling weight and head turn. Angles keep limb lengths constant.
  function poses(w) {
    const up = [0, 0, 0, 10, 0, 44, 4, 81, 87, 0, 0];
    const sit = [102, -57, 0, 10, 10, 44, 40, 83, 27, 1, 0];
    return {
      up,
      raise: [0, 0, 0, 7, 30, 31, -1, -25, -88, 0, 0],
      fold: [0, 0, 0, 11, 1, 44, 20, 55, -96, 0, 0],
      bow: [0, 0, 90, 90, -28, 32, -67, 56, 93, 0, 0],
      bend: [40, -39, 46, 48, 9, 44, 13, 83, 94, 0.33, 0],
      kneel: [102, -15, 37, 40, 12, 44, 37, 79, 64, 1, 0],
      reach: [102, -20, 75, 71, 2, 43, 32, 88, 5, 1, 0],
      down: [102, -22, 115, 133, -26, 32, 9, 43, 0, 1, 0],
      sit,
      right: [...sit.slice(0, 10), 1],
      left: [...sit.slice(0, 10), -1],
      ...(w
        ? {
            raise: [0, 0, 0, 8, 26, 38, 26, 5, -89, 0, 0],
            fold: [0, 0, 0, 9, 5, 42, 20, 23, -97, 0, 0],
            bow: [10, -11, 66, 72, -12, 42, -43, 83, 64, 0, 0],
            down: [102, -40, 107, 128, -33, 34, 9, 41, 0, 1, 0],
          }
        : {}),
    };
  }
  function head(w, turn) {
    const face = path(
      "M-15 -9Q-10-24 7-18Q17-14 17-5L20 3L17 5Q17 19 9 18L1 16L-7 23L-15 14Z",
      skin,
    );
    const features = path(
      "M7 -3Q12 -6 15 -3L11 -4ZM9 0L15 0Q12 3 9 0M13 9L17 8L16 10Z",
      "#462b23",
    );
    const hat = w
      ? path(
          "M-20 10C-23-28 4-32 18-12Q-1-15 2 6Q2 16 14 18L5 26L-24 35Z",
          silk,
        ) + path("M-17-3Q-16-24 9-20Q-8-19-17-3", shine)
      : path("M-16 12Q-26-18-7-21L12-14L4-10L0 4L-6 1L-6 11Z", "#30261f") +
        path("M-5 4Q3 10 16 11L17 8Q20 29 8 24Q-3 22-5 4", "#342721") +
        path("M-20-7L-17-19Q-1-27 17-17L18-9Q5-14-20-7", silk) +
        path("M-19-12Q-1-17 17-13L18-11Q-1-15-19-10", gold);
    const front =
      path("M-14-10Q0-23 14-10Q19 17 0 20Q-17 17-14-10", skin) +
      path("M-11-1L-3 0Q-7 3-11-1M3 0L11-1Q7 3 3 0M-4 10H4L0 12Z", "#35261e") +
      (w
        ? ""
        : path("M-14 6Q0 19 14 6Q12 27 0 24Q-12 26-14 6", "#342721") +
          path("M-18-11L-15-20Q0-26 15-20L18-11Z", silk));
    return `<g opacity="${1 - Math.abs(turn)}">${face + features + hat}</g><g opacity="${Math.abs(turn)}">${turn < 0 ? path("M-18-9Q0-33 18-9L14 18H-14Z", w ? silk : "#342721") + (w ? "" : path("M-18-8V-18Q0-27 18-18V-8Z", silk)) : front}</g>`;
  }
  function segment(a, b, width, fill, flare = 0) {
    const len = dist(a, b),
      r = width / 2,
      h = r + flare;
    return group(
      a,
      deg(a, b) - 90,
      path(
        `M${-r} 0 Q0 ${-r * 1.8} ${r} 0 L${h} ${len} Q0 ${len + 5} ${-h} ${len}Z`,
        fill,
      ) +
        path(
          `M${r * 0.6} 2 Q${r * 0.32} ${len * 0.48} ${h * 0.7} ${len} L${h} ${len}Z`,
          shade,
        ) +
        path(
          `M${-r * 0.4} 3L${-h * 0.76} ${len}L${-h * 0.25} ${len * 0.9}Z`,
          shine,
        ),
    );
  }
  function figure(p, w) {
    const [shin, thigh, lean, neck, ex, ey, wx, wy, hand, k, turn] = p;
    const ankle = [121, 276 - k * 20],
      knee = point(ankle, shin, 66),
      hip = point(knee, thigh, 67);
    const shoulder = point(hip, lean, 77),
      skull = point(shoulder, neck, 33);
    const elbow = [shoulder[0] + ex, shoulder[1] + ey],
      wrist = [shoulder[0] + wx, shoulder[1] + wy];
    const pants = w ? coat : silk;
    let a = group(
      ankle,
      w && turn !== 0 ? 137 : k * 78,
      path("M-6-4H8Q10 4 24 5Q30 7 27 10H-6Q-10 7-6-4Z", skin),
    );
    a +=
      segment(knee, ankle, 27, pants, -3) + segment(hip, knee, 34, pants, -2);
    if (w)
      a += path(
        `M${hip[0] - 22} ${hip[1]}L${ankle[0] - 21} ${ankle[1] + 2 + 23 * k}L${ankle[0] + 24} ${ankle[1] + 3 + 23 * k}L${knee[0] + 18} ${knee[1] + 12 * k}L${hip[0] + 21} ${hip[1]}Z`,
        coat,
      );
    a += segment(shoulder, skull, 19, skin);
    const hem = 1 - 0.16 * k;
    a += group(
      shoulder,
      lean,
      '<g transform="scale(1 ' +
        hem +
        ')">' +
        path(
          "M-21 0Q-19-15 6-10Q21-8 22 15L22 60L28 98Q-1 106-30 99Q-18 58-21 0",
          coat,
        ) +
        path("M-18 5Q-10 52-24 98L-12 99L-7 44L-3 100L9 99L-4 6Z", shade) +
        path("M14 8Q22 22 21 74L12 43L19 95L7 98Z", shine) +
        path("M-28 95Q-2 100 27 94L27 96Q0 102-29 97Z", gold) +
        "</g>",
    );
    if (w)
      a += group(
        shoulder,
        lean,
        path("M-24-35Q-25-63 1-56Q23-56 22-26L36 23Q7 41-37 53Z", silk) +
          path("M-14-18Q-16 14-32 48L-12 41L-1-6Q6 27 30 24Z", shade),
      );
    a += group(skull, neck, head(w, turn));
    a +=
      segment(shoulder, elbow, 23, coat) + segment(elbow, wrist, 20, coat, -2);
    a += group(
      wrist,
      deg(elbow, wrist),
      path("M-8-9H0V9H-8Z", silk) + path("M-6-9H-4V9H-6Z", gold),
    );
    a += group(
      wrist,
      hand,
      path("M-1-4Q10-6 17-3L21 0Q21 5 5 5L-1 4Z", skin) +
        path(
          "M6-2L17 0M4 1L18 2",
          "none",
          'stroke="#a05a35" stroke-width=".6"',
        ),
    );
    return a;
  }
  return (host, id, w, animate = true, previous) => {
    const tile = wash.indexOf(id);
    if (tile >= 0) return ablution(host, tile);
    const posesByName = poses(w);
    const prior =
      previous ||
      {
        raise: "up",
        fold: "raise",
        bow: "fold",
        up: "bow",
        down: "sit",
        sit: "down",
        left: "right",
        right: "sit",
      }[id];
    let keys = [prior, id];
    if (prior === "up" && id === "down")
      keys = ["up", "bend", "kneel", "reach", "down"];
    if (prior === "down" && id === "fold")
      keys = ["down", "reach", "kneel", "bend", "up", "fold"];
    if (prior === "sit" && id === "fold")
      keys = ["sit", "kneel", "bend", "up", "fold"];
    if (prior === "sit" && id === "down") keys = ["sit", "reach", "down"];
    if (prior === "down" && id === "sit") keys = ["down", "reach", "sit"];
    host.innerHTML = stage(w);
    const body = host.querySelector(".pose");
    const paint = (p) => (body.innerHTML = figure(p, w));
    if (
      !animate ||
      prior === id ||
      !prior ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return paint(posesByName[id]);
    const start = performance.now();
    function frame(now) {
      if (!host.isConnected) return;
      const t = Math.min(
        1,
        Math.max(0, (now - start) / (700 + keys.length * 240)),
      );
      const position = (0.5 - 0.5 * Math.cos(t * Math.PI)) * (keys.length - 1);
      const i = Math.min(Math.floor(position), keys.length - 2);
      paint(mix(posesByName[keys[i]], posesByName[keys[i + 1]], position - i));
      if (t < 1) requestAnimationFrame(frame);
    }
    frame(start);
  };
})();
