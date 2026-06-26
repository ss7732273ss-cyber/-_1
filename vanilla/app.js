// ==========================================
// CONSTANT GAME DATA
// ==========================================

const TRIBES = {
  forest: {
    id: 'forest',
    name: 'Грозовое Племя (Лес)',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    colorClass: 'text-emerald',
    motto: 'Сила, честь, защита слабых',
    description: 'Благородные и отважные коты лесной чащи. Вы славитесь своей верностью Воинскому закону, невероятной силой духа и готовностью защищать свои границы и соплеменников до последнего вздоха!',
    territoryName: 'Грозовой Лес',
    territoryDesc: 'Густая дубовая чаща, наполненная запахами дичи, скрытыми тропами и величественными деревьями. Здесь тренируются самые сильные и стойкие воители.',
    abilities: ['Храброе сердце', 'Охота в лесной чаше', 'Защитный барьер']
  },
  river: {
    id: 'river',
    name: 'Речное Племя (Река)',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M2 6c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,
    colorClass: 'text-cyan',
    motto: 'Мудрость, спокойствие, гармония',
    description: 'Умные, ловкие и миролюбивые коты. Вы обожаете воду, прекрасно плаваете и ловите рыбу. Ваше спокойствие невозможно поколебать, а ваша мудрость служит маяком для других племён.',
    territoryName: 'Речная Долина',
    territoryDesc: 'Журчащие ручьи, широкая река с серебристой рыбой и мягкие песчаные отмели. Здесь царят умиротворение и прохлада даже в самый жаркий сезон.',
    abilities: ['Водный баланс', 'Рыболовное мастерство', 'Глубокая интуиция']
  },
  wind: {
    id: 'wind',
    name: 'Племя Ветра (Поля)',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 12.3A3.5 3.5 0 1 0 18 9H2"/><path d="M10.8 4.6A1.5 1.5 0 1 0 11 3H2"/></svg>`,
    colorClass: 'text-amber',
    motto: 'Свобода, скорость, выносливость',
    description: 'Самые быстрые и выносливые коты пустошей. Вы живёте под открытым небом, засыпая со звёздами. Свободный ветер — ваш верный спутник, а скорость бега позволяет скрыться от любой угрозы.',
    territoryName: 'Ветреная Пустошь',
    territoryDesc: 'Огромные открытые луга, где трава колышется волнами, а над головой сияет бескрайнее небо. Здесь чувствуется настоящий дух свободы и скорости.',
    abilities: ['Скорость ветра', 'Сверхчувствительный слух', 'Ловкий маневр']
  },
  shadow: {
    id: 'shadow',
    name: 'Племя Теней (Тени)',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    colorClass: 'text-purple',
    motto: 'Стратегия, скрытность, проницательность',
    description: 'Загадочные, хитрые и проницательные коты ночи. Вы умеете сливаться с тенями, бесшумно выслеживать и выстраивать идеальные планы. Ваша сила — в умении видеть то, что скрыто от чужих глаз.',
    territoryName: 'Тенистые Топи',
    territoryDesc: 'Таинственные тенистые болота и густые заросли папоротника. Здесь туман хранит древние секреты, а ночные звуки помогают скрытным тренировкам.',
    abilities: ['Слияние с тенью', 'Острый ночной взор', 'Тайный план']
  }
};

