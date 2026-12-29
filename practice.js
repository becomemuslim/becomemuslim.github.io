(() => {
  const { wash, salah, prayers, readings, step } = worshipLessons;
  const labels = {
    wudu: t("Wudu", "Abdest"),
    ...Object.fromEntries(
      prayers.map(([id, name, n]) => [
        id,
        name + " · " + n + " " + t("units", "rekât"),
      ]),
    ),
    ...Object.fromEntries(
      Object.entries(readings).map(([id, [name]]) => [id, name]),
    ),
  };
  const keys = Object.keys(labels);
  const stateKey = "practice-v1";
  let prefs = {};
  try {
    prefs = JSON.parse(readPref(stateKey)) || {};
  } catch {}
  if (typeof prefs !== "object" || Array.isArray(prefs)) prefs = {};
  const isPrayer = (id) => prayers.some(([key]) => key === id);
  let lastPrayer = isPrayer(prefs.prayer) ? prefs.prayer : "fajr";
  let woman = !!prefs.woman;
  let id,
    steps,
    index,
    timer,
    running = false,
    serial = 0;
  let active = false;
  const options = (ids) =>
    ids
      .map((i) => '<option value="' + i + '">' + labels[i] + "</option>")
      .join("");
  const choices =
    '<option value="wudu">' +
    labels.wudu +
    '</option><optgroup label="' +
    t("Obligatory prayers", "Farz namazlar") +
    '">' +
    options(prayers.map((p) => p[0])) +
    '</optgroup><optgroup label="' +
    t("Recitation", "Sûreler ve dualar") +
    '">' +
    options(Object.keys(readings)) +
    "</optgroup>";
  const box = document.createElement("div");
  box.className = "study";
  box.innerHTML =
    '<div class="row"><h3>' +
    t("Practice room", "Uygulamalı öğren") +
    '</h3><span id="tally"></span></div><p>' +
    t(
      "Hanafi guide for individual prayer. Use this rehearsal before you pray. Choose a lesson or return to the last step you viewed.",
      "Tek başına kılınan farz namazlar için Hanefî rehberi. Bu provayı namazdan önce yap. Bir ders seç veya kaldığın adımdan devam et.",
    ) +
    '</p><div class="study-grid"></div><p class="quiet" id="save-note">' +
    t(
      "Your steps and checkmarks stay in this browser.",
      "Adımların ve işaretlerin bu tarayıcıda saklanır.",
    ) +
    "</p><details><summary>" +
    t("About these lessons", "Dersler hakkında") +
    "</summary><p>" +
    t(
      "Illustrations are simplified. The Latin spelling and short meanings are aids. Learn pronunciation and movements with a teacher. Turkish references include ",
      "Çizimler şematiktir. Latin harfli okunuşlar ve kısa anlamlar öğrenmeye yardımcı olur. Telaffuzu ve hareketleri bir hocayla çalış. Yararlanılan kaynaklar arasında ",
    ) +
    '<a href="https://namaz.diyanet.gov.tr/namaz/assets/dosya/Namaz_ilmihali_2011%28SON%29.pdf">Diyanet · Namaz İlmihali</a>, <a href="https://dijital.diyanet.gov.tr/File/Download?id=4218&amp;path=4218_1.pdf#page=90">Diyanet · Abdest</a>, <a href="https://islamansiklopedisi.org.tr/namaz">TDV · Namaz</a>, <a href="https://turkobaiho.meb.k12.tr/meb_iys_dosyalar/34/06/733881/dosyalar/2019_12/13145228_Buyuk.islam.ilmihali-Omer.Nasuhi.pdf#page=103">Ömer Nasuhi Bilmen · Büyük İslâm İlmihali</a>' +
    t(".", " bulunur.") +
    "</p></details>";
  $("#lessons").before(box);
  const modal = document.createElement("dialog");
  modal.id = "studio";
  modal.setAttribute("aria-label", t("Practice room", "Uygulamalı öğren"));
  modal.innerHTML = `
<div class="studio-top"><select id="subject" aria-label="${t("Lesson", "Ders")}">${choices}</select>
<button id="leave" aria-label="${t("Close", "Kapat")}" autofocus>×</button></div>
<div id="viewport"><div class="studio-body">
<div class="studio-options"><select id="model-pose" aria-label="${t("Illustration", "Çizim")}"><option>${t("Man", "Erkek")}</option><option>${t("Woman", "Kadın")}</option></select>
<select id="jump" aria-label="${t("Choose a step", "Adım seç")}"></select></div>
<progress id="meter" aria-label="${t("Step", "Adım")}"></progress>
<div class="spread"><div class="visual"><div id="scene"></div><button id="replay">${t("↻ Show again", "↻ Tekrar göster")}</button></div>
<div class="lesson-copy"><small id="position-note"></small><h2 tabindex="-1" id="phase"></h2><p id="direction"></p>
<div class="speak-tools"><button id="narrate">${t("Listen to guidance", "Yönergeyi dinle")}</button><button id="hear">${t("Play Arabic", "Arapçayı dinle")}</button>
<button id="slow" aria-pressed="false">${t("Slow", "Yavaş")}</button></div>
<p id="spoken-note" role="status"></p>
<div id="phrases"></div>
<p class="quiet" id="accuracy">${t("Tap an Arabic word to hear it. These synthetic speech samples may mispronounce words. Check your recitation with a teacher.", "Dinlemek için Arapça bir kelimeye dokun. Yapay ses telaffuz hatası yapabilir. Okuyuşunu bir hocayla kontrol et.")}</p>
</div></div>
</div></div>
<div class="studio-controls"><div class="timing">
<button id="auto"></button>
<select id="delay" aria-label="${t("Time per step after speech", "Ses bittikten sonra bekleme")}">${[5, 10, 20, 40, 60].map((n) => '<option value="' + n + '">' + n + t(" sec", " sn") + "</option>").join("")}</select>
<label><input id="narration" type="checkbox"> ${t("Voice", "Sesli")}</label>
</div>
<div class="paging"><button id="backward">${t("← Back", "← Geri")}</button><span id="counter" aria-live="polite"></span><button class="primary" id="forward"></button></div></div>`;
  document.body.append(modal);
  const done = new Set(
    (Array.isArray(prefs.done) ? prefs.done : []).filter((i) =>
      keys.includes(i),
    ),
  );
  const positions = { ...prefs.positions };
  const buttons = {};
  function storePractice() {
    if (
      !savePref(
        stateKey,
        JSON.stringify({
          positions,
          done: [...done],
          woman,
          prayer: lastPrayer,
          delay: $("#delay").value,
          slow: $("#slow").getAttribute("aria-pressed") === "true",
          voice: $("#narration").checked,
        }),
      )
    )
      $("#save-note").textContent = t(
        "Progress is only available in this tab.",
        "İlerleme sadece bu sekmede tutuluyor.",
      );
  }
  function updateHub() {
    $("#tally").textContent =
      done.size + " / " + keys.length + t(" learned", " ders öğrenildi");
    for (const k of keys) {
      const pos = Number.isInteger(positions[k]) ? positions[k] + 1 : 1;
      buttons[k].textContent =
        labels[k] +
        (pos > 1 && !done.has(k) ? t(" · Step ", " · Adım ") + pos : "") +
        " ↗";
    }
  }
  for (const key of keys) {
    const row = document.createElement("div");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = done.has(key);
    check.setAttribute("aria-label", labels[key] + t(" learned", " öğrendim"));
    check.onchange = () => {
      if (check.checked) done.add(key);
      else done.delete(key);
      updateHub();
      storePractice();
    };
    const btn = document.createElement("button");
    btn.onclick = () => open(key);
    row.append(check, btn);
    $(".study-grid").append(row);
    buttons[key] = btn;
  }
  updateHub();
  $("#model-pose").selectedIndex = Number(woman);
  $("#delay").value = [5, 10, 20, 40, 60].includes(+prefs.delay)
    ? prefs.delay
    : "10";
  $("#narration").checked = !!prefs.voice;
  $("#slow").setAttribute("aria-pressed", String(!!prefs.slow));
  // Reuse the same media element across gestures and automatic steps on iOS.
  const player = new Audio();
  player.playsInline = true;
  const packs = new Map(),
    loaded = new Map();
  let src, playingButton;
  function pack(name) {
    if (!packs.has(name)) {
      packs.set(
        name,
        fetch("practice-audio/" + name)
          .then((r) => {
            if (!r.ok) throw Error(r.status);
            return name === "clips.json" ? r.json() : r.blob();
          })
          .then((data) => {
            loaded.set(name, data);
            return data;
          })
          .catch((err) => {
            packs.delete(name);
            throw err;
          }),
      );
    }
    return packs.get(name);
  }
  function warm() {
    for (const name of ["clips.json", "ar.bin", tr ? "tr.bin" : "en.bin"])
      pack(name).catch(() => {});
  }
  function speed() {
    player.playbackRate =
      $("#slow").getAttribute("aria-pressed") === "true" ? 0.76 : 1;
  }
  function release() {
    player.onended = player.onerror = null;
    player.pause();
    if (src) {
      URL.revokeObjectURL(src);
      src = null;
    }
  }
  const auto = $("#auto");
  function stop() {
    serial++;
    clearTimeout(timer);
    release();
    active = false;
    modal.querySelector(".playback")?.classList.remove("playback");
    playingButton = null;
    running = false;
    modal.querySelector(".playing")?.classList.remove("playing");
    auto.textContent = t("▶ Rehearse", "▶ Prova");
    auto.setAttribute("aria-pressed", "false");
    $("#hear").textContent = t("Play Arabic", "Arapçayı dinle");
    $("#narrate").textContent = t("Listen to guidance", "Yönergeyi dinle");
  }
  async function say(text, arabic, then, mark) {
    const token = serial;
    const lang = arabic ? "ar" : tr ? "tr" : "en";
    active = true;
    const note = $("#spoken-note");
    const waiting = setTimeout(() => {
      if (token === serial)
        note.textContent = t("Loading audio…", "Ses yükleniyor…");
    }, 350);
    const failed = () => {
      clearTimeout(waiting);
      if (token !== serial) return;
      stop();
      note.textContent = t(
        "Could not play audio. Check the connection and tap again.",
        "Ses oynatılamadı. Bağlantını kontrol edip tekrar dokun.",
      );
    };
    try {
      const file = lang + ".bin";
      if (!loaded.has(file) || !loaded.has("clips.json")) {
        // Unlock this element during the tap while a cold cache is loading.
        player.src =
          "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";
        player.play().catch(() => {});
        await Promise.all([pack("clips.json"), pack(file)]);
      }
      const list = loaded.get("clips.json"),
        data = loaded.get(file);
      if (token !== serial) return;
      const [start, size] = list[lang][text];
      release();
      src = URL.createObjectURL(data.slice(start, start + size, "audio/mpeg"));
      player.src = src;
      player.onended = () => {
        if (token !== serial) return;
        active = false;
        mark?.classList.remove("playing");
        then();
      };
      player.onerror = failed;
      speed();
      await player.play();
      if (token !== serial) return;
      speed();
      note.textContent = "";
      mark?.classList.add("playing");
    } catch {
      failed();
    } finally {
      clearTimeout(waiting);
    }
  }
  function playLines(i, after, repetition = 1) {
    const row = steps[index].lines[i];
    if (!row) return after();
    const mark = $("#phrases").children[i];
    if (
      mark.getBoundingClientRect().bottom >
      $("#viewport").getBoundingClientRect().bottom
    )
      mark.scrollIntoView({ block: "nearest" });
    const praise = i === 1 && ["bow", "down"].includes(steps[index].pose);
    say(
      row.arabic,
      true,
      () => {
        if (praise && repetition < 3) playLines(i, after, repetition + 1);
        else playLines(i + 1, after);
      },
      mark,
    );
  }
  function schedule() {
    timer = setTimeout(
      () => {
        if (index === steps.length - 1) return stop();
        go(index + 1);
        start();
      },
      Number($("#delay").value) * 1000,
    );
  }
  function start() {
    stop();
    running = true;
    auto.textContent = t("Ⅱ Pause", "Ⅱ Duraklat");
    auto.setAttribute("aria-pressed", "true");
    const cur = steps[index];
    if (!$("#narration").checked) return schedule();
    say(cur.body, false, () => playLines(0, schedule));
  }
  function playOne(text, node) {
    stop();
    $("#spoken-note").textContent = "";
    say(text, true, stop, node);
  }
  function draw(replay = false) {
    const art = document.createElement("div");
    $("#scene").replaceChildren(art);
    practiceArt(
      art,
      steps[index].pose,
      woman,
      true,
      replay && steps[index - 1]?.pose === steps[index].pose
        ? undefined
        : (steps[index - 1]?.pose ?? steps[index].pose),
    );
  }
  function renderLines(lines) {
    const root = $("#phrases");
    root.replaceChildren();
    for (const l of lines) {
      const el = document.createElement("div");
      el.className = "spoken-line";
      el.innerHTML =
        '<div dir="rtl" lang="ar"></div><button class="phonetic"></button><p></p>';
      for (const word of l.arabic.split(" ")) {
        const b = document.createElement("button");
        b.textContent = word;
        b.onclick = () => playOne(word, b);
        el.firstChild.append(b, " ");
      }
      el.children[1].textContent = "▷ " + l.latin;
      el.children[1].onclick = () => playOne(l.arabic, el);
      el.lastChild.textContent = l.meaning;
      root.append(el);
    }
    $("#hear").hidden = $("#accuracy").hidden = !lines.length;
  }
  function go(i) {
    if (!steps[i]) return;
    stop();
    index = i;
    const cur = steps[index];
    positions[id] = index;
    $("#meter").max = steps.length;
    $("#meter").value = i + 1;
    $("#jump").selectedIndex = i;
    $("#backward").disabled = !i;
    $("#forward").textContent =
      i === steps.length - 1
        ? t("Finish ✓", "Bitir ✓")
        : t("Next →", "İleri →");
    $("#counter").textContent = i + 1 + " / " + steps.length;
    $("#position-note").textContent = cur.round
      ? t("Unit ", "Rekât ") + cur.round + " · " + labels[id]
      : labels[id];
    $("#phase").textContent = cur.title;
    $("#direction").textContent = cur.body;
    $("#spoken-note").textContent = "";
    renderLines(cur.lines);
    $(".visual").hidden = !cur.pose;
    $(".spread").classList.toggle("text-only", !cur.pose);
    if (cur.pose) draw();
    $("#viewport").scrollTop = 0;
    updateHub();
    storePractice();
  }
  function open(key) {
    id = key;
    const prayer = isPrayer(id);
    if (prayer) lastPrayer = id;
    $("#subject").value = id;
    $("#model-pose").hidden = !prayer;
    if (prayer) steps = salah(id, woman);
    else if (id === "wudu") steps = wash;
    else {
      const [title, lines] = readings[id];
      steps = lines.map((l, i) =>
        step(
          null,
          title + " · " + (i + 1),
          t(
            "Listen, then practise this line.",
            "Dinle ve bu satırı tekrar et.",
          ),
          [l],
        ),
      );
    }
    $("#jump").replaceChildren(
      ...steps.map((s, i) => new Option(i + 1 + ". " + s.title, i)),
    );
    if (!modal.open) {
      $("#voice").pause();
      warm();
      modal.showModal();
      document.body.classList.add("studying");
    }
    go(
      Number.isInteger(positions[id]) && steps[positions[id]]
        ? positions[id]
        : 0,
    );
  }
  $("#leave").onclick = () => modal.close();
  modal.addEventListener("close", () => {
    stop();
    document.body.classList.remove("studying");
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && modal.open) stop();
  });
  window.addEventListener("pagehide", stop);
  $("#subject").onchange = (e) => open(e.target.value);
  $("#model-pose").onchange = (e) => {
    woman = !!e.target.selectedIndex;
    open(id);
  };
  $("#jump").onchange = (e) => go(e.target.selectedIndex);
  $("#replay").onclick = () => draw(true);
  $("#backward").onclick = () => go(index - 1);
  $("#forward").onclick = () => {
    if (index < steps.length - 1) return go(index + 1);
    done.add(id);
    positions[id] = 0;
    buttons[id].previousSibling.checked = true;
    updateHub();
    storePractice();
    modal.close();
  };
  $("#slow").onclick = (e) => {
    const b = e.currentTarget;
    b.setAttribute(
      "aria-pressed",
      String(b.getAttribute("aria-pressed") !== "true"),
    );
    speed();
    storePractice();
  };
  $("#hear").onclick = () => {
    const playing = active && playingButton === "hear";
    stop();
    if (playing) return;
    $("#spoken-note").textContent = "";
    playingButton = "hear";
    $("#hear").classList.add("playback");
    $("#hear").textContent = t("Stop", "Durdur");
    playLines(0, stop);
  };
  $("#narrate").onclick = () => {
    const playing = active && playingButton === "narrate";
    stop();
    if (playing) return;
    $("#spoken-note").textContent = "";
    playingButton = "narrate";
    $("#narrate").classList.add("playback");
    $("#narrate").textContent = t("Stop", "Durdur");
    say(steps[index].body, false, stop);
  };
  auto.onclick = () => (running ? stop() : start());
  $("#delay").onchange = $("#narration").onchange = () => {
    storePractice();
    if (running) start();
  };
  for (const [anchor, key] of [
    ["wudu", "wudu"],
    ["salah", "salah"],
  ]) {
    const btn = document.createElement("button");
    btn.className = "primary begin";
    btn.textContent =
      key === "wudu"
        ? t("Practise wudu", "Abdest provası")
        : t("Choose a prayer", "Namaz seç");
    btn.onclick = () => open(key === "wudu" ? key : lastPrayer);
    $("#" + anchor + " summary").after(btn);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".resources a, #more");
    if (a && ["#salah", "#wudu"].includes(a.hash) && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      open(a.hash === "#wudu" ? "wudu" : lastPrayer);
    }
  });
})();
