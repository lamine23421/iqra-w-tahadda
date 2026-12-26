/* ==========================================================================
   اقرأ وتحدّى — Rich Pedagogical Curriculum Dataset (AR + FR starter)
   Supports local MP3/OGG via optional `audio` field + Speech fallback
   ========================================================================== */

window.IQRA_I18N = {
  ar: {
    dir: 'rtl',
    appName: 'اقرأ وتحدّى',
    heroTitle: 'ألعاب اقرأ وتحدّى',
    surprise: 'فاجئني',
    navHome: 'الرئيسية',
    navHow: 'كيف نلعب؟',
    navTeacher: 'لوحة المعلم',
    filters: {
      all: 'الكل',
      solo: 'لحالي',
      group: 'مع مجموعة',
      fav: 'المفضلة',
    },
    playNow: 'العب الآن',
    team1Default: 'الفريق الأول',
    team2Default: 'الفريق الثاني',
    setupTeams: 'تجهيز الفريقين',
    startBattle: 'ابدأ التحدي',
    offlineReady: 'جاهز أوفلاين',
    stars: 'النجوم',
    mastered: 'متقن',
    mistakesCount: 'أخطاء للمراجعة',
    back: 'رجوع',
    listen: 'اسمع النطق',
    listenSlow: 'ببطء 🐢',
    hint: 'تلميح',
    next: 'التالي ←',
    finish: 'عرض النتيجة 🏆',
    correctMsg: 'ممتاز! قراءة رائعة 🌟',
    wrongMsg: 'حاول مرة ثانية! أضفناها إلى «أخطائي» للمراجعة 💛',
    emptyFav: 'لم تضف أي لعبة للمفضلة بعد! اضغط على أيقونة القلب ♥ في أي بطاقة.',
    emptyMistakes: 'يا بطل! لا توجد أخطاء حالياً للمراجعة 🎉',
  },
  fr: {
    dir: 'ltr',
    appName: 'Lis & Défie',
    heroTitle: 'Jeux Lis & Défie',
    surprise: 'Surprends-moi',
    navHome: 'Accueil',
    navHow: 'Comment jouer ?',
    navTeacher: 'Espace Prof',
    filters: {
      all: 'Tout',
      solo: 'Solo',
      group: 'En équipe',
      fav: 'Favoris',
    },
    playNow: 'Jouer',
    team1Default: 'Équipe 1',
    team2Default: 'Équipe 2',
    setupTeams: 'Préparer équipes',
    startBattle: 'Lancer le défi',
    offlineReady: 'Hors ligne OK',
    stars: 'Étoiles',
    mastered: 'Maîtrisé',
    mistakesCount: 'À revoir',
    back: 'Retour',
    listen: 'Écouter',
    listenSlow: 'Lentement 🐢',
    hint: 'Indice',
    next: 'Suivant →',
    finish: 'Voir résultat 🏆',
    correctMsg: 'Bravo ! Super lecture 🌟',
    wrongMsg: 'Presque ! Ajouté dans « Mes erreurs » 💛',
    emptyFav: 'Aucun favori encore ! Touche le cœur ♥ sur une carte.',
    emptyMistakes: 'Champion ! Aucune erreur à revoir 🎉',
  }
};