const QUESTIONS = [
  {
    text: 'Твой патруль встретил чужого одинокого кота на границе. Что ты сделаешь?',
    options: [
      { text: 'Встану в защитную позу и грозно велю уходить! Это наша земля.', scores: { forest: 2, wind: 1 } },
      { text: 'Вежливо спрошу, нужна ли помощь, и мирно провожу к выходу.', scores: { river: 2, forest: 1 } },
      { text: 'Быстро взбегу на холм, чтобы оценить обстановку и позвать подмогу.', scores: { wind: 2, shadow: 1 } },
      { text: 'Бесшумно укроюсь в зарослях папоротника и понаблюдаю за его целями.', scores: { shadow: 2, river: 1 } }
    ]
  },
  {
    text: 'Какое время суток тебе больше всего по душе для лесной прогулки?',
    options: [
      { text: 'Солнечный тёплый полдень — всё отлично видно, тепло и безопасно.', scores: { forest: 2, river: 1 } },
      { text: 'Прохладный тихий закат у журчащей реки под пение сверчков.', scores: { river: 2, shadow: 1 } },
      { text: 'Свежее туманное утро, когда роса блестит на траве и дует вольный ветер.', scores: { wind: 2, forest: 1 } },
      { text: 'Таинственная звёздная ночь, когда весь лес спит и наступает время секретов.', scores: { shadow: 2, wind: 1 } }
    ]
  },
  {
    text: 'В чём заключается твоя главная внутренняя сила?',
    options: [
      { text: 'Верность друзьям и готовность защищать племя до конца!', scores: { forest: 2, river: 1 } },
      { text: 'Умение оставаться спокойным и рассудительным в любой беде.', scores: { river: 2, shadow: 1 } },
      { text: 'Стремительная скорость реакции и непреодолимая любовь к свободе.', scores: { wind: 2, forest: 1 } },
      { text: 'Хитрый стратегический ум и умение замечать самые мелкие детали.', scores: { shadow: 2, wind: 1 } }
    ]
  },
  {
    text: 'Твой друг застрял в глубокой яме, а поблизости бродит грозный барсук. Твой план?',
    options: [
      { text: 'Смело прыгну вперёд, чтобы отвлечь барсука силой и когтями!', scores: { forest: 2 } },
      { text: 'Найду прочную лозу или ветку и помогу другу вскарабкаться без шума.', scores: { river: 2 } },
      { text: 'Стрелой побегу в лагерь, чтобы привести опытных воителей.', scores: { wind: 2 } },
      { text: 'Устрою хитрый шорох в стороне, чтобы увести барсука по ложному следу.', scores: { shadow: 2 } }
    ]
  },
  {
    text: 'Что, по-твоему, самое важное в хорошем предводителе племени?',
    options: [
      { text: 'Честь, отвага и благородное, любящее сердце.', scores: { forest: 2, wind: 1 } },
      { text: 'Глубокая мудрость, справедливость и забота о мире.', scores: { river: 2, forest: 1 } },
      { text: 'Вера в свободу каждого воина и быстрота решений.', scores: { wind: 2, shadow: 1 } },
      { text: 'Осторожность, стратегический план и защита тайн племени.', scores: { shadow: 2, river: 1 } }
    ]
  }
];

