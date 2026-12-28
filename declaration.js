const startButton = document.querySelector("#startVoice");
const finishButton = document.querySelector("#stopVoice");
const feedback = document.querySelector("#voiceFeedback");
const resultCard = document.querySelector("#voiceResult");
const resultAnswer = document.querySelector("#voiceResultAnswer");
const resultTitle = document.querySelector("#voiceResultTitle");
const resultMessage = document.querySelector("#voiceResultMessage");
const transcript = document.querySelector("#transcript");
const recordingVisual = document.querySelector("#recordingVisual");
const recordTime = document.querySelector("#recordTime");
let meter, animation;
function meterStart() {
  if (!meter || meter.state === "closed") return;
  const analyser = meter.createAnalyser();
  meter.createMediaStreamSource(stream).connect(analyser);
  analyser.fftSize = 512;
  const bins = new Uint8Array(analyser.frequencyBinCount);
  const bars = document.querySelectorAll(".recordBars b");
  function drawMeter() {
    analyser.getByteFrequencyData(bins);
    bars.forEach(
      (bar, i) =>
        (bar.style.transform =
          "scaleY(" +
          Math.max(0.08, Math.max(...bins.slice(i * 3, i * 3 + 3)) / 255) +
          ")"),
    );
    animation = requestAnimationFrame(drawMeter);
  }
  drawMeter();
}
function releaseMic() {
  cancelAnimationFrame(animation);
  stream?.getTracks().forEach((track) => track.stop());
  meter?.close().catch(() => {});
  meter = null;
}
let worker,
  recorder,
  stream,
  recorded = [],
  recordingTimer,
  clockTimer,
  busy = false;
let modelReady = false,
  loadRetries = 0;

function modelFailure(message) {
  const wasLoading = !modelReady;
  worker?.terminate();
  worker = null;
  modelReady = false;
  if (wasLoading && loadRetries < 1) {
    loadRetries++;
    setFeedback(t("Just a little longer…", "Biraz daha bekle…"));
    ensureWorker();
    worker.postMessage({ type: "load" });
    return;
  }
  busy = false;
  lockAudio(false);
  restoreStartButton();
  setFeedback(
    wasLoading
      ? t(
          "The voice check could not start. Close other Become Muslim tabs, then try again.",
          "Sesli alıştırma başlatılamadı. Diğer Become Muslim sekmelerini kapatıp tekrar dene.",
        )
      : t(
          "The voice check stopped. Please record again.",
          "Alıştırma durdu. Tekrar kaydet.",
        ),
  );
  console.error(
    "Voice model " + (wasLoading ? "loading" : "recognition") + " error:",
    message,
  );
}