window.IQRA_CATEGORIES = [
  {
    id: 'letters',
    cssClass: 'cat-letters',
    sticker: 'assets/stickers/letters.png',
    modeTags: ['solo', 'group'],
    title: { ar: 'الحروف والأصوات', fr: 'Lettres & Sons' },
    subtitle: { ar: 'حركات ومدود', fr: 'Voyelles & sons' },
    level: 1,
    description: {
      ar: 'تعرّف على شكل الحرف واسمه وصوته مع الفتحة والضمة والكسرة والسكون والمدود الثلاثة.',
      fr: 'Découvre les lettres, leurs noms et leurs sons avec les voyelles de base.'
    },
    rules: {
      ar: [
        'استمع إلى صوت الحرف مع الحركة (فتحة، ضمة، كسرة، سكون).',
        'جرّب الضغط على أزرار الحركات لسماع التغيّر الصوتي.',
        'اختر البطاقة المطابقة للصوت المطلوب لكسب نجمة.'
      ],
      fr: [
        'Écoute le son de la lettre ou de la syllabe.',
        'Clique sur les pastilles de voyelles pour comparer.',
        'Choisis la bonne carte pour gagner une étoile.'
      ]
    }
  },
  {
    id: 'dotless',
    cssClass: 'cat-dotless',
    sticker: 'assets/stickers/dotless.png',
    modeTags: ['solo', 'group'],
    title: { ar: 'بدون نقاط', fr: 'Sans points' },
    subtitle: { ar: 'أكمل النقاط', fr: 'Lettres proches' },
    level: 2,
    description: {
      ar: 'ميّز بين الحروف المتشابهة في الرسم (ب/ت/ث، ج/ح/خ، ف/ق، س/ش) بإكمال النقاط لقراءة الكلمة الصحيحة.',
      fr: 'Distingue les lettres visuellement proches en choisissant la bonne forme.'
    },
    rules: {
      ar: [
        'شاهد الكلمة التي ينقص حرفها النقاط (مثل: ٮـيـت).',
        'استمع للتلميح أو خَمّن الكلمة الصحيحة من الخيارات.',
        'اختيار الحرف المنقوط الصحيح يكمل الكلمة وينطقها.'
      ],
      fr: [
        'Observe le mot incomplet.',
        'Écoute l’indice audio si besoin.',
        'Choisis la bonne lettre pour compléter le mot.'
      ]
    }
  },
  {
    id: 'scrambled',
    cssClass: 'cat-scrambled',
    sticker: 'assets/stickers/scrambled.png',
    modeTags: ['solo', 'group'],
    title: { ar: 'حروف مبعثرة', fr: 'Lettres mêlées' },
    subtitle: { ar: 'رتّب الكلمة', fr: 'Reconstruis le mot' },
    level: 3,
    description: {
      ar: 'رتّب الحروف أو المقاطع المبعثرة بالترتيب الصحيح لبناء كلمة سليمة ونطقها.',
      fr: 'Remets les lettres ou syllabes dans l’ordre pour former le mot correct.'
    },
    rules: {
      ar: [
        'اضغط على البطاقات المبعثرة بالترتيب من اليمين إلى اليسار.',
        'يمكنك الضغط على أي حرف في الخانة لإرجاعه وتعديل الترتيب.',
        'عند اكتمال الكلمة سيُفحص الترتيب وتُقرأ الكلمة بصوت واضح.'
      ],
      fr: [
        'Clique sur les tuiles dans le bon ordre.',
        'Clique sur une tuile placée pour la retirer.',
        'Le mot est vérifié et lu automatiquement.'
      ]
    }
  },
  {
    id: 'sound',
    cssClass: 'cat-sound',
    sticker: 'assets/stickers/sound.png',
    modeTags: ['solo', 'group'],
    title: { ar: 'وش هالصوت؟', fr: 'Quel est ce son ?' },
    subtitle: { ar: 'الوعي الصوتي', fr: 'Écoute active' },
    level: 4,
    description: {
      ar: 'استمع لصوت حرف أو مقطع أو كلمة ثم اختر البطاقة المكتوبة المطابقة لما سمعت.',
      fr: 'Écoute attentivement un son ou un mot et retrouve la carte écrite.'
    },
    rules: {
      ar: [
        'اضغط على زر التشغيل لسماع الصوت (أو زر البطء للسماع بوضوح).',
        'ركّز في الفرق بين المدود والحركات القصيرة.',
        'اختر البطاقة المطابقة تماماً للصوت المسموع.'
      ],
      fr: [
        'Appuie sur Écouter (ou Lentement).',
        'Repère bien les sons proches.',
        'Sélectionne la carte correspondante.'
      ]
    }
  },
  {
    id: 'blending',
    cssClass: 'cat-blending',
    sticker: 'assets/stickers/blending.png',
    modeTags: ['solo', 'group'],
    title: { ar: 'دمج المقاطع', fr: 'Fusion syllabes' },
    subtitle: { ar: 'اقرأ الكلمة', fr: 'Assembler & lire' },
    level: 5,
    description: {
      ar: 'اركب المقاطع الصوتية معاً (مثل: كَـ + تَـ + بَ) وتدرّب على قراءتها كلمة واحدة متصلة.',
      fr: 'Assemble les syllabes pour lire le mot entier avec fluidité.'
    },
    rules: {
      ar: [
        'يُظلَّل كل مقطع أثناء نطقه بالترتيب.',
        'اضغط على أي مقطع لسماعه منفرداً.',
        'اختر الكلمة الصحيحة الناتجة عن دمج المقاطع.'
      ],
      fr: [
        'Chaque syllabe s’illumine pendant la lecture.',
        'Touche une syllabe pour l’entendre seule.',
        'Choisis le mot formé par l’assemblage.'
      ]
    }
  },
  {
    id: 'odd',
    cssClass: 'cat-odd',
    sticker: 'assets/stickers/odd.svg',
    modeTags: ['solo', 'group'],
    title: { ar: 'الدخيل', fr: 'L’intrus' },
    subtitle: { ar: 'صائد الحرف', fr: 'Chasse aux sons' },
    level: 6,
    description: {
      ar: 'استخرج الكلمة المختلفة أو التي لا تحتوي على الصوت/الحرف المستهدف بين أربع كلمات.',
      fr: 'Trouve le mot intrus qui ne contient pas le son demandé.'
    },
    rules: {
      ar: [
        'اقرأ الكلمات الأربع وانتبه للحرف المطلوب في أعلى البطاقة.',
        'ثلاث كلمات تحتوي على الصوت المستهدف، وواحدة دخيلة!',
        'اضغط على الكلمة الدخيلة للفوز بالنقطة.'
      ],
      fr: [
        'Lis les quatre mots proposés.',
        'Trois contiennent le son cible, un est différent.',
        'Touche l’intrus pour gagner le point.'
      ]
    }
  },
  {
    id: 'sentences',
    cssClass: 'cat-sentences',
    sticker: 'assets/stickers/sentences.png',
    modeTags: ['solo', 'group'],
    title: { ar: 'الجمل والفقرات', fr: 'Phrases courtes' },
    subtitle: { ar: 'قراءة وفهم', fr: 'Lecture & sens' },
    level: 7,
    description: {
      ar: 'اقرأ جملاً وقصصاً قصيرة مشكّلة مع مؤقت اختياري، ثم أجب عن سؤال فهم بسيط.',
      fr: 'Lis de courtes phrases puis réponds à une question simple de compréhension.'
    },
    rules: {
      ar: [
        'استمع للجملة مع تظليل كل كلمة أثناء القراءة.',
        'تحدّ نفسك بقراءتها قبل انتهاء المؤقت (في وضع المجموعات).',
        'أجب عن سؤال الفهم البسيط للتأكد من استيعاب المعنى.'
      ],
      fr: [
        'Écoute la phrase avec surlignage mot à mot.',
        'Lis-la à voix haute avant de répondre.',
        'Choisis la bonne réponse de compréhension.'
      ]
    }
  },
  {
    id: 'mistakes',
    cssClass: 'cat-mistakes',
    sticker: 'assets/stickers/mistakes.svg',
    modeTags: ['solo'],
    title: { ar: 'أخطائي', fr: 'Mes erreurs' },
    subtitle: { ar: 'مراجعة ذكية', fr: 'Révision ciblée' },
    level: 8,
    description: {
      ar: 'تجميع تلقائي لكل البطاقات التي تعثرت فيها لتراجعها حتى تتقنها تماماً وتمسحها من القائمة.',
      fr: 'Regroupe automatiquement les cartes manquées pour les réviser jusqu’à maîtrise.'
    },
    rules: {
      ar: [
        'كل إجابة خاطئة تُحفظ هنا تلقائياً دون أي عقاب.',
        'عند الإجابة الصحيحة على البطاقة تُحذف من «أخطائي» وتكسب نجمة!',
        'طريقة رائعة لتركيز المراجعة على ما يحتاج تدريباً فقط.'
      ],
      fr: [
        'Chaque erreur est gardée ici pour s’entraîner.',
        'Réussir la carte la retire automatiquement de la liste.',
        'Idéal pour progresser à son rythme !'
      ]
    }
  }
];