const ZONE_QUESTS = {
  forest: [
    {
      title: 'Затерянный малыш',
      desc: 'Во время обхода лесной границы вы услышали жалобный писк. В кустах ежевики запутался крошечный котёнок из соседнего племени. Он замёрз и плачет.',
      choices: [
        {
          text: 'Аккуратно вытащить его, согреть своим мехом и отнести к границе его племени.',
          outcome: 'Вы проявили истинное благородство! Котёнок спасён, а патруль его племени горячо поблагодарил вас за доброту.'
        },
        {
          text: 'Отнести его в свой лагерь, чтобы целительница осмотрела малыша и напоила тёплым молоком.',
          outcome: 'Ваше племя гордится вашим добрым сердцем! Котёнок накормлен и сладко спит в детской под защитой воителей.'
        }
      ]
    },
    {
      title: 'Нападение лисы',
      desc: 'Над поляной детской кружит молодой глупый лисёнок, вынюхивая добычу. Он ещё небольшой, но может напугать котят.',
      choices: [
        {
          text: 'Грозно взъерошить шерсть, зашипеть во весь голос и бесстрашно броситься вперёд!',
          outcome: 'Ух ты, какой боевой клич! Лисёнок испугался вашей храбрости, поджал хвост и мигом убежал прочь из леса.'
        },
        {
          text: 'Запутать его следы, швыряя шишки из укрытия, чтобы он запутался в колючих кустах.',
          outcome: 'Умный тактический ход! Лисёнок застрял в терновнике, заскулил и попятился назад, поняв, что лесу грозит отпор.'
        }
      ]
    },
    {
      title: 'Обвал на тропе',
      desc: 'Ночная буря повалила огромный старый дуб, заблокировав проход к Поляне целебных трав. Вашей целительнице срочно нужен доступ туда.',
      choices: [
        {
          text: 'Собрать патруль и дружно, плечом к плечу, расчистить завал лапами.',
          outcome: 'Сплочённая работа творит чудеса! Общими усилиями вы освободили тропу, укрепив дружбу между воителями.'
        },
        {
          text: 'Найти тайную тропинку через крутые скалы и показать её целительнице.',
          outcome: 'Прекрасная наблюдательность! Теперь у племени есть безопасный секретный маршрут на случай опасностей.'
        }
      ]
    }
  ],
  river: [
    {
      title: 'Сверкающая чешуя',
      desc: 'В прозрачной заводи плывёт огромная серебряная форель. Если поймать её, всё племя будет пировать! Но вода очень быстрая и холодная.',
      choices: [
        {
          text: 'Притаиться на камне, дождаться идеального момента и молниеносно выловить её лапой.',
          outcome: 'Какое потрясающее терпение! Вы поймали самую большую рыбу сезона. В лагере все восхищаются вашим мастерством.'
        },
        {
          text: 'Прыгнуть прямо в поток воды, используя силу лап, чтобы зажать рыбу у песчаного берега.',
          outcome: 'Вы мокрый с головы до ног, но невероятно счастливый! Сильное течение не помешало вам добыть роскошную добычу.'
        }
      ]
    },
    {
      title: 'Полёвка на островке',
      desc: 'Маленькая пугливая полёвка оказалась заперта на крошечном островке посреди разлившейся реки. Вода прибывает каждую минуту!',
      choices: [
        {
          text: 'Сплавать за сухой корягой и подтолкнуть её к островку, чтобы мышка залезла на неё.',
          outcome: 'Умное и бережное спасение! Полёвка успешно доплыла до берега и благодарно пискнула перед тем, как скрыться в норке.'
        },
        {
          text: 'Быстро доплыть до островка, бережно взять её за шкирку и переправить на сушу.',
          outcome: 'Вы проявили настоящую отвагу речного спасателя. Жизнь даже самого маленького лесного жителя ценна для нас.'
        }
      ]
    },
    {
      title: 'Секрет камышей',
      desc: 'Исследуя камышовые заросли, вы обнаружили странное сверкающее ожерелье Двуногих, которое запуталось в водорослях у берега.',
      choices: [
        {
          text: 'Осторожно вытащить его и закопать глубоко в землю, чтобы никто не поранился о странный предмет.',
          outcome: 'Мудрое решение. Вещи Двуногих таят опасности, и вы уберегли любопытных котят от беды.'
        },
        {
          text: 'Позвать друзей и украсить этой блестящей штукой вход в палатку старейшин.',
          outcome: 'Старейшины в полном восторге! Их палатка теперь сияет на солнце, а они с радостью рассказывают вам новые сказки.'
        }
      ]
    }
  ],
  wind: [
    {
      title: 'Погоня на ветру',
      desc: 'Посреди открытой ветреной пустоши вы заметили шустрого дикого кролика. Он бежит со скоростью ветра! Сможете ли вы его перегнать?',
      choices: [
        {
          text: 'Довериться силе своих лап, прижать уши к голове и помчаться во весь опор!',
          outcome: 'Невероятная скорость! Вы летели над землёй словно птица и совершили самый красивый прыжок, поймав добычу!'
        },
        {
          text: 'Притаиться в сухой ковыльной траве и устроить неожиданную засаду.',
          outcome: 'Какая отличная маскировка! Кролик даже не понял, откуда появился ловкий воитель. Племя будет сыто!'
        }
      ]
    },
    {
      title: 'Тень в облаках',
      desc: 'Огромный ястреб парит высоко в небе, высматривая добычу на голой пустоши, где совсем нет деревьев, чтобы спрятаться.',
      choices: [
        {
          text: 'Подать сигнал патрулю лечь на землю и слиться с золотистой сухой травой.',
          outcome: 'Отличная маскировка! Хищник покружил над полем, ничего не заметил и улетел голодным обратно в горы.'
        },
        {
          text: 'Быстро увести всех в тайные подземные туннели барсуков.',
          outcome: 'Туннели Ветра спасли вас! Вы отлично знаете подземные ходы своей территории и уберегли патруль от опасности.'
        }
      ]
    },
    {
      title: 'Заблудший ягнёнок',
      desc: 'На священную территорию пустоши забрёл кудрявый глупый ягнёнок с фермы Двуногих. Он жалобно блеет и топчет целебные травы.',
      choices: [
        {
          text: 'Дружно зашипеть и побежать вокруг него кругами, направляя обратно к забору.',
          outcome: 'Успех! Перепуганный ягнёнок весело поскакал обратно к своему стаду. Вы спасли редкие лечебные травы пустоши.'
        },
        {
          text: 'Спокойно подождать, пока пастушья собака Двуногих сама заберёт его.',
          outcome: 'Мудрое терпение. Вы не стали тратить силы зря и безопасно понаблюдали за процессом из укрытия.'
        }
      ]
    }
  ],
  shadow: [
    {
      title: 'Ночной шёпот',
      desc: 'Во время ночного дежурства на болотах вы услышали подозрительный шорох за старой гнилой сосной. Кто-то крадётся к нашему лагерю!',
      choices: [
        {
          text: 'Бесшумно слиться с ночной тенью и незаметно обойти незнакомца с тыла.',
          outcome: 'Гениальный маневр! Это оказался всего лишь любопытный ёжик, искавший жуков, но вы показали мастерство маскировки!'
        },
        {
          text: 'Резко выпрыгнуть из темноты с грозным шипением, чтобы напугать чужака!',
          outcome: 'Ух, вы напугали бедного лесного хорька так, что он подпрыгнул на метр и скрылся в тумане со всех ног!'
        }
      ]
    },
    {
      title: 'Светлячки на болоте',
      desc: 'Маленький оруженосец боится темноты и не хочет идти на свою первую ночную тренировку. Вам нужно подбодрить его.',
      choices: [
        {
          text: 'Собрать рой светящихся болотных светлячков в пустую тыкву и сделать красивый фонарик.',
          outcome: 'Какая красота! Оруженосец заворожён волшебным светом светлячков и больше совсем не боится ночных тайн.'
        },
        {
          text: 'Рассказать ему вдохновляющую историю о великих звёздных предках, охраняющих нас.',
          outcome: 'Ваша история зажгла огонь смелости в его глазах! Оруженосец гордо поднял голову и смело пошёл в темноту.'
        }
      ]
    },
    {
      title: 'Блестящая ловушка',
      desc: 'Вы нашли странную железную банку Двуногих на краю болот. Из неё вкусно пахнет рыбой, но её острые края могут сильно поранить лапы.',
      choices: [
        {
          text: 'Осторожно засыпать банку болотной тиной и листьями, сделав её безопасной для лесных обитателей.',
          outcome: 'Отличная лесная забота! Вы спасли диких зверей от порезов и очистили сумрачную территорию.'
        },
        {
          text: 'Аккуратно перевернуть банку палкой, чтобы вылить остатки еды на землю для лесных птиц.',
          outcome: 'Птицы весело щебечут, лакомясь угощением, а вы уберегли лапы соплеменников от острых жестяных краёв.'
        }
      ]
    }
  ]
};

