// Each row is a short reading unit. Latin letters approximate the sound.
const worshipLessons = (() => {
  const line = (arabic, latin, en, tk) => ({
    arabic,
    latin,
    meaning: t(en, tk),
  });
  const bism = line(
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "Bismillāhir-raḥmānir-raḥīm",
    "In the name of Allah, the Most Compassionate, the Most Merciful.",
    "Rahmân ve Rahîm olan Allah’ın adıyla.",
  );
  const takbir = line(
    "اللَّهُ أَكْبَرُ",
    "Allāhu akbar",
    "Allah is the Greatest.",
    "Allah en büyüktür.",
  );
  const fatiha = [
    bism,
    line(
      "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      "Al-ḥamdu lillāhi rabbil-‘ālamīn",
      "All praise belongs to Allah, Lord of all worlds.",
      "Bütün övgüler âlemlerin Rabbi Allah’a aittir.",
    ),
    line(
      "الرَّحْمَٰنِ الرَّحِيمِ",
      "Ar-raḥmānir-raḥīm",
      "The Most Compassionate, the Most Merciful.",
      "O, Rahmân ve Rahîm’dir.",
    ),
    line(
      "مَالِكِ يَوْمِ الدِّينِ",
      "Māliki yawmid-dīn",
      "Master of the Day of Judgment.",
      "Hesap gününün sahibidir.",
    ),
    line(
      "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
      "Iyyāka na‘budu wa iyyāka nasta‘īn",
      "You alone we worship and You alone we ask for help.",
      "Yalnız sana kulluk eder, yalnız senden yardım dileriz.",
    ),
    line(
      "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
      "Ihdinaṣ-ṣirāṭal-mustaqīm",
      "Guide us along the straight path.",
      "Bizi dosdoğru yola ilet.",
    ),
    line(
      "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      "Ṣirāṭal-ladhīna an‘amta ‘alayhim, ghayril-maghḍūbi ‘alayhim wa laḍ-ḍāllīn",
      "The path of those You have blessed. Keep us from the way of those who incurred anger or went astray.",
      "Nimet verdiğin kimselerin yoluna, gazaba uğrayanların ve sapmışların yoluna değil.",
    ),
  ];
  const kawthar = [
    line(
      "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
      "Innā a‘ṭaynākal-kawthar",
      "We have granted you abundance.",
      "Biz sana Kevser’i verdik.",
    ),
    line(
      "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
      "Faṣalli lirabbika wanḥar",
      "So pray to your Lord and offer sacrifice.",
      "Öyleyse Rabbin için namaz kıl ve kurban kes.",
    ),
    line(
      "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
      "Inna shāni’aka huwal-abtar",
      "It is the one who hates you who will be cut off.",
      "Asıl sonu kesik olan, sana kin duyandır.",
    ),
  ];
  const ikhlas = [
    line(
      "قُلْ هُوَ اللَّهُ أَحَدٌ",
      "Qul huwallāhu aḥad",
      "Say that He is Allah, the One.",
      "De ki O Allah birdir.",
    ),
    line(
      "اللَّهُ الصَّمَدُ",
      "Allāhuṣ-ṣamad",
      "Allah is needed by all and needs none.",
      "Her şey O’na muhtaçtır. Allah hiçbir şeye muhtaç değildir.",
    ),
    line(
      "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      "Lam yalid wa lam yūlad",
      "He neither begets nor was born.",
      "O doğurmamış ve doğmamıştır.",
    ),
    line(
      "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
      "Wa lam yakun lahu kufuwan aḥad",
      "No one is equal to Him.",
      "Hiçbir şey O’na denk değildir.",
    ),
  ];
  const testimony = [
    line(
      "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ",
      "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt",
      "All honours, prayers and good deeds belong to Allah.",
      "Bütün hürmetler, dualar ve güzel işler Allah’a aittir.",
    ),
    line(
      "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
      "As-salāmu ‘alayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh",
      "Peace, Allah’s mercy and His blessings be upon you, O Prophet.",
      "Ey Peygamber, selam, Allah’ın rahmeti ve bereketi senin üzerine olsun.",
    ),
    line(
      "السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ",
      "As-salāmu ‘alaynā wa ‘alā ‘ibādillāhiṣ-ṣāliḥīn",
      "Peace be upon us and Allah’s righteous servants.",
      "Selam bize ve Allah’ın salih kullarına olsun.",
    ),
    line(
      "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      "Ash-hadu an lā ilāha illallāh, wa ash-hadu anna Muḥammadan ‘abduhū wa rasūluh",
      "I testify that there is no god but Allah and that Muhammad is His servant and Messenger.",
      "Şahitlik ederim ki Allah’tan başka ilah yoktur ve Muhammed O’nun kulu ve elçisidir.",
    ),
  ];
  const blessings = [
    line(
      "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
      "Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallayta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm. Innaka ḥamīdun majīd.",
      "O Allah, bestow grace on Muhammad and his family as You did on Abraham and his family. You are worthy of praise and glory.",
      "Allah’ım, İbrahim’e ve ailesine rahmet ettiğin gibi Muhammed’e ve ailesine de rahmet et. Sen övgüye layıksın, şanın yücedir.",
    ),
    line(
      "اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
      "Allāhumma bārik ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm. Innaka ḥamīdun majīd.",
      "O Allah, bless Muhammad and his family as You blessed Abraham and his family. You are worthy of praise and glory.",
      "Allah’ım, İbrahim’e ve ailesine bereket verdiğin gibi Muhammed’e ve ailesine de bereket ver. Sen övgüye layıksın, şanın yücedir.",
    ),
    line(
      "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      "Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ‘adhāban-nār",
      "Our Lord, grant us good in this life and the next and protect us from the Fire.",
      "Rabbimiz, bize dünyada ve âhirette iyilik ver, bizi ateş azabından koru.",
    ),
    line(
      "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
      "Rabbanaghfir lī wa liwālidayya wa lil-mu’minīna yawma yaqūmul-ḥisāb",
      "Our Lord, forgive me, my parents and the believers on the Day of Judgment.",
      "Rabbimiz, hesap günü beni, annemi, babamı ve müminleri bağışla.",
    ),
  ];
  const greeting = line(
    "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    "As-salāmu ‘alaykum wa raḥmatullāh",
    "Peace and Allah’s mercy be upon you.",
    "Allah’ın selamı ve rahmeti üzerinize olsun.",
  );
  const step = (pose, title, body, lines = [], round = 0) => ({
    pose,
    title,
    body,
    lines,
    round,
  });
  const wash = [
    step(
      "drop",
      t("Intention", "Niyet ve besmele"),
      t(
        "Intend in your heart to make wudu for Allah. Say Bismillah. Remove anything that blocks water from reaching the skin or nails.",
        "Allah rızası için abdest almaya kalben niyet et. Besmele çek. Suyun deriye veya tırnaklara ulaşmasını engelleyen şeyleri gider.",
      ),
      [bism],
    ),
    step(
      "hands",
      t("Hands", "Eller"),
      t(
        "Wash both hands up to the wrists three times. Rub between your fingers and move any rings so water reaches underneath.",
        "Ellerini bileklerine kadar üç defa yıka. Parmak aralarını ovuştur. Varsa yüzüğünü oynatıp altına su ulaştır.",
      ),
    ),
    step(
      "mouth",
      t("Mouth", "Ağız"),
      t(
        "Take water in your right hand, rinse your mouth and spit it out. Do this three times.",
        "Sağ elinle ağzına su al, çalkala ve suyu çıkar. Bunu üç defa yap.",
      ),
    ),
    step(
      "nose",
      t("Nose", "Burun"),
      t(
        "Bring a little water to your nostrils with your right hand. Gently clear your nose with your left. Repeat three times in total.",
        "Sağ elinle burnuna hafifçe su ver, sol elinle temizle. Toplam üç defa tekrarla.",
      ),
    ),
    step(
      "face",
      t("Face", "Yüz"),
      t(
        "Wash from your usual hairline to your chin and from ear to ear three times. Washing the whole face once is obligatory.",
        "Saç bitiminden çene altına, bir kulaktan diğerine yüzünü üç defa yıka. Yüzün tamamını bir defa yıkamak farzdır.",
      ),
    ),
    step(
      "arm",
      t("Arms", "Kollar"),
      t(
        "Wash the right arm and then the left, including the elbows. Wash each three times. One complete wash of each is obligatory.",
        "Önce sağ, sonra sol kolunu dirsekler dâhil üçer defa yıka. Her iki kolu birer defa tamamen yıkamak farzdır.",
      ),
    ),
    step(
      "head",
      t("Wipe the head", "Başı mesh et"),
      t(
        "With freshly wetted hands, wipe the head once from the front towards the back. Wiping at least a quarter is obligatory in the Hanafi school.",
        "Ellerini yeniden ıslatıp başını önden arkaya bir defa mesh et. Hanefî mezhebinde başın en az dörtte birini mesh etmek farzdır.",
      ),
    ),
    step(
      "ears",
      t("Ears", "Kulaklar"),
      t(
        "Wipe the folds of your ears with wet index fingers and behind them with your thumbs once.",
        "Islak işaret parmaklarınla kulak kıvrımlarını, başparmaklarınla kulaklarının arkasını bir defa mesh et.",
      ),
    ),
    step(
      "foot",
      t("Feet", "Ayaklar"),
      t(
        "Wash the right foot, then the left, including ankle bones, heels and between toes. Wash each three times. One complete wash of each is obligatory.",
        "Sağdan başlayarak ayaklarını bilek kemikleri ve topuklarla birlikte üçer defa yıka. Parmak aralarını unutma. Her ayağı bir defa tamamen yıkamak farzdır.",
      ),
    ),
    step(
      "drop",
      t("After wudu", "Abdest sonrası dua"),
      t(
        "You can now say this testimony and prayer. It is optional.",
        "Abdestten sonra bu şehadeti ve duayı okuyabilirsin. Okumak abdestin şartı değildir.",
      ),
      [
        line(
          "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
          "Ash-hadu an lā ilāha illallāhu waḥdahū lā sharīka lah, wa ash-hadu anna Muḥammadan ‘abduhū wa rasūluh",
          "I testify that there is no god but Allah alone, without partner, and that Muhammad is His servant and Messenger.",
          "Şahitlik ederim ki tek olan ve ortağı bulunmayan Allah’tan başka ilah yoktur ve Muhammed O’nun kulu ve elçisidir.",
        ),
        line(
          "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
          "Allāhummaj‘alnī minat-tawwābīna waj‘alnī minal-mutaṭahhirīn",
          "O Allah, make me one of those who repent often and purify themselves.",
          "Allah’ım, beni çok tövbe eden ve temizlenen kullarından eyle.",
        ),
      ],
    ),
  ];
  const prayers = [
    ["fajr", t("Fajr", "Sabah"), 2],
    ["dhuhr", t("Dhuhr", "Öğle"), 4],
    ["asr", t("Asr", "İkindi"), 4],
    ["maghrib", t("Maghrib", "Akşam"), 3],
    ["isha", t("Isha", "Yatsı"), 4],
  ];
  function salah(id, woman) {
    const [, name, count] = prayers.find(([key]) => key === id);
    const list = [
      step(
        "up",
        t("Prepare for " + name, name + " namazına hazırlık"),
        t(
          "Practise before prayer. For the prayer itself, check the time, make sure you are ritually pure, cover appropriately and face the Kaaba in a clean place. Intend this obligatory prayer in your heart.",
          "Bu prova namaz öncesi içindir. Namaz için vaktin girdiğinden, gerekli temizliği yaptığından ve abdestli olduğundan emin ol. Örtünmeye dikkat et, temiz bir yerde kıbleye dön. Bu vaktin farzını kılmaya kalben niyet et.",
        ),
      ),
    ];
    const clasp = woman
      ? t(
          "Place your right hand over your left on your chest.",
          "Göğsünde sağ elini sol elinin üzerine koy.",
        )
      : t(
          "Hold your left wrist with your right hand below your navel.",
          "Göbek altında sağ elinle sol bileğini tut.",
        );
    const sit = woman
      ? t(
          "Sit with both feet tucked to your right.",
          "Ayaklarını sağ yanına çıkararak otur.",
        )
      : t(
          "Sit on your left foot with your right foot upright and toes towards the Kaaba.",
          "Sol ayağının üzerine otur. Sağ ayağını dik tutup parmaklarını kıbleye yönelt.",
        );
    for (let r = 1; r <= count; r++) {
      const add = (pose, title, body, lines) =>
        list.push(step(pose, title, body, lines, r));
      if (r === 1) {
        add(
          "raise",
          t("Opening takbir", "İftitah tekbiri"),
          woman
            ? t(
                "Stand and raise your hands to shoulder height, palms towards the Kaaba. Say the takbir.",
                "Ayakta ellerini omuz hizasına kaldır. Avuç içlerin kıbleye dönükken tekbir getir.",
              )
            : t(
                "Stand and raise your hands, palms towards the Kaaba, thumbs near the earlobes. Say the takbir.",
                "Ayakta ellerini başparmakların kulak memelerine gelecek şekilde kaldır. Avuç içlerin kıbleye dönükken tekbir getir.",
              ),
          [takbir],
        );
        add(
          "fold",
          t("Opening prayer", "Sübhâneke"),
          clasp +
            " " +
            t(
              "Read the opening prayer and seek refuge in Allah.",
              "Sübhâneke’yi oku, ardından eûzü çek.",
            ),
          [
            line(
              "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلٰهَ غَيْرُكَ",
              "Subḥānakallāhumma wa biḥamdika wa tabārakasmuka wa ta‘ālā jadduka wa lā ilāha ghayruk",
              "Glory and praise to You, O Allah. Blessed is Your name, exalted is Your majesty. There is no god but You.",
              "Allah’ım, seni eksikliklerden uzak tutar ve sana hamdederim. Adın mübarek, şanın yücedir. Senden başka ilah yoktur.",
            ),
            line(
              "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
              "A‘ūdhu billāhi minash-shayṭānir-rajīm",
              "I seek refuge in Allah from the accursed Satan.",
              "Kovulmuş şeytandan Allah’a sığınırım.",
            ),
          ],
        );
      } else
        add(
          "fold",
          t("Stand again", "Yeniden kıyam"),
          t("Say the takbir as you stand. ", "Tekbir getirerek ayağa kalk. ") +
            clasp,
          [takbir],
        );
      add(
        "fold",
        t("Al-Fatihah", "Fâtiha"),
        t(
          "Begin with Bismillah. After the last verse, say Amin quietly.",
          "Besmeleyle başla. Son ayetten sonra sessizce âmin de.",
        ),
        fatiha,
      );
      if (r <= 2)
        add(
          "fold",
          r === 1
            ? t("Al-Kawthar", "Kevser sûresi")
            : t("Al-Ikhlas", "İhlâs sûresi"),
          t(
            "In the first two units, follow Al-Fatihah with a short surah. Here is one example.",
            "İlk iki rekâtta Fâtiha’dan sonra kısa bir sûre oku. Aşağıdaki sûre bir örnektir.",
          ),
          r === 1 ? kawthar : ikhlas,
        );
      add(
        "bow",
        t("Bow", "Rükû"),
        t("Say the takbir and bow. ", "Tekbirle rükûya eğil. ") +
          (woman
            ? t(
                "Bend your knees slightly, keeping fingers together on your knees.",
                "Dizlerini hafif bük, parmakların bitişik hâlde ellerini dizlerine koy.",
              )
            : t(
                "Keep your back level and grip your knees with fingers apart.",
                "Sırtını düz tut, parmaklarını açarak dizlerini kavra.",
              )) +
          t(" Repeat the praise three times.", " Tesbihi üç kez söyle."),
        [
          takbir,
          line(
            "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
            "Subḥāna rabbiyal-‘aẓīm",
            "Glory to my Lord, the Magnificent.",
            "Azamet sahibi Rabbimi eksikliklerden tenzih ederim.",
          ),
        ],
      );
      add(
        "up",
        t("Stand upright", "Kavme"),
        t(
          "Say the first phrase as you rise. Stand fully upright, arms at your sides. Pause and say the second phrase.",
          "İlk sözü söyleyerek doğrul. Kollarını yanlarına bırakıp dimdik dur ve ikinci sözü söyle.",
        ),
        [
          line(
            "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
            "Sami‘allāhu liman ḥamidah",
            "Allah hears those who praise Him.",
            "Allah kendisine hamd edeni işitir.",
          ),
          line(
            "رَبَّنَا لَكَ الْحَمْدُ",
            "Rabbanā lakal-ḥamd",
            "Our Lord, all praise is Yours.",
            "Rabbimiz, hamd sana aittir.",
          ),
        ],
      );
      for (let j = 1; j <= 2; j++) {
        add(
          "down",
          j === 1
            ? t("First prostration", "İlk secde")
            : t("Second prostration", "İkinci secde"),
          t(
            "Say the takbir. Rest your knees, palms, forehead and nose on the ground, toes towards the Kaaba. ",
            "Tekbir getir. Dizlerini, avuçlarını, alnını ve burnunu yere koy. Ayak parmaklarını kıbleye çevir. ",
          ) +
            (woman
              ? t("Keep your arms close.", "Kollarını yanlarına bitiştir.")
              : t(
                  "Keep elbows lifted and away from your sides.",
                  "Dirseklerini yerden ve yanlarından uzak tut.",
                )) +
            t(" Repeat the praise three times.", " Tesbihi üç kez söyle."),
          [
            takbir,
            line(
              "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",
              "Subḥāna rabbiyal-a‘lā",
              "Glory to my Lord, the Most High.",
              "Yüce Rabbimi eksikliklerden tenzih ederim.",
            ),
          ],
        );
        if (j === 1)
          add(
            "sit",
            t("Sit briefly", "İki secde arası"),
            t("Rise with the takbir. ", "Tekbirle doğrul. ") +
              sit +
              t(
                " Rest your hands on your thighs and pause.",
                " Ellerini uyluklarına koy ve biraz bekle.",
              ),
            [takbir],
          );
      }
      if (r === 2 || r === count)
        add(
          "sit",
          r === count
            ? t("Final sitting", "Son oturuş")
            : t("First sitting", "İlk oturuş"),
          t("Rise with the takbir. ", "Tekbirle doğrul. ") +
            sit +
            t(" Recite the testimony.", " Ettehiyyâtü’yü oku."),
          [takbir, ...testimony],
        );
      if (r === count) {
        add(
          "sit",
          t("Blessings and prayers", "Salli, Bârik ve Rabbenâ"),
          t(
            "Remain seated. Read the blessings and then the prayers.",
            "Oturuşunu koru. Salavatları ve ardından duaları oku.",
          ),
          blessings,
        );
        add(
          "right",
          t("Salam to the right", "Sağa selam"),
          t(
            "Turn your head to the right and say the greeting.",
            "Başını sağa çevirerek selam ver.",
          ),
          [greeting],
        );
        add(
          "left",
          t("Salam to the left", "Sola selam"),
          t(
            "Turn your head to the left and repeat the greeting to complete the prayer.",
            "Başını sola çevirerek tekrar selam ver. Böylece namaz tamamlanır.",
          ),
          [greeting],
        );
      }
    }
    return list;
  }
  const readings = {
    fatiha: [t("Al-Fatihah", "Fâtiha"), fatiha],
    kawthar: [t("Al-Kawthar", "Kevser"), kawthar],
    ikhlas: [t("Al-Ikhlas", "İhlâs"), ikhlas],
    tahiyyat: [t("Tashahhud", "Ettehiyyâtü"), testimony],
    salawat: [t("Blessings and prayers", "Salli, Bârik ve Rabbenâ"), blessings],
  };
  return { prayers, wash, salah, readings, step };
})();