/* Complete Sample Curriculum Items (Arabic + French starter) */
window.IQRA_ITEMS = {
  ar: {
    letters: [
      {
        id: 'ar_let_ba',
        type: 'letter',
        prompt: 'استمع للحرف مع الحركات، ثم اختر الصوت المطلوب:',
        letter: 'ب',
        letterName: 'بَاء',
        target: 'بُ',
        targetLabel: 'بَاء ضَمَّة',
        speakText: 'بُ',
        audio: 'assets/audio/letters/ba_damma.mp3',
        variants: [
          { text: 'بَ', label: 'فتحة' },
          { text: 'بُ', label: 'ضمة' },
          { text: 'بِ', label: 'كسرة' },
          { text: 'بْ', label: 'سكون' },
          { text: 'بَا', label: 'مد بالألف' },
          { text: 'بُو', label: 'مد بالواو' },
          { text: 'بِي', label: 'مد بالياء' }
        ],
        options: ['بَ', 'بُ', 'بِ', 'تُ'],
        answer: 'بُ',
        hint: 'شفة مضمومة مثل: بُرتقال 🍊'
      },
      {
        id: 'ar_let_ta',
        type: 'letter',
        prompt: 'أيُّ بطاقة تمثّل حرف التاء مع الكسرة؟',
        letter: 'ت',
        letterName: 'تَاء',
        target: 'تِ',
        targetLabel: 'تَاء كَسْرَة',
        speakText: 'تِ',
        audio: 'assets/audio/letters/ta_kasra.mp3',
        variants: [
          { text: 'تَ', label: 'فتحة' },
          { text: 'تُ', label: 'ضمة' },
          { text: 'تِ', label: 'كسرة' },
          { text: 'تْ', label: 'سكون' },
          { text: 'تَا', label: 'مد ألف' },
          { text: 'تِي', label: 'مد ياء' }
        ],
        options: ['تَ', 'تُ', 'تِ', 'ثِ'],
        answer: 'تِ',
        hint: 'الحركة تحت الحرف مثل: تِين 🌿'
      },
      {
        id: 'ar_let_jeem',
        type: 'letter',
        prompt: 'تعرّف على حرف الجيم مع الفتحة الطويلة (مد بالألف):',
        letter: 'ج',
        letterName: 'جِيم',
        target: 'جَا',
        targetLabel: 'جِيم مَدّ أَلِف',
        speakText: 'جَا',
        audio: 'assets/audio/letters/jeem_madd_a.mp3',
        variants: [
          { text: 'جَ', label: 'فتحة' },
          { text: 'جُ', label: 'ضمة' },
          { text: 'جِ', label: 'كسرة' },
          { text: 'جَا', label: 'مد ألف' },
          { text: 'جُو', label: 'مد واو' },
          { text: 'جِي', label: 'مد ياء' }
        ],
        options: ['جَ', 'جَا', 'جُو', 'حَا'],
        answer: 'جَا',
        hint: 'صوت طويل مثل بداية كلمة: جَامِع 🕌'
      },
      {
        id: 'ar_let_seen',
        type: 'letter',
        prompt: 'استمع للحرف ثم اختر المدّ بالواو:',
        letter: 'س',
        letterName: 'سِين',
        target: 'سُو',
        targetLabel: 'سِين مَدّ وَاو',
        speakText: 'سُو',
        audio: 'assets/audio/letters/seen_madd_u.mp3',
        variants: [
          { text: 'سَ', label: 'فتحة' },
          { text: 'سُ', label: 'ضمة' },
          { text: 'سِ', label: 'كسرة' },
          { text: 'سَا', label: 'مد ألف' },
          { text: 'سُو', label: 'مد واو' },
          { text: 'سِي', label: 'مد ياء' }
        ],
        options: ['سُ', 'سَا', 'سُو', 'شُو'],
        answer: 'سُو',
        hint: 'مدّ مضموم طويل مثل: سُوق 🛍️'
      },
      {
        id: 'ar_let_meem',
        type: 'letter',
        prompt: 'اختر حرف الميم مع المد بالياء:',
        letter: 'م',
        letterName: 'مِيم',
        target: 'مِي',
        targetLabel: 'مِيم مَدّ يَاء',
        speakText: 'مِي',
        audio: 'assets/audio/letters/meem_madd_i.mp3',
        variants: [
          { text: 'مَ', label: 'فتحة' },
          { text: 'مُ', label: 'ضمة' },
          { text: 'مِ', label: 'كسرة' },
          { text: 'مْ', label: 'سكون' },
          { text: 'مَا', label: 'مد ألف' },
          { text: 'مِي', label: 'مد ياء' }
        ],
        options: ['مِ', 'مَا', 'مُو', 'مِي'],
        answer: 'مِي',
        hint: 'مثل: جَمِيل ✨'
      },
      {
        id: 'ar_let_ra',
        type: 'letter',
        prompt: 'أيُّ خيار يمثّل حرف الراء مع السكون؟',
        letter: 'ر',
        letterName: 'رَاء',
        target: 'رْ',
        targetLabel: 'رَاء سُكُون',
        speakText: 'بَرْ',
        audio: 'assets/audio/letters/ra_sukun.mp3',
        variants: [
          { text: 'رَ', label: 'فتحة' },
          { text: 'رُ', label: 'ضمة' },
          { text: 'رِ', label: 'كسرة' },
          { text: 'رْ', label: 'سكون' },
          { text: 'رَا', label: 'مد ألف' }
        ],
        options: ['رَ', 'رُ', 'رْ', 'زْ'],
        answer: 'رْ',
        hint: 'دائرة صغيرة فوق الحرف مثل: بَرْد ❄️'
      }
    ],

    dotless: [
      {
        id: 'ar_dot_bayt',
        type: 'dotless',
        prompt: 'أكمل النقاط الناقصة لقراءة الكلمة الصحيحة:',
        skeleton: 'ٮـيـٮ',
        hint: 'مكان نسكن فيه مع عائلتنا 🏠',
        fullWord: 'بَيْت',
        speakText: 'بَيْت',
        audio: 'assets/audio/words/bayt.mp3',
        options: ['بَيْت', 'تَيْث', 'ثَيْب', 'نَيْت'],
        answer: 'بَيْت',
        explain: 'حرف (ب) بنقطة تحت، وحرف (ت) بنقطتين فوق.'
      },
      {
        id: 'ar_dot_tamar',
        type: 'dotless',
        prompt: 'ضع النقاط في مكانها الصحيح لتصبح فاكهة لذيذة:',
        skeleton: 'ٮـمـر',
        hint: 'نأكله في رمضان ويكون حلواً 🌴',
        fullWord: 'تَمْر',
        speakText: 'تَمْر',
        audio: 'assets/audio/words/tamr.mp3',
        options: ['بَمْر', 'تَمْر', 'ثَمْر', 'نَمْر'],
        answer: 'تَمْر',
        explain: 'حرف التاء (ت) له نقطتان فوقه.'
      },
      {
        id: 'ar_dot_jamal',
        type: 'dotless',
        prompt: 'ما الكلمة الصحيحة بعد إضافة النقاط؟',
        skeleton: 'حـمـل',
        hint: 'سفينة الصحراء القوي 🐫',
        fullWord: 'جَمَل',
        speakText: 'جَمَل',
        audio: 'assets/audio/words/jamal.mp3',
        options: ['جَمَل', 'حَمَل', 'خَمَل', 'جَنَل'],
        answer: 'جَمَل',
        explain: 'الجيم (ج) نقطتها في بطنها/أسفلها!'
      },
      {
        id: 'ar_dot_qamar',
        type: 'dotless',
        prompt: 'ميّز بين الفاء والقاف لإكمال الكلمة:',
        skeleton: 'ڡـمـر',
        hint: 'يضيء السماء في الليل 🌙',
        fullWord: 'قَمَر',
        speakText: 'قَمَر',
        audio: 'assets/audio/words/qamar.mp3',
        options: ['فَمَر', 'قَمَر', 'نَمَر', 'قَفَر'],
        answer: 'قَمَر',
        explain: 'القاف (ق) تحمل نقطتين فوق رأسها.'
      },
      {
        id: 'ar_dot_shams',
        type: 'dotless',
        prompt: 'أكمل النقاط لتشرق الكلمة!',
        skeleton: 'سـمـس',
        hint: 'تمنحنا الضوء والدفء صباحاً ☀️',
        fullWord: 'شَمْس',
        speakText: 'شَمْس',
        audio: 'assets/audio/words/shams.mp3',
        options: ['سَمْس', 'شَمْس', 'سَمْش', 'شَمْش'],
        answer: 'شَمْس',
        explain: 'تبدأ بحرف الشين (3 نقاط) وتنتهي بالسين (بدون نقاط).'
      },
      {
        id: 'ar_dot_khubz',
        type: 'dotless',
        prompt: 'اختر التشكيل المنقوط الصحيح لهذه الكلمة:',
        skeleton: 'حـٮـر',
        hint: 'طعام يومي نشتريه من المخبز 🍞',
        fullWord: 'خُبْز',
        speakText: 'خُبْز',
        audio: 'assets/audio/words/khubz.mp3',
        options: ['حُبْر', 'جُبْن', 'خُبْز', 'خُتْر'],
        answer: 'خُبْز',
        explain: 'خ (نقطة فوق) + ب (نقطة تحت) + ز (نقطة فوق).'
      }
    ],

    scrambled: [
      {
        id: 'ar_scr_kataba',
        type: 'scrambled',
        prompt: 'رتّب الحروف لتكوين كلمة تدل على الكتابة بالقلم:',
        tiles: ['بَ', 'كَـ', 'تَـ'],
        answerOrder: ['كَـ', 'تَـ', 'بَ'],
        fullWord: 'كَتَبَ',
        speakText: 'كَتَبَ',
        audio: 'assets/audio/words/kataba.mp3',
        hint: 'تبدأ بحرف الكاف (كَـ) ✍️'
      },
      {
        id: 'ar_scr_qalam',
        type: 'scrambled',
        prompt: 'رتّب الحروف لتصنع أداة نكتب بها:',
        tiles: ['مٌ', 'قَـ', 'ـلَـ'],
        answerOrder: ['قَـ', 'ـلَـ', 'مٌ'],
        fullWord: 'قَلَمٌ',
        speakText: 'قَلَمٌ',
        audio: 'assets/audio/words/qalam.mp3',
        hint: 'نمسكه باليد للرسم والكتابة ✏️'
      },
      {
        id: 'ar_scr_bahr',
        type: 'scrambled',
        prompt: 'أعد ترتيب الحروف المبعثرة:',
        tiles: ['رٌ', 'حْـ', 'بَـ'],
        answerOrder: ['بَـ', 'حْـ', 'رٌ'],
        fullWord: 'بَحْرٌ',
        speakText: 'بَحْرٌ',
        audio: 'assets/audio/words/bahr.mp3',
        hint: 'ماء أزرق واسع وأمواج 🌊'
      },
      {
        id: 'ar_scr_samak',
        type: 'scrambled',
        prompt: 'رتّب الحروف لقراءة اسم كائن يسبح:',
        tiles: ['كٌ', 'مَـ', 'سَـ'],
        answerOrder: ['سَـ', 'مَـ', 'كٌ'],
        fullWord: 'سَمَكٌ',
        speakText: 'سَمَكٌ',
        audio: 'assets/audio/words/samak.mp3',
        hint: 'يعيش في البحر ويحب السباحة 🐟'
      },
      {
        id: 'ar_scr_madrasa',
        type: 'scrambled',
        prompt: 'رتّب المقاطع الصوتية لتكوين الكلمة:',
        tiles: ['سَةٌ', 'مَدْ', 'رَ'],
        answerOrder: ['مَدْ', 'رَ', 'سَةٌ'],
        fullWord: 'مَدْرَسَةٌ',
        speakText: 'مَدْرَسَةٌ',
        audio: 'assets/audio/words/madrasa.mp3',
        hint: 'مكان نتعلم فيه القراءة مع أصدقائنا 🏫'
      }
    ],

    sound: [
      {
        id: 'ar_snd_ward',
        type: 'sound',
        prompt: 'استمع جيداً.. أيُّ بطاقة تطابق الصوت؟',
        displayCue: '🎧 ؟؟',
        speakText: 'وَرْدٌ',
        audio: 'assets/audio/words/ward.mp3',
        options: ['وَرْدٌ', 'بَرْدٌ', 'فَرْدٌ', 'وَقْتٌ'],
        answer: 'وَرْدٌ',
        hint: 'رائحته جميلة وألوانه زاهية 🌹'
      },
      {
        id: 'ar_snd_nahr',
        type: 'sound',
        prompt: 'وش هالصوت؟ اختر الكلمة المطابقة:',
        displayCue: '🎧 ؟؟',
        speakText: 'نَهْرٌ',
        audio: 'assets/audio/words/nahr.mp3',
        options: ['بَحْرٌ', 'نَهْرٌ', 'شَهْرٌ', 'ظَهْرٌ'],
        answer: 'نَهْرٌ',
        hint: 'يجري فيه الماء العذب 💧'
      },
      {
        id: 'ar_snd_qa',
        type: 'sound',
        prompt: 'انتبه لفرق المدّ! اختر المقطع الذي سمعته:',
        displayCue: '🔊 ؟؟',
        speakText: 'قَالُوا',
        audio: 'assets/audio/words/qalu.mp3',
        options: ['قَلَبَ', 'قَالُوا', 'فَالُوا', 'قُلْتُ'],
        answer: 'قَالُوا',
        hint: 'مدّ بالألف بعد القاف ثم مدّ بالواو!'
      },
      {
        id: 'ar_snd_sabah',
        type: 'sound',
        prompt: 'استمع ثم اختر الكلمة الصحيحة:',
        displayCue: '🎧 ؟؟',
        speakText: 'صَبَاحٌ',
        audio: 'assets/audio/words/sabah.mp3',
        options: ['سَبَاحٌ', 'صَبَاحٌ', 'مَسَاءٌ', 'صَيَّادٌ'],
        answer: 'صَبَاحٌ',
        hint: 'يبدأ بصوت الصاد المفخم 🌅'
      },
      {
        id: 'ar_snd_feel',
        type: 'sound',
        prompt: 'أيُّ بطاقة تمثّل الصوت المسموع؟',
        displayCue: '🎧 ؟؟',
        speakText: 'فِيلٌ',
        audio: 'assets/audio/words/feel.mp3',
        options: ['فُلٌّ', 'نِيلٌ', 'فِيلٌ', 'لَيْلٌ'],
        answer: 'فِيلٌ',
        hint: 'حيوان ضخم له خرطوم طويل 🐘'
      }
    ],

    blending: [
      {
        id: 'ar_bld_kataba',
        type: 'blending',
        prompt: 'ادمج المقاطع الصوتية التالية واقرأ الكلمة:',
        syllables: ['كَـ', 'تَـ', 'بَ'],
        fullWord: 'كَتَبَ',
        speakText: 'كَتَبَ',
        audio: 'assets/audio/words/kataba.mp3',
        options: ['كَتَبَ', 'كَبَتَ', 'تَبَكَ', 'كُتُبٌ'],
        answer: 'كَتَبَ',
        hint: 'ثلاث حركات فتح قصيرة متتالية.'
      },
      {
        id: 'ar_bld_qaraa',
        type: 'blending',
        prompt: 'ما الكلمة الناتجة عن دمج هذه المقاطع؟',
        syllables: ['قَـ', 'رَ', 'أَ'],
        fullWord: 'قَرَأَ',
        speakText: 'قَرَأَ',
        audio: 'assets/audio/words/qaraa.mp3',
        options: ['قَرُبَ', 'قَرَأَ', 'فَرَغَ', 'رَقَأَ'],
        answer: 'قَرَأَ',
        hint: 'أول كلمة نفعلها مع الكتاب 📖'
      },
      {
        id: 'ar_bld_kitaab',
        type: 'blending',
        prompt: 'انتبه للمدّ بالألف وادمج المقاطع:',
        syllables: ['كِـ', 'تَا', 'بٌ'],
        fullWord: 'كِتَابٌ',
        speakText: 'كِتَابٌ',
        audio: 'assets/audio/words/kitaab.mp3',
        options: ['كَاتِبٌ', 'كِتَابٌ', 'مَكْتَبٌ', 'كُتَّابٌ'],
        answer: 'كِتَابٌ',
        hint: 'تبدأ بكِـ (كسرة) ثم تَا (مد ألف) 📚'
      },
      {
        id: 'ar_bld_asfoor',
        type: 'blending',
        prompt: 'ادمج المقاطع الصوتية لنسمع صوت الطائر:',
        syllables: ['عُصْـ', 'ـفُو', 'رٌ'],
        fullWord: 'عُصْفُورٌ',
        speakText: 'عُصْفُورٌ',
        audio: 'assets/audio/words/asfoor.mp3',
        options: ['عَصِيرٌ', 'عُصْفُورٌ', 'صَقُورٌ', 'عُشْبٌ'],
        answer: 'عُصْفُورٌ',
        hint: 'يطير ويغرّد فوق الشجر 🐦'
      },
      {
        id: 'ar_bld_hadeeqa',
        type: 'blending',
        prompt: 'ركّب هذه المقاطع الأربعة لتكوّن مكاناً جميلاً:',
        syllables: ['حَـ', 'دِيـ', 'قَـ', 'ةٌ'],
        fullWord: 'حَدِيقَةٌ',
        speakText: 'حَدِيقَةٌ',
        audio: 'assets/audio/words/hadeeqa.mp3',
        options: ['حَقِيبَةٌ', 'حَدِيقَةٌ', 'دَقِيقَةٌ', 'صَدِيقَةٌ'],
        answer: 'حَدِيقَةٌ',
        hint: 'مليئة بالأشجار والزهور 🌳'
      }
    ],

    odd: [
      {
        id: 'ar_odd_sin',
        type: 'odd',
        prompt: 'صائد الحرف: استخرج الكلمة التي لا تحتوي على حرف (س):',
        targetBadge: 'ابحث بدون: س',
        speakText: 'اختر الكلمة المختلفة التي ليس فيها حرف السين',
        audio: 'assets/audio/odd/ar_odd_sin.mp3',
        options: ['سَمَكٌ', 'شَمْسٌ', 'جَمَلٌ', 'عَسَلٌ'],
        answer: 'جَمَلٌ',
        explain: 'كلمات سَمَكٌ، شَمْسٌ، عَسَلٌ فيها حرف (س)، بينما جَمَلٌ لا تحتوي عليه.'
      },
      {
        id: 'ar_odd_madd_a',
        type: 'odd',
        prompt: 'أيُّ كلمة هي الدخيلة (بدون مدّ بالألف)؟',
        targetBadge: 'بدون مدّ بالألف',
        speakText: 'اختر الكلمة التي ليس فيها مد بالألف',
        audio: 'assets/audio/odd/ar_odd_madd_a.mp3',
        options: ['بَابٌ', 'كِتَابٌ', 'بَيْتٌ', 'نَارٌ'],
        answer: 'بَيْتٌ',
        explain: 'بَابٌ وكِتَابٌ ونَارٌ فيها مدّ بالألف، أما بَيْتٌ ففيها ياء ساكنة.'
      },
      {
        id: 'ar_odd_cat',
        type: 'odd',
        prompt: 'اقرأ الكلمات واستخرج الكلمة المختلفة في المعنى:',
        targetBadge: 'الدخيل في المعنى',
        speakText: 'اقرأ الكلمات واختر الكلمة الدخيلة',
        audio: 'assets/audio/odd/ar_odd_cat.mp3',
        options: ['تُفَّاحٌ', 'مَوْزٌ', 'بُرْتُقَالٌ', 'قَلَمٌ'],
        answer: 'قَلَمٌ',
        explain: 'الثلاث الأولى فواكه لذيذة، أما القَلَمٌ فأداة للكتابة.'
      },
      {
        id: 'ar_odd_ta',
        type: 'odd',
        prompt: 'صائد الحرف: أيُّ كلمة لا تبدأ بحرف (م)؟',
        targetBadge: 'لا تبدأ بحرف: م',
        speakText: 'اختر الكلمة التي لا تبدأ بحرف الميم',
        audio: 'assets/audio/odd/ar_odd_ta.mp3',
        options: ['مَوْزٌ', 'مَدْرَسَةٌ', 'نَجْمٌ', 'مِفْتَاحٌ'],
        answer: 'نَجْمٌ',
        explain: 'نَجْمٌ تبدأ بحرف النون (ن)، وليس الميم (م).'
      }
    ],

    sentences: [
      {
        id: 'ar_snt_garden',
        type: 'sentence',
        prompt: 'اقرأ الجملة ثم أجب عن السؤال:',
        sentence: 'ذَهَبَ سَامِي إِلَى الْحَدِيقَةِ مَعَ أُخْتِهِ.',
        speakText: 'ذَهَبَ سَامِي إِلَى الْحَدِيقَةِ مَعَ أُخْتِهِ.',
        audio: 'assets/audio/sentences/s1.mp3',
        question: 'إِلَى أَيْنَ ذَهَبَ سَامِي؟',
        options: ['إِلَى الْمَدْرَسَةِ', 'إِلَى الْحَدِيقَةِ', 'إِلَى السُّوقِ', 'إِلَى الْبَحْرِ'],
        answer: 'إِلَى الْحَدِيقَةِ',
        hint: 'اقرأ الكلمة الرابعة في الجملة 🌳'
      },
      {
        id: 'ar_snt_book',
        type: 'sentence',
        prompt: 'اقرأ الجملة بسرعة وتركيز:',
        sentence: 'قَرَأَتْ لَيْلَى قِصَّةً جَمِيلَةً قَبْلَ النَّوْمِ.',
        speakText: 'قَرَأَتْ لَيْلَى قِصَّةً جَمِيلَةً قَبْلَ النَّوْمِ.',
        audio: 'assets/audio/sentences/s2.mp3',
        question: 'مَتَى قَرَأَتْ لَيْلَى الْقِصَّةَ؟',
        options: ['فِي الصَّبَاحِ', 'قَبْلَ النَّوْمِ', 'فِي الْمَلْعَبِ', 'بَعْدَ الْغَدَاءِ'],
        answer: 'قَبْلَ النَّوْمِ',
        hint: 'آخر كلمتين في الجملة 🌙'
      },
      {
        id: 'ar_snt_rain',
        type: 'sentence',
        prompt: 'اقرأ الفقرة القصيرة ثم أجب:',
        sentence: 'نَزَلَ الْمَطَرُ، فَفَرِحَتِ الزُّهُورُ وَنَمَتِ الْأَشْجَارُ.',
        speakText: 'نَزَلَ الْمَطَرُ، فَفَرِحَتِ الزُّهُورُ وَنَمَتِ الْأَشْجَارُ.',
        audio: 'assets/audio/sentences/s3.mp3',
        question: 'مَاذَا حَدَثَ لِلزُّهُورِ عِنْدَمَا نَزَلَ الْمَطَرُ؟',
        options: ['نَامَتِ الزُّهُورُ', 'فَرِحَتِ الزُّهُورُ', 'سَافَرَتْ', 'ذَهَبَتْ لِلْبَحْرِ'],
        answer: 'فَرِحَتِ الزُّهُورُ',
        hint: 'انظر إلى الكلمة التي تلي الفاصلة 🌧️🌷'
      },
      {
        id: 'ar_snt_share',
        type: 'sentence',
        prompt: 'اقرأ الجملة مع تظليل الكلمات:',
        sentence: 'سَاعَدَ عُمَرُ صَدِيقَهُ فِي تَرْتِيبِ الْكُتُبِ.',
        speakText: 'سَاعَدَ عُمَرُ صَدِيقَهُ فِي تَرْتِيبِ الْكُتُبِ.',
        audio: 'assets/audio/sentences/s4.mp3',
        question: 'مَاذَا رَتَّبَ عُمَرُ وَصَدِيقُهُ؟',
        options: ['الْأَلْعَابَ', 'الْكُتُبَ', 'الطَّعَامَ', 'الْمَلَابِسَ'],
        answer: 'الْكُتُبَ',
        hint: 'آخر كلمة في الجملة 📚'
      }
    ]
  },

  /* Starter French curriculum proving future bilingual extensibility */
  fr: {
    letters: [
      {
        id: 'fr_let_ba',
        type: 'letter',
        prompt: 'Écoute la syllabe et choisis la bonne carte :',
        letter: 'B',
        letterName: 'BÉ',
        target: 'BO',
        targetLabel: 'B + O',
        speakText: 'bo',
        audio: 'assets/audio/fr/fr_let_ba.mp3',
        variants: [
          { text: 'BA', label: 'a' },
          { text: 'BO', label: 'o' },
          { text: 'BI', label: 'i' },
          { text: 'BU', label: 'u' }
        ],
        options: ['BA', 'BO', 'BI', 'DO'],
        answer: 'BO',
        hint: 'Comme dans le mot : bol'
      }
    ],
    dotless: [
      {
        id: 'fr_dot_pain',
        type: 'dotless',
        prompt: 'Choisis la bonne lettre pour compléter le mot :',
        skeleton: '_ain',
        hint: 'On le mange à la boulangerie 🥖',
        fullWord: 'pain',
        speakText: 'pain',
        audio: 'assets/audio/fr/fr_dot_pain.mp3',
        options: ['pain', 'bain', 'main', 'dain'],
        answer: 'pain',
        explain: 'Attention à ne pas confondre p et b !'
      }
    ],
    scrambled: [
      {
        id: 'fr_scr_chat',
        type: 'scrambled',
        prompt: 'Remets les lettres dans l’ordre :',
        tiles: ['T', 'A', 'CH'],
        answerOrder: ['CH', 'A', 'T'],
        fullWord: 'CHAT',
        speakText: 'chat',
        audio: 'assets/audio/fr/fr_scr_chat.mp3',
        hint: 'Un petit animal qui dit miaou 🐱'
      }
    ],
    sound: [
      {
        id: 'fr_snd_lune',
        type: 'sound',
        prompt: 'Quel mot as-tu entendu ?',
        displayCue: '🎧 ??',
        speakText: 'lune',
        audio: 'assets/audio/fr/fr_snd_lune.mp3',
        options: ['lune', 'dune', 'plume', 'rue'],
        answer: 'lune',
        hint: 'Elle brille la nuit 🌙'
      }
    ],
    blending: [
      {
        id: 'fr_bld_maman',
        type: 'blending',
        prompt: 'Assemble les syllabes pour lire le mot :',
        syllables: ['MA', 'MAN'],
        fullWord: 'MAMAN',
        speakText: 'maman',
        audio: 'assets/audio/fr/fr_bld_maman.mp3',
        options: ['MAMAN', 'PAPA', 'MATIN', 'MAIN'],
        answer: 'MAMAN',
        hint: 'Deux syllabes très douces !'
      }
    ],
    odd: [
      {
        id: 'fr_odd_1',
        type: 'odd',
        prompt: 'Trouve le mot sans la lettre (M) :',
        targetBadge: 'Sans la lettre M',
        speakText: 'Trouve le mot sans la lettre M',
        audio: 'assets/audio/fr/fr_odd_1.mp3',
        options: ['pomme', 'maman', 'soleil', 'main'],
        answer: 'soleil',
        explain: 'Seul « soleil » ne contient pas la lettre m.'
      }
    ],
    sentences: [
      {
        id: 'fr_snt_1',
        type: 'sentence',
        prompt: 'Lis la phrase puis réponds :',
        sentence: 'Lina lit un petit livre dans le jardin.',
        speakText: 'Lina lit un petit livre dans le jardin.',
        audio: 'assets/audio/fr/fr_snt_1.mp3',
        question: 'Où lit Lina ?',
        options: ['dans le jardin', 'dans le bus', 'à la mer', 'à l’école'],
        answer: 'dans le jardin',
        hint: 'Les trois derniers mots !'
      }
    ]
  }
};