// ==========================================
// STATE VARIABLES & STORAGE WRAPPER
// ==========================================

const safeStorage = {
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
      return null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }
  }
};

let player = {
  name: "",
  tribe: "",
  xp: 0,
  level: 1,
  answers: []
};

let soundEnabled = true;
let currentQuestionIdx = 0;
let selectedZone = "forest";
let activeQuest = null;

// ==========================================
// DOM ELEMENTS
// ==========================================

const screens = {
  start: document.getElementById('start_screen'),
  test: document.getElementById('test_screen'),
  reveal: document.getElementById('reveal_screen'),
  map: document.getElementById('map_screen'),
  quest: document.getElementById('quest_screen'),
  outcome: document.getElementById('outcome_screen')
};

// Start screen elements
const playerNameInput = document.getElementById('player_name_input');
const startJourneyBtn = document.getElementById('start_journey_btn');
const savePanel = document.getElementById('save_panel');
const registrationPanel = document.getElementById('registration_panel');
const savePlayerName = document.getElementById('save_player_name');
const savePlayerDetails = document.getElementById('save_player_details');
const saveBadgeIcon = document.getElementById('save_badge_icon');
const continueBtn = document.getElementById('continue_btn');
const resetBtn = document.getElementById('reset_btn');

// Sound toggle
const soundToggleBtn = document.getElementById('sound_toggle_btn');

// Test elements
const testProgressText = document.getElementById('test_progress_text');
const testProgressFill = document.getElementById('test_progress_fill');
const questionText = document.getElementById('question_text');
const testOptionsContainer = document.getElementById('test_options_container');

