const tr = document.documentElement.lang === "tr";
const t = (en, turkish) => (tr ? turkish : en);
function readPref(name) {
  try {
    return localStorage.getItem(name);
  } catch {
    return null;
  }
}
function savePref(name, value) {
  try {
    localStorage.setItem(name, value);
    return true;
  } catch {
    return false;
  }
}
const $ = (s) => document.querySelector(s);
const icon = (node, name) =>
  (node.innerHTML =
    '<svg aria-hidden="true"><use href="#' + name + '"/></svg>');
document
  .querySelectorAll("[data-icon]")
  .forEach((i) => icon(i, i.dataset.icon));
function menu(open) {
  $("#menu").setAttribute("aria-expanded", String(open));
  $("#navigation").classList.toggle("open", open);
  icon($("#menu i"), open ? "chevron-up" : "menu-icon");
}
$("#menu").onclick = () => menu(!$("#navigation").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.composedPath().includes($("#menu"))) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
function resize(on) {
  document.documentElement.classList.toggle("large", on);
  $("#size").setAttribute("aria-pressed", String(on));
}
resize(readPref("large") === "true");
$("#size").onclick = () => {
  const on = !document.documentElement.classList.contains("large");
  resize(on);
  savePref("large", on);
};
function current() {
  let id = "";
  for (const section of document.querySelectorAll("article section")) {
    if (
      section.getBoundingClientRect().top <= Math.max(160, innerHeight * 0.32)
    )
      id = section.id;
  }
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", current, { passive: true });
current();
const nightButton = $("#theme");
function setNight(on) {
  document.documentElement.classList.toggle("night", on);
  nightButton.setAttribute("aria-pressed", String(on));
}
setNight(readPref("night") === "true");
nightButton.onclick = () => {
  const on = !document.documentElement.classList.contains("night");
  setNight(on);
  savePref("night", on);
};
$("#language").onclick = () => {
  $("#language").hash = location.hash;
};
const readerSection = $("#shahada");
const focusButton = $("#focus");
function focusReader(on) {
  document.body.classList.toggle("reading", on);
  focusButton.setAttribute("aria-pressed", String(on));
  focusButton.textContent = on
    ? t("Exit focus", "Odaktan çık")
    : t("Focus mode", "Odak modu");
  for (const node of document.querySelectorAll(
    ".head,footer,article>section:not(#shahada),.hero,.skip",
  ))
    node.inert = on;
  if (on) readerSection.scrollTop = 0;
  else readerSection.scrollIntoView({ behavior: "instant" });
  focusButton.focus({ preventScroll: true });
}
focusButton.onclick = () =>
  focusReader(!document.body.classList.contains("reading"));
function exitFocus() {
  if (document.body.classList.contains("reading")) focusReader(false);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") exitFocus();
});
$("#voiceResult a").addEventListener("click", exitFocus);
addEventListener("hashchange", () => {
  if (location.hash !== "#shahada") exitFocus();
});

// Word boundaries in seconds in the existing Arabic example.
const words = [
  [1.4, "أَشْهَدُ", "Ash-hadu", "I bear witness", "Şahitlik ederim"],
  [2.39, "أَنْ", "an", "that", "ki"],
  [2.88, "لَا", "lā", "there is no", "yoktur"],
  [3.82, "إِلٰهَ", "ilāha", "god", "ilah"],
  [4.96, "إِلَّا", "illā", "except", "başka"],
  [5.73, "اللَّهُ", "Allāh", "Allah", "Allah"],
  [8.01, "وَأَشْهَدُ", "wa ash-hadu", "and I bear witness", "ve şahitlik ederim"],
  [9.32, "أَنَّ", "anna", "that", "ki"],
  [10.42, "مُحَمَّدًا", "Muḥammadan", "Muhammad", "Muhammed"],
  [12.63, "رَسُولُ", "rasūlu", "the messenger of", "elçisi"],
  [13.58, "اللَّهِ", "Allāh", "Allah", "Allah’ın"],
];
const voice = $("#voice"),
  seek = $("#position"),
  listen = $("#listen"),
  gloss = $("#gloss");