function lockAudio(on) {
  $("#declared").disabled = on;
  for (const node of document.querySelectorAll(
    ".arabic button,#listen,#restart",
  ))
    node.disabled = on;
}
function setFeedback(message) {
  feedback.hidden = false;
  feedback.textContent = message;
}
function resetResult() {
  resultCard.hidden = true;
  resultCard.removeAttribute("data-kind");
  resultCard.querySelector("details").open = false;
  recordingVisual.hidden = true;
  finishButton.hidden = true;
  startButton.hidden = false;
  transcript.textContent = "";
  startButton.querySelector("span").textContent = t(
    "Say the Shahada",
    "Şehadet getir",
  );
}
function showResult({ text, first, second }) {
  transcript.textContent =
    text.trim() || t("No words recognized", "Sözler algılanamadı");
  document.querySelector("#firstPartStatus").textContent = first
    ? t("Heard", "Duyuldu")
    : t("Not clear", "Net değil");
  document.querySelector("#secondPartStatus").textContent = second
    ? t("Heard", "Duyuldu")
    : t("Not clear", "Net değil");
  document.querySelector("#firstPart").dataset.detected = String(first);
  document.querySelector("#secondPart").dataset.detected = String(second);
  if (first && second) {
    resultCard.dataset.kind = "heard";
    resultAnswer.textContent = "YES";
    resultTitle.textContent = t(
      "Both statements were heard",
      "İki cümle de duyuldu",
    );
    resultMessage.textContent = t(
      "If you said them sincerely and believe them, you are a Muslim. Take your next step whenever you’re ready.",
      "Bu sözleri içtenlikle ve inanarak söylediysen Müslümansın. Hazır olduğunda bir sonraki adıma geçebilirsin.",
    );
  } else {
    resultCard.dataset.kind = "unclear";
    resultAnswer.textContent = "NOT CLEAR";
    resultTitle.textContent = t(
      "We could not hear both statements clearly",
      "İki cümleyi de net duyamadık",
    );
    resultMessage.textContent = t(
      "This is only about the recording, not your faith. If you said both statements sincerely and believe them, you are a Muslim, even if your pronunciation was not perfect. You can also record again.",
      "Bu sonuç yalnızca sesle ilgilidir. İki cümleyi de inanarak ve içtenlikle söylediysen telaffuzun kusursuz olmasa da Müslümansın. İstersen tekrar kaydedebilirsin.",
    );
  }
  resultCard.hidden = false;
  startButton.querySelector("span").textContent = t(
    "Record again",
    "Tekrar kaydet",
  );
  feedback.hidden = true;
  resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function stopRecordingVisual() {
  clearInterval(clockTimer);
  recordingVisual.hidden = true;
  finishButton.hidden = true;
  startButton.hidden = false;
}
function restoreStartButton() {
  releaseMic();
  stopRecordingVisual();
  startButton.disabled = false;
  startButton.querySelector("span").textContent = t(
    "Say the Shahada",
    "Şehadet getir",
  );
}
async function ensureOfflineCache() {
  if (!("serviceWorker" in navigator)) return;
  try {
    const registration = await navigator.serviceWorker.register("sw.js", {
      updateViaCache: "none",
    });
    registration.update().catch(() => {});
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await Promise.race([
        new Promise((resolve) =>
          navigator.serviceWorker.addEventListener(
            "controllerchange",
            resolve,
            { once: true },
          ),
        ),
        new Promise((resolve) => setTimeout(resolve, 5000)),
      ]);
    }
  } catch (error) {
    console.warn("Offline cache unavailable", error);
  }
}
function ensureWorker() {
  if (worker) return;
  worker = new Worker("model-worker.js?v=nvidia-1", { type: "module" });
  worker.onmessage = (event) => {
    const data = event.data;
    if (data.type === "loading") setFeedback(t(data.message, "Hazırlanıyor…"));
    if (data.type === "progress")
      setFeedback(
        t("Getting ready to listen… ", "Hazırlanıyor… ") + data.percent + "%",
      );
    if (data.type === "ready") {
      modelReady = true;
      beginRecording();
    }
    if (data.type === "transcribing")
      setFeedback(
        t(
          "Thank you. Listening back to your words…",
          "Teşekkürler. Kaydın dinleniyor…",
        ),
      );
    if (data.type === "result") {
      busy = false;
      lockAudio(false);
      startButton.disabled = false;
      showResult(data);
    }
    if (data.type === "error") {
      modelFailure(data.message);
    }
  };
  worker.onerror = (error) => {
    modelFailure(error.message);
  };
}
function cancelVoice() {
  if (!busy) return;
  clearTimeout(recordingTimer);
  if (recorder && recorder.state === "recording") {
    recorder.onstop = null;
    recorder.ondataavailable = null;
    recorder.stop();
  }
  recorded = [];
  worker?.terminate();
  worker = null;
  modelReady = false;
  busy = false;
  lockAudio(false);
  restoreStartButton();
  setFeedback(
    t(
      "Paused. Tap to start again.",
      "Duraklatıldı. Yeniden başlamak için dokun.",
    ),
  );
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) cancelVoice();
});
async function beginRecording() {
  if (!busy || document.hidden) return cancelVoice();
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
      video: false,
    });
    if (!busy || document.hidden) {
      releaseMic();
      return;
    }
    recorded = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (event) => {
      if (event.data.size) recorded.push(event.data);
    };
    recorder.onstop = processRecording;
    recorder.start();
    try {
      meterStart();
    } catch {}
    startButton.hidden = true;
    finishButton.hidden = false;
    recordingVisual.hidden = false;
    const started = Date.now();
    recordTime.textContent = "0:00";
    clockTimer = setInterval(() => {
      const seconds = Math.floor((Date.now() - started) / 1000);
      recordTime.textContent =
        Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    }, 250);
    setFeedback(
      t(
        "Say both lines, then tap “Finish recording”.",
        "İki cümleyi de söyle ve “Kaydı bitir” düğmesine dokun.",
      ),
    );
    recordingTimer = setTimeout(() => finishRecording(), 40000);
  } catch (error) {
    busy = false;
    lockAudio(false);
    restoreStartButton();
    setFeedback(
      error.name === "NotAllowedError"
        ? t(
            "Microphone access was denied. Allow it in your browser settings and try again.",
            "Mikrofon izni verilmedi. Tarayıcı ayarlarını kontrol et.",
          )
        : t(
            "The microphone could not start. You can still say the Shahada aloud using the words above.",
            "Mikrofon açılamadı. Yukarıdaki metni sesli okuyabilirsin.",
          ),
    );
  }
}
function finishRecording() {
  if (!recorder || recorder.state !== "recording") return;
  clearTimeout(recordingTimer);
  stopRecordingVisual();
  startButton.disabled = true;
  startButton.querySelector("span").textContent = t(
    "Checking recording…",
    "Dinleniyor…",
  );
  recorder.stop();
  releaseMic();
  setFeedback(
    t(
      "Thank you. Listening back to your words…",
      "Teşekkürler. Kaydın dinleniyor…",
    ),
  );
}
async function processRecording() {
  try {
    const blob = new Blob(recorded, { type: recorder.mimeType });
    recorded = [];
    if (!blob.size) throw new Error("Recording too short");
    const context = new AudioContext();
    const decoded = await context.decodeAudioData(await blob.arrayBuffer());
    await context.close();
    if (decoded.duration < 1) throw new Error("Recording too short");
    const offline = new OfflineAudioContext(
      1,
      Math.ceil(decoded.duration * 16000),
      16000,
    );
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start();
    const resampled = await offline.startRendering();
    const audio = resampled.getChannelData(0).slice();
    const energy =
      audio.reduce((sum, sample) => sum + sample * sample, 0) / audio.length;
    if (energy < 0.000016) throw new Error("No clear speech");
    if (!busy || !worker) return;
    worker.postMessage({ type: "transcribe", audio: audio.buffer }, [
      audio.buffer,
    ]);
  } catch (error) {
    busy = false;
    lockAudio(false);
    restoreStartButton();
    setFeedback(
      error.message === "No clear speech"
        ? t(
            "No clear speech was heard. Try again closer to the microphone.",
            "Ses duyulamadı. Mikrofona biraz daha yaklaş.",
          )
        : t(
            "The recording could not be read. Please try again, or say the words using the guide above.",
            "Kayıt okunamadı. Tekrar dene veya yukarıdaki metni sesli oku.",
          ),
    );
    console.error(error);
  }
}
if (
  !navigator.mediaDevices?.getUserMedia ||
  !window.MediaRecorder ||
  !window.AudioContext
) {
  startButton.disabled = true;
  setFeedback(
    t(
      "This browser cannot use the on-device voice check. You can still say the Shahada aloud using the words above.",
      "Bu tarayıcıda sesli alıştırma kullanılamıyor. Yukarıdaki metni sesli okuyabilirsin.",
    ),
  );
} else {
  ensureOfflineCache();
  startButton.onclick = async () => {
    if (busy) return;
    busy = true;
    lockAudio(true);
    startButton.disabled = true;
    loadRetries = 0;
    resetResult();
    try {
      meter = new AudioContext();
      meter.resume().catch(() => {});
    } catch {}
    document.querySelector("#voice").pause();
    setFeedback(
      t(
        "Take a breath. We’ll begin in a moment…",
        "Bir nefes al. Birazdan başlıyoruz…",
      ),
    );
    await ensureOfflineCache();
    if (!busy) return;
    ensureWorker();
    worker.postMessage({ type: "load" });
  };
  finishButton.onclick = finishRecording;
}