// Reveal elements
const revealTribeCard = document.getElementById('reveal_tribe_card');
const revealTribeIconHolder = document.getElementById('reveal_tribe_icon_holder');
const revealTribeName = document.getElementById('reveal_tribe_name');
const revealTribeMotto = document.getElementById('reveal_tribe_motto');
const revealTribeDesc = document.getElementById('reveal_tribe_desc');
const revealTribeAbilities = document.getElementById('reveal_tribe_abilities');
const enterCampBtn = document.getElementById('enter_camp_btn');
const revealFooterNote = document.getElementById('reveal_footer_note');

// Map elements
const playerAvatarLetters = document.getElementById('player_avatar_letters');
const widgetPlayerName = document.getElementById('widget_player_name');
const widgetPlayerTribe = document.getElementById('widget_player_tribe');
const widgetPlayerLevelText = document.getElementById('widget_player_level_text');
const widgetLevelNum = document.getElementById('widget_level_num');
const widgetXpText = document.getElementById('widget_xp_text');
const widgetXpFill = document.getElementById('widget_xp_fill');
const startQuestBtn = document.getElementById('start_quest_btn');

// Map zone detail panel
const infoZoneTitle = document.getElementById('info_zone_title');
const infoZoneRelation = document.getElementById('info_zone_relation');
const infoZoneDesc = document.getElementById('info_zone_desc');

// Quest elements
const activeQuestZoneTag = document.getElementById('active_quest_zone_tag');
const activeQuestTitle = document.getElementById('active_quest_title');
const activeQuestDesc = document.getElementById('active_quest_desc');
const activeQuestChoicesContainer = document.getElementById('active_quest_choices_container');

// Outcome elements
const outcomeResultText = document.getElementById('outcome_result_text');
const levelUpCongrats = document.getElementById('level_up_congrats');
const levelUpDesc = document.getElementById('level_up_desc');
const finishQuestBtn = document.getElementById('finish_quest_btn');

// ==========================================
// AUDIO SYNTHESIS
// ==========================================

function playSound(type) {
  if (!soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'chime') {
      const notes = [440, 554, 659, 880]; // A Major
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);
        gain.gain.setValueAtTime(0.1, ctx.currentTime + index * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.08 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.08);
        osc.stop(ctx.currentTime + index * 0.08 + 0.4);
      });
    } else if (type === 'success') {
      const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.1);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + index * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.1 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.1);
        osc.stop(ctx.currentTime + index * 0.1 + 0.3);
      });
    } else if (type === 'levelUp') {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // Triumphant chime
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.12);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + index * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.12 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.12);
        osc.stop(ctx.currentTime + index * 0.12 + 0.5);
      });
    }
  } catch (e) {
    console.warn('Audio synthesis failed to play:', e);
  }
}

// ==========================================
// GAME STATE PERSISTENCE
// ==========================================

function saveGame() {
  safeStorage.setItem('warrior_cats_forest_player', JSON.stringify(player));
}

function loadGame() {
  const savedData = safeStorage.getItem('warrior_cats_forest_player');
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      if (parsed.name && parsed.tribe) {
        player = parsed;
        return true;
      }
    } catch (err) {
      console.error('Failed to load saved state:', err);
    }
  }
  return false;
}

// ==========================================
// NAVIGATION ENGINE
// ==========================================

function showScreen(screenId) {
  Object.keys(screens).forEach(key => {
    if (key === screenId) {
      screens[key].classList.add('active');
    } else {
      screens[key].classList.remove('active');
    }
  });
}

// ==========================================
// INTRO SCREEN CONTROLLERS
// ==========================================