const introText = gloss.textContent;
const arLines = document.querySelectorAll(".arabic");
let selected = -1,
  stopAt = null,
  frame;
arLines.forEach((line) => line.replaceChildren());
const wordButtons = words.map(([start, arabic, latin, en, tk], i) => {
  const b = document.createElement("button");
  b.textContent = arabic;
  b.setAttribute("aria-pressed", "false");
  b.title = latin + " · " + t(en, tk);
  b.onclick = () => {
    selectWord(i);
    stopAt = i === 5 ? 6.98 : (words[i + 1]?.[0] ?? 14.8);
    play(start);
  };
  arLines[Number(i >= 6)].append(b);
  return b;
});
function selectWord(i) {
  if (i === selected) return;
  if (selected >= 0)
    wordButtons[selected].setAttribute("aria-pressed", "false");
  selected = i;
  if (i < 0) {
    gloss.textContent = introText;
    return;
  }
  wordButtons[i].setAttribute("aria-pressed", "true");
  gloss.textContent = wordButtons[i].title;
}
function showPlaying() {
  const label = voice.paused
    ? t("Listen in Arabic", "Arapça dinle")
    : t("Pause", "Duraklat");
  listen.querySelector("span").textContent = label;
  listen.setAttribute("aria-label", label);
  icon(listen.querySelector("i"), voice.paused ? "play" : "pause");
}
function failure() {
  $("#status").textContent = t(
    "Audio unavailable. You can read the pronunciation above.",
    "Ses açılamadı. Yukarıdaki okunuşu takip edebilirsin.",
  );
  showPlaying();
}
function sync() {
  seek.value = voice.currentTime;
  if (stopAt !== null) {
    if (voice.currentTime >= stopAt && !voice.seeking) voice.pause();
  } else
    selectWord(
      voice.currentTime > 14.8 ||
        (voice.currentTime > 6.98 && voice.currentTime < 8.01)
        ? -1
        : words.reduce((n, w, i) => (voice.currentTime >= w[0] ? i : n), -1),
    );
}
function tick() {
  sync();
  if (!voice.paused) frame = requestAnimationFrame(tick);
}
function play(start) {
  if (listen.disabled) return;
  $("#status").textContent = t("Loading audio…", "Ses yükleniyor…");
  if (start != null) voice.currentTime = start;
  voice.play().catch((e) => {
    if (e.name !== "AbortError") failure();
  });
}
listen.onclick = () => {
  if (!voice.paused) {
    voice.pause();
    return;
  }
  const restart = stopAt !== null || voice.ended;
  stopAt = null;
  play(restart ? 0 : null);
};
voice.onplay = showPlaying;
voice.onplaying = () => {
  $("#status").textContent = "";
  cancelAnimationFrame(frame);
  tick();
};
voice.onpause = () => {
  cancelAnimationFrame(frame);
  showPlaying();
  $("#status").textContent = "";
};
voice.onerror = failure;
voice.onloadedmetadata = () => {
  seek.max = voice.duration;
  seek.disabled = false;
};
voice.ontimeupdate = sync;
seek.oninput = () => {
  stopAt = null;
  voice.currentTime = +seek.value;
  sync();
};
$("#restart").onclick = () => {
  stopAt = null;
  play(0);
};
$("#speed").onclick = () => {
  voice.playbackRate = voice.playbackRate === 1 ? 0.75 : 1;
  $("#speed").textContent = voice.playbackRate + "×";
  $("#speed").setAttribute("aria-label", $("#speed").textContent+" "+$("#speed").title);
  $("#speed").setAttribute("aria-pressed", String(voice.playbackRate !== 1));
};
const greeting = $("#welcome");
$("#declared").onclick = () => {
  voice.pause();
  greeting.showModal();
};
$("#dismiss").onclick = () => greeting.close();
$("#welcome a").onclick = () => {
  greeting.close();
  exitFocus();
};
