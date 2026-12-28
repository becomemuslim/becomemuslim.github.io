// The numbers suggest a reading order. They are independent of calendar dates.
const topics = {
  salah: [t("Learn salah", "Namaz öğren"), "#salah"],
  wudu: [t("Learn wudu", "Abdest öğren"), "#wudu"],
  read: [
    t("Al-Fatihah (Turkish)", "Fâtiha’yı oku"),
    "https://kuran.diyanet.gov.tr/tefsir/sure/1",
  ],
  listen: [
    t("Listen to the Quran", "Kur’an dinle"),
    "https://qurraan.github.io/",
  ],
  shahada: [t("Read the Shahada", "Şehadeti oku"), "#shahada"],
  belief: [t("Explore beliefs", "İnanç esasları"), "#beliefs"],
  questions: [t("Common questions", "Sık sorulan sorular"), "#questions"],
  ikhlas: [
    t("Al-Ikhlas (Turkish)", "İhlâs’ı oku"),
    "https://kuran.diyanet.gov.tr/tefsir/sure/112",
  ],
  dhikr: [t("Open GetDhikr", "GetDhikr’ı aç"), "https://getdhikr.github.io/"],
};
const days = [
  [
    "salah",
    "Your next prayer",
    "Check local prayer times. Ask someone to pray with you today and explain the movements.",
    "Sıradaki namaz",
    "Bulunduğun yerin namaz vakitlerine bak. Bugün güvendiğin birinden seninle namaz kılmasını ve hareketleri göstermesini iste.",
  ],
  [
    "wudu",
    "Practise wudu",
    "Follow the washing steps slowly. Ask a teacher to show you any part that feels unclear.",
    "Abdest almayı dene",
    "Abdest adımlarını yavaşça uygula. Anlamakta zorlandığın bir adımı bir hocadan göstermesini iste.",
  ],
  [
    "salah",
    "Make room for prayer",
    "Find a clean place for prayer at home. Check the direction of the Kaaba with your local mosque.",
    "Namaz yerini seç",
    "Evde temiz bir yer belirle. Kıble yönünü yakındaki camiden öğren.",
  ],
  [
    "read",
    "Listen to Al-Fatihah",
    "Read the meaning of the opening chapter, then listen to it once without trying to repeat it.",
    "Fâtiha’yı dinle",
    "Fâtiha’nın anlamını oku. Ardından tekrar etme kaygısı olmadan bir kez dinle.",
  ],
  [
    "shahada",
    "Return to the words",
    "Read both lines. Which words stand out to you now? Tap one to hear it again.",
    "Sözlere dön",
    "İki cümleyi de oku. Bugün hangi kelime dikkatini çekti? Yeniden dinlemek için dokun.",
  ],
  [
    "questions",
    "Ask one question",
    "Write down one thing you wonder about. Ask a trusted Muslim or an imam when you feel comfortable.",
    "Bir soru sor",
    "Merak ettiğin bir konuyu yaz. Kendini hazır hissettiğinde güvendiğin bir Müslümana ya da imama sor.",
  ],
  [
    "salah",
    "Look back on the week",
    "Which prayer time was hardest to plan for? Decide where you can pray at that time tomorrow.",
    "Haftanı değerlendir",
    "En çok hangi namaz vaktini planlamakta zorlandın? Yarın o vakitte nerede namaz kılabileceğini düşün.",
  ],
  [
    "read",
    "The opening words",
    "Listen to the first verse of Al-Fatihah. Repeat it slowly while following the text.",
    "Açılış sözleri",
    "Fâtiha’nın ilk ayetini dinle. Metni takip ederek yavaşça tekrar et.",
  ],
  [
    "belief",
    "The oneness of God",
    "Read about belief in one God. Describe what it means to you in your own words.",
    "Allah’ın birliği",
    "Allah’ın birliğini oku. Bunun senin için ne ifade ettiğini kendi sözlerinle anlat.",
  ],
  [
    "salah",
    "A bow and a pause",
    "Practise moving from standing into a bow and returning upright. Pause in each position.",
    "Rükû ve doğrulma",
    "Ayaktayken rükûya eğilmeyi ve tekrar doğrulmayı çalış. Her harekette biraz bekle.",
  ],
  [
    "read",
    "Learn a verse",
    "Listen to the next verse of Al-Fatihah. Read its meaning before reciting the lines together.",
    "Bir ayet öğren",
    "Fâtiha’dan sıradaki ayeti dinle. Ayetleri birlikte okumadan önce anlamını öğren.",
  ],
  [
    "wudu",
    "Recall the steps",
    "Think through wudu before you begin. Compare your sequence with the guide.",
    "Adımları hatırla",
    "Başlamadan önce abdestin sırasını düşün. Sonra rehberle karşılaştır.",
  ],
  [
    "dhikr",
    "Remember Allah",
    "Say Subhanallah slowly. Reflect on its meaning, “Glory be to Allah.”",
    "Allah’ı an",
    "Sübhanallah derken Allah’ın her türlü eksiklikten uzak olduğunu düşün.",
  ],
  [
    "questions",
    "Find a local contact",
    "Ask a nearby mosque whether it offers classes or a contact person for new Muslims.",
    "Yakınında destek bul",
    "Yakındaki camide yeni Müslümanlara yönelik bir ders veya danışabileceğin biri olup olmadığını sor.",
  ],
  [
    "salah",
    "Practise a prayer cycle",
    "Walk through the movements of one rak‘ah with someone who prays regularly.",
    "Bir rekât çalış",
    "Düzenli namaz kılan biriyle bir rekâtın hareketlerini gözden geçir.",
  ],
  [
    "read",
    "A little more each day",
    "Read the next verse. Join it to the verses you know and listen again.",
    "Bir ayet daha",
    "Bir sonraki ayeti oku. Bildiğin ayetlerle birleştir ve yeniden dinle.",
  ],
  [
    "belief",
    "Meet a messenger",
    "Choose one prophet mentioned in the guide. Ask a teacher where to read his story in the Quran.",
    "Bir peygamberi tanı",
    "Rehberde adı geçen bir peygamber seç. Kıssasını Kur’an’da nerede bulacağını bir hocaya sor.",
  ],
  [
    "salah",
    "Prayer away from home",
    "Plan a clean, quiet place to pray at work, school or on your next outing.",
    "Ev dışında namaz",
    "İşte, okulda veya dışarı çıktığında namaz kılabileceğin temiz ve sakin bir yer belirle.",
  ],
  [
    "dhikr",
    "Give thanks",
    "Think of a kindness you received today and say Alhamdulillah, “All praise belongs to Allah.”",
    "Şükret",
    "Bugün sana yapılan bir iyiliği düşün ve “Hamd Allah’a aittir” anlamındaki Elhamdülillah sözünü söyle.",
  ],
  [
    "read",
    "Read for meaning",
    "Read the verse in Al-Fatihah where we ask Allah to guide us to the straight path. Think about a choice you face today.",
    "Anlamını düşün",
    "Fâtiha’da Allah’tan bizi doğru yola iletmesini dilediğimiz ayeti ve mealini oku. Bugün vereceğin bir kararı düşün.",
  ],
  [
    "questions",
    "A first visit",
    "If you are comfortable visiting a mosque, check the time of a prayer and ask someone to meet you there.",
    "Cami ziyareti",
    "Camiye gitmeye hazırsan namaz saatine bak. Birinden orada seni karşılamasını iste.",
  ],
  [
    "ikhlas",
    "A short chapter",
    "Listen to Al-Ikhlas and read the meaning of its four verses.",
    "Kısa bir sure",
    "İhlâs suresini dinle ve dört ayetinin anlamını oku.",
  ],
  [
    "read",
    "Practise together",
    "Read the next verse of Al-Fatihah. Ask someone to listen to the lines you have learned.",
    "Birlikte çalış",
    "Fâtiha’dan sonraki ayeti oku. Öğrendiğin ayetleri birine dinlet.",
  ],
  [
    "belief",
    "Kindness in action",
    "Think of someone who could use a little help. Offer a meal, a visit or a few minutes of your time.",
    "Bir iyilik yap",
    "Yardıma ihtiyaç duyabilecek birini düşün. Bir yemek, ziyaret veya birkaç dakikanı teklif et.",
  ],
  [
    "salah",
    "Learn the sitting words",
    "Ask a teacher to show you the sitting position and explain the words of the tashahhud.",
    "Oturuşu öğren",
    "Bir hocadan namazdaki oturuşu göstermesini ve Tahiyyat duasının anlamını anlatmasını iste.",
  ],
  [
    "read",
    "Finish the chapter",
    "Listen to the remaining verses of Al-Fatihah. Repeat them one line at a time.",
    "Sureyi tamamla",
    "Fâtiha’nın kalan ayetlerini dinle. Her birini ayrı ayrı tekrar et.",
  ],
  [
    "listen",
    "A regular time to listen",
    "Choose a time you can set aside for listening to the Quran. Start with a few minutes.",
    "Dinleme zamanı",
    "Kur’an dinlemek için kendine uygun bir zaman seç. Birkaç dakika ile başla.",
  ],
  [
    "belief",
    "Explore the five pillars",
    "Review the five pillars. Choose a question about charity, fasting or pilgrimage to ask an imam.",
    "İslam’ın beş şartı",
    "Beş şartı gözden geçir. Zekât, oruç veya hacla ilgili bir soru hazırlayıp bir imama sor.",
  ],
  [
    "read",
    "Al-Fatihah (Turkish) together",
    "Recite what you know, then listen to the full chapter. Keep practising any line you find difficult.",
    "Fâtiha’yı birlikte oku",
    "Bildiğin ayetleri oku, sonra surenin tamamını dinle. Zorlandığın ayetleri çalışmaya devam et.",
  ],
  [
    "questions",
    "Choose your next step",
    "Look back at what you have learned. Choose a daily practice to keep and a person you can turn to with questions.",
    "Sonraki adımını seç",
    "Öğrendiklerine dönüp bak. Sürdürmek istediğin bir alışkanlığı ve sorularını danışabileceğin birini belirle.",
  ],
];
const guides = [
  [
    "wudu",
    t("Wudu · Hanafi practice", "Abdest · Hanefî mezhebi"),
    "https://islamansiklopedisi.org.tr/abdest",
    t("TDV · Wudu (Turkish)", "TDV · Abdest"),
    [
      t(
        "Intend to make wudu and say Bismillah. Wash your hands to the wrists, rinse your mouth and clean your nose with water. These are Sunnah practices.",
        "Abdeste niyet et ve besmele çek. Ellerini bileklerine kadar yıka, ağzına ve burnuna su verip temizle. Bunlar abdestin sünnetlerindendir.",
      ),
      t(
        "Wash your entire face. Then wash both arms, including the elbows, starting with the right.",
        "Yüzünün tamamını yıka. Sağdan başlayarak iki kolunu dirseklerle birlikte yıka.",
      ),
      t(
        "With wet hands, wipe your head. Wiping at least a quarter of the head is obligatory. Wiping the whole head and the ears is Sunnah.",
        "Islak ellerinle başını mesh et. Başın en az dörtte birini mesh etmek farzdır. Başın tamamını ve kulakları mesh etmek sünnettir.",
      ),
      t(
        "Wash both feet, including the ankles, starting with the right. Make sure water reaches between the toes.",
        "Sağdan başlayarak iki ayağını ayak bileklerindeki kemiklerle birlikte yıka. Suyun parmak aralarına ulaşmasına dikkat et.",
      ),
    ],
  ],
  [
    "salah",
    t("Salah · Hanafi practice", "Namaz · Hanefî mezhebi"),
    "https://islamansiklopedisi.org.tr/namaz",
    t("TDV · Prayer (Turkish)", "TDV · Namaz"),
    [
      t(
        "The obligatory parts of the five daily prayers are Fajr (2 units), Dhuhr (4), Asr (4), Maghrib (3) and Isha (4). Here is the first unit, called a rak‘ah, when praying alone.",
        "Sabah namazının farzı 2, öğlenin 4, ikindinin 4, akşamın 3, yatsının 4 rekâttır. Aşağıda tek başına kılınan bir farz namazın ilk rekâtını öğrenebilirsin.",
      ),
      t(
        "Check that the prayer time has begun. Make wudu, wear clean clothing that covers the required parts of your body and face the Kaaba in a clean place.",
        "Namaz vaktinin girdiğinden emin ol. Abdest al, örtülmesi gereken yerlerini temiz bir giysiyle ört. Temiz bir yerde kıbleye dön.",
      ),
      t(
        "Intend the prayer in your heart. Stand if able and begin with “Allahu akbar”. Recite the opening prayer (Subhanaka), seek refuge in Allah, say Bismillah, then recite Al-Fatihah and a short surah.",
        "Kılacağın namaza kalben niyet et. Gücün yetiyorsa ayakta “Allahü ekber” diyerek namaza başla. Sübhâneke’yi oku. Eûzü besmeleden sonra Fâtiha’yı ve ardından kısa bir sûreyi oku.",
      ),
      t(
        "Say “Allahu akbar” and bow with your hands on your knees. Pause, then stand fully upright and pause again.",
        "“Allahü ekber” diyerek rükûya eğil, ellerini dizlerine koy. Rükûda bir süre dur. Sonra tam doğrul ve ayakta bir süre bekle.",
      ),
      t(
        "Prostrate with your forehead and nose on the ground. Sit briefly, then prostrate a second time. Pause in each position. This completes the first rak‘ah.",
        "Alnın ve burnun yere değecek şekilde secdeye git. Doğrulup otur, ardından ikinci secdeyi yap. Her harekette bir süre dur. Böylece ilk rekât tamamlanır.",
      ),
      t(
        "Stand for the second rak‘ah. Ask a teacher to show you the remaining units, the words of each movement, the seated recitations and the closing salams.",
        "İkinci rekât için ayağa kalk. Diğer rekâtları, her harekette söylenecek sözleri, oturuşlarda okunan duaları ve selam verişi bir hocadan uygulamalı olarak öğren.",
      ),
    ],
  ],
];
for (const [key, label, url, source, lines] of guides) {
  const panel = document.createElement("details");
  panel.id = key;
  panel.innerHTML =
    "<summary>" +
    label +
    "<i></i></summary><ol>" +
    lines.map((line) => "<li>" + line + "</li>").join("") +
    "</ol><p>" +
    t(
      "This short introduction follows the Hanafi school. Some details differ in other Sunni schools.",
      "Bu kısa anlatım Hanefî mezhebine göredir. Diğer Ehl-i sünnet mezheplerinde bazı uygulamalar farklılık gösterebilir.",
    ) +
    '</p><a class="link" href="' +
    url +
    '">' +
    source +
    "</a>";
  icon(panel.querySelector("i"), "chevron-down");
  $("#lessons").append(panel);
}
function reveal(hash) {
  if (["#salah", "#wudu"].includes(hash)) $(hash).open = true;
}
document.addEventListener("click", (e) => reveal(e.target.closest("a")?.hash));
addEventListener("hashchange", () => reveal(location.hash));
reveal(location.hash);
let progress = {};
try {
  progress = JSON.parse(readPref("journey")) || {};
} catch {}
let currentDay = days[progress.index] ? Number(progress.index) : 0;
const finished = new Set(
  Array.isArray(progress.done)
    ? progress.done.filter((i) => Number.isInteger(i) && days[i])
    : [],
);
const dayLabel = t("Day ", "Gün ");
const squares = days.map((_, i) => {
  const btn = document.createElement("button");
  btn.textContent = i + 1;
  btn.onclick = () => update(i);
  $("#calendar").append(btn);
  return btn;
});
function update(index, save = true) {
  currentDay = index;
  const [topic, en, body, tk, copy] = days[index];
  $("#day").textContent = dayLabel + (index + 1);
  $("#task").textContent = t(en, tk);
  $("#action").textContent = t(body, copy);
  $("#more").textContent = topics[topic][0] + " ↗";
  $("#more").href = topics[topic][1];
  $("#done").textContent =
    finished.size + "/30 " + t("days complete", "gün tamamlandı");
  $("progress").value = finished.size;
  $("#prev").disabled = index === 0;
  $("#next").disabled = index === 29;
  $("#complete").textContent = finished.has(index)
    ? t("Undo completion", "İşareti kaldır")
    : t("Mark complete", "Tamamladım");
  squares.forEach((btn, i) => {
    btn.classList.toggle("checked", finished.has(i));
    btn.setAttribute(
      "aria-label",
      dayLabel +
        (i + 1) +
        (finished.has(i) ? t(" complete", " tamamlandı") : ""),
    );
    btn.setAttribute("aria-pressed", String(i === index));
  });
  if (
    save &&
    !savePref("journey", JSON.stringify({ index, done: [...finished] }))
  )
    $("#storageNote").textContent = t(
      "Progress is available in this tab only.",
      "İlerleme yalnızca bu sekmede tutuluyor.",
    );
}
$("#complete").onclick = () => {
  if (finished.has(currentDay)) finished.delete(currentDay);
  else finished.add(currentDay);
  update(currentDay);
};
$("#prev").onclick = () => update(currentDay - 1);
$("#next").onclick = () => update(currentDay + 1);
$("#reset").onclick = () => {
  if (
    confirm(
      t(
        "Clear all progress for these 30 days?",
        "30 günlük ilerleme silinsin mi?",
      ),
    )
  ) {
    finished.clear();
    update(0);
  }
};
update(currentDay, false);