function initApp() {
  const hasSave = loadGame();
  
  if (hasSave) {
    registrationPanel.classList.add('hidden');
    savePanel.classList.remove('hidden');
    
    // Fill save info
    savePlayerName.textContent = player.name;
    const tribeInfo = TRIBES[player.tribe] || TRIBES.forest;
    savePlayerDetails.textContent = `${tribeInfo.name.split(' (')[0]} • ${player.level} Уровень`;
    saveBadgeIcon.innerHTML = tribeInfo.icon;
    saveBadgeIcon.className = `save-badge ${tribeInfo.colorClass}`;
    selectedZone = player.tribe;
  } else {
    registrationPanel.classList.remove('hidden');
    savePanel.classList.add('hidden');
  }

  // Monitor character name input
  playerNameInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    startJourneyBtn.disabled = val.length === 0;
  });

  // Start registration journey
  startJourneyBtn.addEventListener('click', () => {
    playSound('click');
    player.name = playerNameInput.value.trim();
    player.xp = 0;
    player.level = 1;
    player.answers = [];
    currentQuestionIdx = 0;
    
    showScreen('test');
    renderQuestion();
  });

  // Continue save journey
  continueBtn.addEventListener('click', () => {
    playSound('chime');
    updateMapWidgets();
    showScreen('map');
  });

  // Reset progress journey
  resetBtn.addEventListener('click', () => {
    playSound('click');
    if (confirm('Ты уверен, что хочешь стереть всю историю и начать заново?')) {
      safeStorage.removeItem('warrior_cats_forest_player');
      player = { name: "", tribe: "", xp: 0, level: 1, answers: [] };
      playerNameInput.value = "";
      startJourneyBtn.disabled = true;
      registrationPanel.classList.remove('hidden');
      savePanel.classList.add('hidden');
    }
  });

  // Sound toggle button click
  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      soundToggleBtn.classList.remove('opacity-60');
      soundToggleBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sound-icon-on"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
      `;
      playSound('click');
    } else {
      soundToggleBtn.classList.add('opacity-60');
      soundToggleBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sound-icon-off"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
      `;
    }
  });
}

// ==========================================
// TEST ENGINE
// ==========================================

function renderQuestion() {
  const q = QUESTIONS[currentQuestionIdx];
  testProgressText.textContent = `${currentQuestionIdx + 1} из ${QUESTIONS.length}`;
  testProgressFill.style.width = `${((currentQuestionIdx + 1) / QUESTIONS.length) * 100}%`;
  questionText.textContent = q.text;

  // Render options list
  testOptionsContainer.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `
      <span class="option-badge">${String.fromCharCode(65 + idx)}</span>
      <span>${opt.text}</span>
    `;
    btn.addEventListener('click', () => handleOptionChosen(idx));
    testOptionsContainer.appendChild(btn);
  });
}

function handleOptionChosen(idx) {
  playSound('click');
  player.answers.push(idx);

  if (currentQuestionIdx + 1 < QUESTIONS.length) {
    currentQuestionIdx++;
    renderQuestion();
  } else {
    // End of test - determine tribe
    determineTribe();
  }
}

function determineTribe() {
  const scores = { forest: 0, river: 0, wind: 0, shadow: 0 };
  
  QUESTIONS.forEach((q, qIdx) => {
    const optionSelected = player.answers[qIdx];
    const optionScores = q.options[optionSelected].scores;
    Object.keys(optionScores).forEach(tribeKey => {
      scores[tribeKey] = (scores[tribeKey] || 0) + optionScores[tribeKey];
    });
  });

  let bestTribe = 'forest';
  let maxScore = -1;
  Object.keys(scores).forEach(tribeKey => {
    if (scores[tribeKey] > maxScore) {
      maxScore = scores[tribeKey];
      bestTribe = tribeKey;
    }
  });

  player.tribe = bestTribe;
  player.xp = 0;
  player.level = 1;
  selectedZone = bestTribe;
  saveGame();

  // Load reveal details
  renderRevealTribe();
}

// ==========================================
// REVEAL CONTROLLER
// ==========================================

function renderRevealTribe() {
  const tribe = TRIBES[player.tribe];
  
  // Set card visual theme gradient
  revealTribeCard.className = `card reveal-card card-${player.tribe}`;
  revealTribeIconHolder.innerHTML = tribe.icon;
  revealTribeIconHolder.className = `reveal-icon-container ${tribe.colorClass}`;
  
  revealTribeName.textContent = tribe.name;
  revealTribeMotto.textContent = `« ${tribe.motto} »`;
  revealTribeDesc.textContent = tribe.description;
  revealFooterNote.textContent = `${player.name}, предки благословили твою судьбу!`;

  // Abilities
  revealTribeAbilities.innerHTML = '';
  tribe.abilities.forEach(ability => {
    const span = document.createElement('span');
    span.textContent = `🌟 ${ability}`;
    revealTribeAbilities.appendChild(span);
  });

  playSound('chime');
  showScreen('reveal');

  // Map transition
  enterCampBtn.onclick = () => {
    playSound('click');
    updateMapWidgets();
    showScreen('map');
  };
}

