// Side profiles use joint positions on the same mat, facing right.
const practiceArt = (() => {
  const skin = "#edbd8a",
    ink = "#073f3b",
    robe = "#197060",
    light = "#fff4d9",
    gold = "#e5b875";
  const path = (d, fill = "none", stroke = ink, width = 2) =>
    '<path d="' +
    d +
    '" fill="' +
    fill +
    '" stroke="' +
    stroke +
    '" stroke-width="' +
    width +
    '"/>';
  const dot = (x, y, r, c) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const washPos = {
    mouth: [160, 150],
    nose: [160, 132],
    head: [160, 61],
    face: [160, 112],
    ears: [98, 125],
    hands: [159, 122],
    foot: [176, 155],
    arm: [143, 122],
    drop: [160, 125],
  };
  function wash(id) {
    let art = "";
    if (id === "drop")
      return (
        path("M160 47Q49 193 160 201Q271 193 160 47Z", "#4bafa8") +
        path("M128 148q1 23 24 29", "none", light, 6) +
        '<g class="ripples">' +
        path("M81 192C11 226 309 226 239 192", "none", robe, 3) +
        "</g>"
      );
    if (id === "hands")
      art =
        path(
          "M127 211L125 175Q101 144 91 120Q88 100 103 106L124 129L111 66Q110 52 123 56L142 108L135 44Q136 31 149 37L158 104L161 49Q166 35 175 48L175 109L184 72Q193 58 199 74L193 142Q193 164 178 181L181 211",
          skin,
        ) + path("M129 139q18-19 43-8m-41 53 39 1");
    else if (id === "arm")
      art =
        path(
          "M75 56L51 151Q48 178 79 174L212 131Q245 133 279 102Q283 92 272 95L239 106L270 77Q272 66 260 71L226 90L239 71Q235 61 223 70L197 100L96 124L119 68",
          skin,
        ) +
        path("M61 53L71 27L132 46L119 81Z", robe) +
        path("M75 147l12 6m108-48 9 19");
    else if (id === "foot")
      art =
        path(
          "M84 54L76 152Q60 192 103 193Q153 182 179 194H247Q275 180 250 167L189 146L142 100L141 54",
          skin,
        ) +
        path("M95 137q12 18 25-2M231 177l11-9m-23 4 9-10m-22 4 8-10") +
        path("M74 30H154V72H74Z", robe);
    else {
      art =
        path("M126 171V194L73 217H247L194 194V171", skin) +
        path(
          "M109 112C76 85 82 157 110 145M211 112C244 85 238 157 210 145",
          skin,
        ) +
        path(
          "M104 96Q104 39 160 39T216 96L210 145Q195 188 160 189Q125 188 110 145Z",
          skin,
        ) +
        path(
          "M104 107Q83 33 157 29Q237 32 216 107L200 77Q153 93 120 75Z",
          ink,
        ) +
        path(
          "M125 111q9 6 19 0m32 0q9 6 19 0M160 116l-5 16 9 1m-15 17q11 5 22 0",
        );
    }
    const [x, y] = washPos[id];
    const tracks = {
      arm: "M82 -24 Q12 4 -72 25",
      foot: "M61 22 Q-12 5 -68 -27",
      head: "M0 15 V-23",
      hands: "M-5 -58 L2 48",
      face: "M0 -36 V60",
      ears: "M-2 10 V-10",
      mouth: "M-28 20 L0 0",
      nose: "M0 15 L0 -5",
    };
    const move = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? ""
      : '<animateMotion path="' +
        tracks[id] +
        '" dur="1.8s" repeatCount="' +
        (["head", "ears"].includes(id) ? 1 : 3) +
        '"/>';
    const target = (cx, cy, r) =>
      '<g transform="translate(' +
      cx +
      " " +
      cy +
      ')"><circle class="wash-ring" r="' +
      r +
      '" stroke="#037d84" stroke-width="3" fill="#8edef383"/>' +
      "<g>" +
      move +
      path("M0 -12Q-17 8 0 10Q17 8 0 -12", "#037d84", light, 1) +
      "</g>" +
      "</g>";
    return (
      art +
      target(x, y, id === "face" ? 52 : id === "hands" ? 33 : 18) +
      (id === "ears" ? target(222, y, 18) : "")
    );
  }
  const poses = {
    // ankle, knee, hip, shoulder, head, elbow, hand
    up: [139, 218, 139, 166, 139, 113, 140, 58, 144, 30, 143, 96, 147, 131],
    raise: [139, 218, 139, 166, 139, 113, 140, 58, 144, 30, 171, 74, 137, 36],
    fold: [139, 218, 139, 166, 139, 113, 140, 58, 144, 30, 139, 100, 166, 108],
    bow: [102, 218, 102, 166, 102, 113, 161, 113, 192, 115, 135, 139, 105, 166],
    sit: [99, 217, 152, 218, 110, 188, 110, 129, 116, 101, 119, 169, 152, 196],
    down: [65, 216, 116, 216, 98, 165, 159, 187, 190, 211, 129, 209, 166, 222],
  };
  const female = {
    raise: [139, 218, 139, 166, 139, 113, 140, 58, 144, 30, 169, 89, 170, 54],
    fold: [139, 218, 139, 166, 139, 113, 140, 58, 144, 30, 146, 99, 164, 76],
    bow: [107, 218, 116, 166, 99, 116, 153, 91, 183, 83, 138, 127, 117, 164],
    down: [65, 216, 116, 216, 86, 180, 152, 191, 186, 211, 123, 214, 165, 222],
  };
  function person(p, w, turn) {
    const [ax, ay, kx, ky, hx, hy, sx, sy, x, y, ex, ey, px, py] = p;
    const lean = Math.atan2(sx - hx, hy - sy);
    const coat = w ? "#275b69" : robe;
    const stroke = (d, c, width) => path(d, "none", c, width);
    const leg = "M" + ax + " " + ay + "L" + kx + " " + ky + " " + hx + " " + hy;
    const back = "M" + hx + " " + hy + "L" + sx + " " + sy;
    const arm = "M" + sx + " " + sy + "L" + ex + " " + ey + " " + px + " " + py;
    const feet = ay - ky < 15;
    const foot = feet
      ? w && hx > 100
        ? "M90 220l-20 3"
        : "M" + ax + " 203l-4 19h10"
      : "M" + ax + " 214v8h21";
    const angle = (lean * 180) / Math.PI;
    let art =
      stroke(leg, ink, 28) +
      stroke(leg, w ? coat : "#c9d8c5", 24) +
      stroke(foot, skin, 8);
    if (w)
      art += path(
        "M" +
          (ax - 18) +
          " " +
          (ay + 3) +
          "L" +
          (hx - 17) +
          " " +
          hy +
          " " +
          (hx + 16) +
          " " +
          hy +
          " " +
          (kx + 11) +
          " " +
          ky +
          " " +
          (ax + 19) +
          " " +
          (ay + 4) +
          "Z",
        coat,
        coat,
      );
    art +=
      stroke(back, ink, 44) +
      stroke(back, coat, 40) +
      stroke("M" + sx + " " + sy + "L" + x + " " + y, skin, 18);
    art +=
      '<g transform="translate(' +
      x +
      " " +
      y +
      ") rotate(" +
      angle +
      ')">' +
      (w
        ? path("M-20 4Q-23-22 1-21Q23-19 17 8L27 44Q2 55-29 46Z", "#f1deb6")
        : "") +
      dot(0, 0, 16, w ? "#f1deb6" : skin) +
      (!w ? path("M-16 -6Q-15-20 0-20T16-6Z", light) : "") +
      '<g transform="scale(' +
      (turn < 0 ? -1 : 1) +
      ' 1)" opacity="' +
      Math.abs(turn) +
      '">' +
      path(
        "M-12 -9Q0-22 13-9L15 0L19 5L15 6Q16 19 4 18Q-13 15-12-9Z",
        skin,
        ink,
        1.3,
      ) +
      (w
        ? path(
            "M-17 1Q-18-22 2-20Q13-20 16-9L0-6Q-6 13 13 19Q-12 21-17 1",
            "#f1deb6",
            "#b58b59",
            1,
          )
        : path("M-16 2Q-20-19 2-19Q15-18 15-10L-3-6L-9 5Z", light) +
          path("M-14-4L12-10", "none", gold, 2)) +
      dot(10, 0, 1.35, ink) +
      "</g></g>";
    const wrist =
      "M" +
      (px * 0.72 + ex * 0.28) +
      " " +
      (py * 0.72 + ey * 0.28) +
      "L" +
      px +
      " " +
      py;
    art +=
      stroke(arm, ink, 16) +
      stroke(arm, w ? "#427889" : "#369280", 12) +
      stroke(wrist, skin, 9) +
      dot(px, py, 5.6, skin);
    return art;
  }
  function draw(host, id, w, animate = true, previous) {
    const base =
      '<svg viewBox="0 0 320 250" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">' +
      path(
        "M51 233V123Q51 51 160 12Q269 51 269 123V233Z",
        "#fff8e880",
        "#c6a56e",
        1.5,
      ) +
      path("M41 234H279M68 240H252", "none", "#ac8747", 1.5);
    const end = "</svg>";
    if (id in washPos) {
      host.innerHTML = base + wash(id) + end;
      return;
    }
    const pose = (k) => (w && female[k]) || poses[k] || poses.sit;
    const target = pose(id);
    const initial = pose(previous || id);
    const via =
      (previous === "up" && id === "down") ||
      (previous === "down" && id === "fold")
        ? poses.sit
        : null;
    const rug =
      path("M38 226H282L296 233H24Z", robe) +
      path("M45 229H275", "none", gold, 2);
    const frame = (t) => {
      const from = via && t > 0.5 ? via : initial;
      const to = via && t <= 0.5 ? via : target;
      const u = via ? (t <= 0.5 ? t * 2 : t * 2 - 1) : t;
      const p = from.map((v, i) => v + (to[i] - v) * u);
      host.innerHTML =
        base +
        rug +
        person(p, w, id === "left" ? 1 - 2 * t : id === "right" ? 1 - t : 1) +
        end;
    };
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame(1);
      return;
    }
    const start = performance.now();
    function tick(now) {
      if (!host.isConnected) return;
      const k = Math.min(1, Math.max(0, (now - start) / 950));
      frame(k * k * (3 - 2 * k));
      if (k < 1) requestAnimationFrame(tick);
    }
    tick(start);
  }
  return draw;
})();