// ==========================================
// MAP & WORLD CONTROLLER
// ==========================================

function updateMapWidgets() {
  const tribeInfo = TRIBES[player.tribe];
  
  playerAvatarLetters.textContent = player.name.slice(0, 2).toUpperCase();
  widgetPlayerName.textContent = player.name;
  
  widgetPlayerTribe.textContent = tribeInfo.name.split(' (')[0];
  widgetPlayerTribe.className = `widget-tribe-badge ${tribeInfo.colorClass}`;
  
  widgetPlayerLevelText.textContent = `Уровень ${player.level}`;
  widgetLevelNum.textContent = `${player.level} Ур.`;
  widgetXpText.textContent = `${player.xp} / 3 XP до уровня`;
  
  // Progress bar fill
  widgetXpFill.style.width = `${(player.xp / 3) * 100}%`;

  // Update territory camp badges
  Object.keys(TRIBES).forEach(key => {
    const tag = document.getElementById(`camp_tag_${key}`);
    if (key === player.tribe) {
      tag.classList.remove('hidden');
    } else {
      tag.classList.add('hidden');
    }
  });

  // Handle active territory click & styling
  renderSelectedZoneInfo();
}

function renderSelectedZoneInfo() {
  const zoneInfo = TRIBES[selectedZone];
  const isHome = selectedZone === player.tribe;

  // Grid border highlight active selection
  Object.keys(TRIBES).forEach(key => {
    const zoneBtn = document.getElementById(`zone_btn_${key}`);
    if (key === selectedZone) {
      zoneBtn.classList.add('active');
    } else {
      zoneBtn.classList.remove('active');
    }
  });

  infoZoneTitle.textContent = zoneInfo.territoryName;
  infoZoneRelation.textContent = isHome ? '(Твой родной дом)' : '(Чужая территория)';
  infoZoneDesc.textContent = zoneInfo.territoryDesc;
}

// Set up Map click listeners
Object.keys(TRIBES).forEach(key => {
  const btn = document.getElementById(`zone_btn_${key}`);
  btn.addEventListener('click', () => {
    playSound('click');
    selectedZone = key;
    renderSelectedZoneInfo();
  });
});

// Start Quest dispatch
startQuestBtn.addEventListener('click', () => {
  playSound('click');
  const quests = ZONE_QUESTS[selectedZone];
  activeQuest = quests[Math.floor(Math.random() * quests.length)];
  renderQuestView();
});

// ==========================================
// QUEST CONTROLLER
// ==========================================

function renderQuestView() {
  const zoneInfo = TRIBES[selectedZone];
  activeQuestZoneTag.textContent = `ПАТРУЛИРОВАНИЕ: ${zoneInfo.territoryName.toUpperCase()}`;
  activeQuestTitle.textContent = activeQuest.title;
  activeQuestDesc.textContent = activeQuest.desc;

  // Options
  activeQuestChoicesContainer.innerHTML = '';
  activeQuest.choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `
      <span>${choice.text}</span>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
    `;
    btn.addEventListener('click', () => handleQuestChoice(choice, idx));
    activeQuestChoicesContainer.appendChild(btn);
  });

  showScreen('quest');
}

function handleQuestChoice(choice, idx) {
  outcomeResultText.textContent = choice.outcome;
  
  // XP mechanics
  let newXp = player.xp + 1;
  let newLevel = player.level;
  let didLevelUp = false;

  if (newXp >= 3) {
    newXp = 0;
    newLevel += 1;
    didLevelUp = true;
  }

  player.xp = newXp;
  player.level = newLevel;
  saveGame();

  if (didLevelUp) {
    levelUpCongrats.classList.remove('hidden');
    levelUpDesc.textContent = `Твоя мудрость и сила выросли! Теперь ты воитель ${player.level} уровня!`;
    playSound('levelUp');
  } else {
    levelUpCongrats.classList.add('hidden');
    playSound('success');
  }

  showScreen('outcome');
}

finishQuestBtn.addEventListener('click', () => {
  playSound('click');
  activeQuest = null;
  updateMapWidgets();
  showScreen('map');
});

// ==========================================
// START THE GAME ENGINE
// ==========================================
document.addEventListener('DOMContentLoaded', initApp);
