/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Waves, 
  Wind, 
  Moon, 
  Sparkles, 
  User, 
  Award, 
  ChevronRight, 
  Compass, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  MapPin, 
  BookOpen, 
  CheckCircle2,
  Heart
} from 'lucide-react';

// ==========================================
// TYPES & DATA STRUCTURES
// ==========================================

interface Player {
  name: string;
  tribe: string;
  xp: number;
  level: number;
  answers: number[];
}

interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    scores: { [key: string]: number }; // e.g., { 'forest': 1, 'river': 0 }
  }[];
}

interface TribeInfo {
  id: string;
  name: string;
  icon: any; // Lucide component
  color: string; // Tailwind text/bg colors
  gradient: string; // Tailwind gradient classes
  glowColor: string; // shadow color
  description: string;
  motto: string;
  territoryName: string;
  territoryDesc: string;
  abilities: string[];
}

interface Quest {
  id: number;
  title: string;
  desc: string;
  choices: {
    text: string;
    outcome: string;
    bonusXP: number;
  }[];
}

// ==========================================
// CONSTANT GAME DATA
// ==========================================

const TRIBES: { [key: string]: TribeInfo } = {
  forest: {
    id: 'forest',
    name: 'Грозовое Племя (Лес)',
    icon: Shield,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/40',
    gradient: 'from-emerald-900/60 to-teal-950/60 border-emerald-500/30',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    motto: 'Сила, честь, защита слабых',
    description: 'Благородные и отважные коты лесной чащи. Вы славитесь своей верностью Воинскому закону, невероятной силой духа и готовностью защищать свои границы и соплеменников до последнего вздоха!',
    territoryName: 'Грозовой Лес',
    territoryDesc: 'Густая дубовая чаща, наполненная запахами дичи, скрытыми тропами и величественными деревьями. Здесь тренируются самые сильные и стойкие воители.',
    abilities: ['Храброе сердце', 'Охота в лесной чаще', 'Защитный барьер']
  },
  river: {
    id: 'river',
    name: 'Речное Племя (Река)',
    icon: Waves,
    color: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/40',
    gradient: 'from-cyan-900/60 to-blue-950/60 border-cyan-500/30',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    motto: 'Мудрость, спокойствие, гармония',
    description: 'Умные, ловкие и миролюбивые коты. Вы обожаете воду, прекрасно плаваете и ловите рыбу. Ваше спокойствие невозможно поколебать, а ваша мудрость служит маяком для других племён.',
    territoryName: 'Речная Долина',
    territoryDesc: 'Журчащие ручьи, широкая река с серебристой рыбой и мягкие песчаные отмели. Здесь царят умиротворение и прохлада даже в самый жаркий сезон.',
    abilities: ['Водный баланс', 'Рыболовное мастерство', 'Глубокая интуиция']
  },
  wind: {
    id: 'wind',
    name: 'Племя Ветра (Поля)',
    icon: Wind,
    color: 'text-amber-400 border-amber-500/30 bg-amber-950/40',
    gradient: 'from-amber-900/60 to-orange-950/60 border-amber-500/30',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    motto: 'Свобода, скорость, выносливость',
    description: 'Самые быстрые и выносливые коты пустошей. Вы живёте под открытым небом, засыпая со звёздами. Свободный ветер — ваш верный спутник, а скорость бега позволяет скрыться от любой угрозы.',
    territoryName: 'Ветреная Пустошь',
    territoryDesc: 'Огромные открытые луга, где трава колышется волнами, а над головой сияет бескрайнее небо. Здесь чувствуется настоящий дух свободы и скорости.',
    abilities: ['Скорость ветра', 'Сверхчувствительный слух', 'Ловкий маневр']
  },
  shadow: {
    id: 'shadow',
    name: 'Племя Теней (Тени)',
    icon: Moon,
    color: 'text-purple-400 border-purple-500/30 bg-purple-950/40',
    gradient: 'from-purple-900/60 to-fuchsia-950/60 border-purple-500/30',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    motto: 'Стратегия, скрытность, проницательность',
    description: 'Загадочные, хитрые и проницательные коты ночи. Вы умеете сливаться с тенями, бесшумно выслеживать и выстраивать идеальные планы. Ваша сила — в умении видеть то, что скрыто от чужих глаз.',
    territoryName: 'Тенистые Топи',
    territoryDesc: 'Таинственные тенистые болота и густые заросли папоротника. Здесь туман хранит древние секреты, а ночные звуки помогают скрытным тренировкам.',
    abilities: ['Слияние с тенью', 'Острый ночной взор', 'Тайный план']
  }
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Твой патруль встретил чужого одинокого кота на границе. Что ты сделаешь?',
    options: [
      { text: 'Встану в защитную позу и грозно велю уходить! Это наша земля.', scores: { forest: 2, wind: 1 } },
      { text: 'Вежливо спрошу, нужна ли помощь, и мирно провожу к выходу.', scores: { river: 2, forest: 1 } },
      { text: 'Быстро взбегу на холм, чтобы оценить обстановку и позвать подмогу.', scores: { wind: 2, shadow: 1 } },
      { text: 'Бесшумно укроюсь в зарослях папоротника и понаблюдаю за его целями.', scores: { shadow: 2, river: 1 } }
    ]
  },
  {
    id: 2,
    text: 'Какое время суток тебе больше всего по душе для лесной прогулки?',
    options: [
      { text: 'Солнечный тёплый полдень — всё отлично видно, тепло и безопасно.', scores: { forest: 2, river: 1 } },
      { text: 'Прохладный тихий закат у журчащей реки под пение сверчков.', scores: { river: 2, shadow: 1 } },
      { text: 'Свежее туманное утро, когда роса блестит на траве и дует вольный ветер.', scores: { wind: 2, forest: 1 } },
      { text: 'Таинственная звёздная ночь, когда весь лес спит и наступает время секретов.', scores: { shadow: 2, wind: 1 } }
    ]
  },
  {
    id: 3,
    text: 'В чём заключается твоя главная внутренняя сила?',
    options: [
      { text: 'Верность друзьям и готовность защищать племя до конца!', scores: { forest: 2, river: 1 } },
      { text: 'Умение оставаться спокойным и рассудительным в любой беде.', scores: { river: 2, shadow: 1 } },
      { text: 'Стремительная скорость реакции и непреодолимая любовь к свободе.', scores: { wind: 2, forest: 1 } },
      { text: 'Хитрый стратегический ум и умение замечать самые мелкие детали.', scores: { shadow: 2, wind: 1 } }
    ]
  },
  {
    id: 4,
    text: 'Твой друг застрял в глубокой яме, а поблизости бродит грозный барсук. Твой план?',
    options: [
      { text: 'Смело прыгну вперёд, чтобы отвлечь барсука силой и когтями!', scores: { forest: 2 } },
      { text: 'Найду прочную лозу или ветку и помогу другу вскарабкаться без шума.', scores: { river: 2 } },
      { text: 'Стрелой побегу в лагерь, чтобы привести опытных воителей.', scores: { wind: 2 } },
      { text: 'Устрою хитрый шорох в стороне, чтобы увести барсука по ложному следу.', scores: { shadow: 2 } }
    ]
  },
  {
    id: 5,
    text: 'Что, по-твоему, самое важное в хорошем предводителе племени?',
    options: [
      { text: 'Честь, отвага и благородное, любящее сердце.', scores: { forest: 2, wind: 1 } },
      { text: 'Глубокая мудрость, справедливость и забота о мире.', scores: { river: 2, forest: 1 } },
      { text: 'Вера в свободу каждого воина и быстрота решений.', scores: { wind: 2, shadow: 1 } },
      { text: 'Осторожность, стратегический план и защита тайн племени.', scores: { shadow: 2, river: 1 } }
    ]
  }
];

const ZONE_QUESTS: { [key: string]: Quest[] } = {
  forest: [
    {
      id: 101,
      title: 'Затерянный малыш',
      desc: 'Во время обхода лесной границы вы услышали жалобный писк. В кустах ежевики запутался крошечный котёнок из соседнего племени. Он замёрз и плачет.',
      choices: [
        {
          text: 'Аккуратно вытащить его, согреть своим мехом и отнести к границе его племени.',
          outcome: 'Вы проявили истинное благородство! Котёнок спасён, а патруль его племени горячо поблагодарил вас за доброту.',
          bonusXP: 1
        },
        {
          text: 'Отнести его в свой лагерь, чтобы целительница осмотрела малыша и напоила тёплым молоком.',
          outcome: 'Ваше племя гордится вашим добрым сердцем! Котёнок накормлен и сладко спит в детской под защитой воителей.',
          bonusXP: 1
        }
      ]
    },
    {
      id: 102,
      title: 'Незваный гость в лагере',
      desc: 'Над поляной детской кружит молодой глупый лисёнок, вынюхивая добычу. Он ещё небольшой, но может напугать котят.',
      choices: [
        {
          text: 'Грозно взъерошить шерсть, зашипеть во весь голос и бесстрашно броситься вперёд!',
          outcome: 'Ух ты, какой боевой клич! Лисёнок испугался вашей храбрости, поджал хвост и мигом убежал прочь из леса.',
          bonusXP: 1
        },
        {
          text: 'Запутать его следы, швыряя шишки из укрытия, чтобы он запутался в колючих кустах.',
          outcome: 'Умный тактический ход! Лисёнок застрял в терновнике, заскулил и попятился назад, поняв, что лесу грозит отпор.',
          bonusXP: 1
        }
      ]
    },
    {
      id: 103,
      title: 'Обвал на тропе',
      desc: 'Ночная буря повалила огромный старый дуб, заблокировав проход к Поляне целебных трав. Вашей целительнице срочно нужен доступ туда.',
      choices: [
        {
          text: 'Собрать патруль и дружно, плечом к плечу, расчистить завал лапами.',
          outcome: 'Сплочённая работа творит чудеса! Общими усилиями вы освободили тропу, укрепив дружбу между воителями.',
          bonusXP: 1
        },
        {
          text: 'Найти тайную тропинку через крутые скалы и показать её целительнице.',
          outcome: 'Прекрасная наблюдательность! Теперь у племени есть безопасный секретный маршрут на случай опасностей.',
          bonusXP: 1
        }
      ]
    }
  ],
  river: [
    {
      id: 201,
      title: 'Сверкающая чешуя',
      desc: 'В прозрачной заводи плывёт огромная серебряная форель. Если поймать её, всё племя будет пировать! Но вода очень быстрая и холодная.',
      choices: [
        {
          text: 'Притаиться на камне, дождаться идеального момента и молниеносно выловить её лапой.',
          outcome: 'Какое потрясающее терпение! Вы поймали самую большую рыбу сезона. В лагере все восхищаются вашим мастерством.',
          bonusXP: 1
        },
        {
          text: 'Прыгнуть прямо в поток воды, используя силу лап, чтобы зажать рыбу у песчаного берега.',
          outcome: 'Вы мокрый с головы до ног, но невероятно счастливый! Сильное течение не помешало вам добыть роскошную добычу.',
          bonusXP: 1
        }
      ]
    },
    {
      id: 202,
      title: 'Полёвка на островке',
      desc: 'Маленькая пугливая полёвка оказалась заперта на крошечном островке посреди разлившейся реки. Вода прибывает каждую минуту!',
      choices: [
        {
          text: 'Сплавать за сухой корягой и подтолкнуть её к островку, чтобы мышка залезла на неё.',
          outcome: 'Умное и бережное спасение! Полёвка успешно доплыла до берега и благодарно пискнула перед тем, как скрыться в норке.',
          bonusXP: 1
        },
        {
          text: 'Быстро доплыть до островка, бережно взять её за шкирку и переправить на сушу.',
          outcome: 'Вы проявили настоящую отвагу речного спасателя. Жизнь даже самого маленького лесного жителя ценна для нас.',
          bonusXP: 1
        }
      ]
    },
    {
      id: 203,
      title: 'Секрет камышей',
      desc: 'Исследуя камышовые заросли, вы обнаружили странное сверкающее ожерелье Двуногих, которое запуталось в водорослях у берега.',
      choices: [
        {
          text: 'Осторожно вытащить его и закопать глубоко в землю, чтобы никто не поранился о странный предмет.',
          outcome: 'Мудрое решение. Вещи Двуногих таят опасности, и вы уберегли любопытных котят от беды.',
          bonusXP: 1
        },
        {
          text: 'Позвать друзей и украсить этой блестящей штукой вход в палатку старейшин.',
          outcome: 'Старейшины в полном восторге! Их палатка теперь сияет на солнце, а они с радостью рассказывают вам новые сказки.',
          bonusXP: 1
        }
      ]
    }
  ],
  wind: [
    {
      id: 301,
      title: 'Погоня на ветру',
      desc: 'Посреди открытой ветреной пустоши вы заметили шустрого дикого кролика. Он бежит со скоростью ветра! Сможете ли вы его перегнать?',
      choices: [
        {
          text: 'Довериться силе своих лап, прижать уши к голове и помчаться во весь опор!',
          outcome: 'Невероятная скорость! Вы летели над землёй словно птица и совершили самый красивый прыжок, поймав добычу!',
          bonusXP: 1
        },
        {
          text: 'Притаиться в сухой ковыльной траве и устроить неожиданную засаду.',
          outcome: 'Какая отличная маскировка! Кролик даже не понял, откуда появился ловкий воитель. Племя будет сыто!',
          bonusXP: 1
        }
      ]
    },
    {
      id: 302,
      title: 'Тень в облаках',
      desc: 'Огромный ястреб парит высоко в небе, высматривая добычу на голой пустоши, где совсем нет деревьев, чтобы спрятаться.',
      choices: [
        {
          text: 'Подать сигнал патрулю лечь на землю и слиться с золотистой сухой травой.',
          outcome: 'Отличная маскировка! Хищник покружил над полем, ничего не заметил и улетел голодным обратно в горы.',
          bonusXP: 1
        },
        {
          text: 'Быстро увести всех в тайные подземные туннели барсуков.',
          outcome: 'Туннели Ветра спасли вас! Вы отлично знаете подземные ходы своей территории и уберегли патруль от опасности.',
          bonusXP: 1
        }
      ]
    },
    {
      id: 303,
      title: 'Заблудший ягнёнок',
      desc: 'На священную территорию пустоши забрёл кудрявый глупый ягнёнок с фермы Двуногих. Он жалобно блеет и топчет целебные травы.',
      choices: [
        {
          text: 'Дружно зашипеть и побежать вокруг него кругами, направляя обратно к забору.',
          outcome: 'Успех! Перепуганный ягнёнок весело поскакал обратно к своему стаду. Вы спасли редкие лечебные травы пустоши.',
          bonusXP: 1
        },
        {
          text: 'Спокойно подождать, пока пастушья собака Двуногих сама заберёт его.',
          outcome: 'Мудрое терпение. Вы не стали тратить силы зря и безопасно понаблюдали за процессом из укрытия.',
          bonusXP: 1
        }
      ]
    }
  ],
  shadow: [
    {
      id: 401,
      title: 'Ночной шёпот',
      desc: 'Во время ночного дежурства на болотах вы услышали подозрительный шорох за старой гнилой сосной. Кто-то крадётся к нашему лагерю!',
      choices: [
        {
          text: 'Бесшумно слиться с ночной тенью и незаметно обойти незнакомца с тыла.',
          outcome: 'Гениальный маневр! Это оказался всего лишь любопытный ёжик, искавший жуков, но вы показали мастерство маскировки!',
          bonusXP: 1
        },
        {
          text: 'Резко выпрыгнуть из темноты с грозным шипением, чтобы напугать чужака!',
          outcome: 'Ух, вы напугали бедного лесного хорька так, что он подпрыгнул на метр и скрылся в тумане со всех ног!',
          bonusXP: 1
        }
      ]
    },
    {
      id: 402,
      title: 'Светлячки на болоте',
      desc: 'Маленький оруженосец боится темноты и не хочет идти на свою первую ночную тренировку. Вам нужно подбодрить его.',
      choices: [
        {
          text: 'Собрать рой светящихся болотных светлячков в пустую тыкву и сделать красивый фонарик.',
          outcome: 'Какая красота! Оруженосец заворожён волшебным светом светлячков и больше совсем не боится ночных тайн.',
          bonusXP: 1
        },
        {
          text: 'Рассказать ему вдохновляющую историю о великих звёздных предках, охраняющих нас.',
          outcome: 'Ваша история зажгла огонь смелости в его глазах! Оруженосец гордо поднял голову и смело пошёл в темноту.',
          bonusXP: 1
        }
      ]
    },
    {
      id: 403,
      title: 'Блестящая ловушка',
      desc: 'Вы нашли странную железную банку Двуногих на краю болот. Из неё вкусно пахнет рыбой, но её острые края могут сильно поранить лапы.',
      choices: [
        {
          text: 'Осторожно засыпать банку болотной тиной и листьями, сделав её безопасной для лесных обитателей.',
          outcome: 'Отличная лесная забота! Вы спасли диких зверей от порезов и очистили сумрачную территорию.',
          bonusXP: 1
        },
        {
          text: 'Аккуратно перевернуть банку палкой, чтобы вылить остатки еды на землю для лесных птиц.',
          outcome: 'Птицы весело щебечут, лакомясь угощением, а вы уберегли лапы соплеменников от острых жестяных краёв.',
          bonusXP: 1
        }
      ]
    }
  ]
};

// ==========================================
// SOUND ENGINE (Web Audio API)
// ==========================================

const playSound = (type: 'click' | 'chime' | 'success' | 'levelUp', enabled: boolean) => {
  if (!enabled) return;
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'chime') {
      const notes = [440, 554, 659, 880]; // A Major chime
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + index * 0.08);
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
        gain.gain.setValueAtTime(0.1, ctx.currentTime + index * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.1 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.1);
        osc.stop(ctx.currentTime + index * 0.1 + 0.3);
      });
    } else if (type === 'levelUp') {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 triumphant chime!
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.12);
        gain.gain.setValueAtTime(0.15, ctx.currentTime + index * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.12 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.12);
        osc.stop(ctx.currentTime + index * 0.12 + 0.5);
      });
    }
  } catch (e) {
    console.warn('Audio synthesis failed to initialize:', e);
  }
};

// ==========================================
// CORE APPLICATION COMPONENT
// ==========================================

export default function App() {
  const [screen, setScreen] = useState<'START' | 'TEST' | 'REVEAL' | 'MAP' | 'QUEST' | 'OUTCOME'>('START');
  
  // Game state
  const [playerName, setPlayerName] = useState('');
  const [playerTribe, setPlayerTribe] = useState('');
  const [playerXP, setPlayerXP] = useState(0);
  const [playerLevel, setPlayerLevel] = useState(1);
  const [answers, setAnswers] = useState<number[]>([]);
  
  // Sound toggle
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Active question / Active zone / Active quest
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedZone, setSelectedZone] = useState<string>('forest');
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
  const [questOutcomeText, setQuestOutcomeText] = useState('');
  const [xpGained, setXpGained] = useState(0);
  const [didLevelUp, setDidLevelUp] = useState(false);

  // Load game from localStorage on start
  useEffect(() => {
    const savedData = localStorage.getItem('warrior_cats_forest_player');
    if (savedData) {
      try {
        const parsed: Player = JSON.parse(savedData);
        if (parsed.name && parsed.tribe) {
          setPlayerName(parsed.name);
          setPlayerTribe(parsed.tribe);
          setPlayerXP(parsed.xp || 0);
          setPlayerLevel(parsed.level || 1);
          setAnswers(parsed.answers || []);
          setSelectedZone(parsed.tribe);
        }
      } catch (err) {
        console.error('Failed to parse saved game data', err);
      }
    }
  }, []);

  // Save game state helper
  const saveGame = (name: string, tribe: string, xp: number, lvl: number, ans: number[]) => {
    const dataToSave: Player = { name, tribe, xp, level: lvl, answers: ans };
    localStorage.setItem('warrior_cats_forest_player', JSON.stringify(dataToSave));
  };

  const handleStartNewGame = () => {
    playSound('click', soundEnabled);
    if (!playerName.trim()) return;
    setScreen('TEST');
    setCurrentQuestionIdx(0);
    setAnswers([]);
  };

  const handleContinueGame = () => {
    playSound('chime', soundEnabled);
    setScreen('MAP');
  };

  const handleResetGame = () => {
    playSound('click', soundEnabled);
    if (window.confirm('Ты уверен, что хочешь начать путь заново? Весь твой прогресс будет стёрт.')) {
      localStorage.removeItem('warrior_cats_forest_player');
      setPlayerName('');
      setPlayerTribe('');
      setPlayerXP(0);
      setPlayerLevel(1);
      setAnswers([]);
      setScreen('START');
    }
  };

  const handleAnswerQuestion = (optionIdx: number) => {
    playSound('click', soundEnabled);
    const newAnswers = [...answers, optionIdx];
    setAnswers(newAnswers);

    if (currentQuestionIdx + 1 < QUESTIONS.length) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      // Calculate scores to determine the tribe
      const scores: { [key: string]: number } = { forest: 0, river: 0, wind: 0, shadow: 0 };
      
      QUESTIONS.forEach((q, qIdx) => {
        const chosenOptionIdx = newAnswers[qIdx];
        const optionScores = q.options[chosenOptionIdx].scores;
        Object.keys(optionScores).forEach(tribeKey => {
          scores[tribeKey] = (scores[tribeKey] || 0) + optionScores[tribeKey];
        });
      });

      // Find tribe with maximum score
      let bestTribe = 'forest';
      let maxScore = -1;
      Object.keys(scores).forEach(tribeKey => {
        if (scores[tribeKey] > maxScore) {
          maxScore = scores[tribeKey];
          bestTribe = tribeKey;
        }
      });

      setPlayerTribe(bestTribe);
      setPlayerXP(0);
      setPlayerLevel(1);
      saveGame(playerName, bestTribe, 0, 1, newAnswers);
      
      playSound('chime', soundEnabled);
      setScreen('REVEAL');
    }
  };

  const handleEnterCamp = () => {
    playSound('click', soundEnabled);
    setScreen('MAP');
    setSelectedZone(playerTribe);
  };

  const handleSelectZone = (zoneId: string) => {
    playSound('click', soundEnabled);
    setSelectedZone(zoneId);
  };

  const handleStartQuest = () => {
    playSound('click', soundEnabled);
    const quests = ZONE_QUESTS[selectedZone];
    // Pick a random quest from the zone's quests
    const randomQuest = quests[Math.floor(Math.random() * quests.length)];
    setActiveQuest(randomQuest);
    setScreen('QUEST');
  };

  const handleQuestChoice = (choiceIdx: number) => {
    if (!activeQuest) return;
    const choice = activeQuest.choices[choiceIdx];
    setQuestOutcomeText(choice.outcome);
    setXpGained(choice.bonusXP);
    
    // Calculate new XP and Level
    let newXP = playerXP + choice.bonusXP;
    let newLevel = playerLevel;
    let leveledUp = false;

    if (newXP >= 3) {
      newXP = newXP % 3;
      newLevel = playerLevel + 1;
      leveledUp = true;
    }

    setPlayerXP(newXP);
    setPlayerLevel(newLevel);
    setDidLevelUp(leveledUp);
    
    saveGame(playerName, playerTribe, newXP, newLevel, answers);

    if (leveledUp) {
      playSound('levelUp', soundEnabled);
    } else {
      playSound('success', soundEnabled);
    }
    
    setScreen('OUTCOME');
  };

  const handleFinishQuest = () => {
    playSound('click', soundEnabled);
    setActiveQuest(null);
    setQuestOutcomeText('');
    setDidLevelUp(false);
    setScreen('MAP');
  };

  const currentTribeInfo = TRIBES[playerTribe] || TRIBES.forest;

  return (
    <div className="min-h-screen bg-[#071208] text-slate-100 flex flex-col justify-between p-4 relative overflow-hidden select-none" id="game_container">
      {/* Mystical soft background ambient glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-radial-gradient from-emerald-950/20 via-transparent to-black/80 pointer-events-none z-0"></div>

      {/* Header Bar */}
      <header className="flex justify-between items-center z-10 py-2 border-b border-emerald-900/40" id="game_header">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-amber-500 animate-pulse" />
          <span className="font-display text-xl tracking-wider text-amber-100">ЛЕС ПЛЕМЁН</span>
        </div>

        {/* Sound toggle button */}
        <button 
          id="sound_toggle_btn"
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-amber-400 hover:bg-amber-950/40 hover:border-amber-500/50 transition-all cursor-pointer flex items-center justify-center"
          title={soundEnabled ? 'Выключить звук' : 'Включить звук'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 opacity-60" />}
        </button>
      </header>

      {/* Main Screen Content Wrapper */}
      <main className="flex-grow flex items-center justify-center py-6 z-10 w-full max-w-lg mx-auto" id="screen_viewport">
        <AnimatePresence mode="wait">

          {/* ==========================================
              1. START SCREEN
             ========================================== */}
          {screen === 'START' && (
            <motion.div 
              key="start_screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center text-center space-y-6"
              id="start_screen_view"
            >
              <div className="space-y-2 animate-float">
                <div className="inline-flex p-4 rounded-full bg-emerald-950/50 border border-emerald-800/30 text-amber-400 mb-2">
                  <Compass className="w-12 h-12" />
                </div>
                <h1 className="text-3xl md:text-4xl font-display text-amber-100 tracking-wider">ЛЕС ПЛЕМЁН КОТОВ</h1>
                <p className="text-emerald-400 font-semibold tracking-widest text-sm uppercase">Приключение ждёт тебя!</p>
              </div>

              <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-2xl p-6 w-full space-y-5 backdrop-blur-md">
                <p className="text-slate-300 text-sm leading-relaxed">
                  Готов ли ты оставить жизнь обычного домашнего питомца и стать настоящим Лесным Воителем? Пройди тест личности, обрети своё племя и начни исследовать дикие земли!
                </p>

                {playerTribe ? (
                  // Continuation prompt if save exists
                  <div className="border border-amber-500/30 bg-amber-950/20 rounded-xl p-4 text-left space-y-3">
                    <p className="text-xs text-amber-400 uppercase font-semibold tracking-wider">Найдена твоя история:</p>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-emerald-900/40 text-amber-300`}>
                        {(() => {
                          const Icon = TRIBES[playerTribe]?.icon || Shield;
                          return <Icon className="w-6 h-6" />;
                        })()}
                      </div>
                      <div>
                        <h4 className="font-bold text-amber-100">{playerName}</h4>
                        <p className="text-xs text-slate-300">{TRIBES[playerTribe]?.name} • {playerLevel} Уровень</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button 
                        id="continue_btn"
                        onClick={handleContinueGame}
                        className="w-full py-2.5 px-4 rounded-xl font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-1 cursor-pointer text-sm"
                      >
                        Войти <ChevronRight className="w-4 h-4" />
                      </button>
                      <button 
                        id="reset_btn"
                        onClick={handleResetGame}
                        className="w-full py-2.5 px-4 rounded-xl font-medium border border-red-500/30 bg-red-950/20 text-red-300 hover:bg-red-950/40 active:scale-[0.98] transition-all flex items-center justify-center gap-1 cursor-pointer text-xs"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Заново
                      </button>
                    </div>
                  </div>
                ) : (
                  // Initial character registration
                  <div className="space-y-4 text-left">
                    <label className="block text-xs font-semibold text-emerald-400 uppercase tracking-widest pl-1">Имя твоего кота:</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-600">
                        <User className="w-5 h-5" />
                      </span>
                      <input 
                        id="player_name_input"
                        type="text"
                        maxLength={15}
                        placeholder="Например: Огнегрив..."
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        className="w-full py-3.5 pl-11 pr-4 rounded-xl bg-emerald-950/60 border border-emerald-800/40 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 outline-none text-slate-100 transition-all font-medium placeholder-emerald-800"
                      />
                    </div>
                    <button 
                      id="start_journey_btn"
                      onClick={handleStartNewGame}
                      disabled={!playerName.trim()}
                      className={`w-full py-4 rounded-xl font-bold text-center tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${
                        playerName.trim() 
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 cursor-pointer shadow-amber-500/20 active:scale-[0.98]' 
                        : 'bg-emerald-950/40 border border-emerald-900/40 text-emerald-800 cursor-not-allowed'
                      }`}
                    >
                      Начать путь <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ==========================================
              2. PERSONALITY TEST
             ========================================== */}
          {screen === 'TEST' && (
            <motion.div 
              key="test_screen"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col space-y-6"
              id="test_screen_view"
            >
              {/* Question progress */}
              <div className="flex items-center justify-between" id="test_progress">
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Тест Личности</span>
                <span className="text-xs font-mono text-amber-400 px-2 py-0.5 rounded-full bg-amber-950/40 border border-amber-900/30">
                  {currentQuestionIdx + 1} из {QUESTIONS.length}
                </span>
              </div>

              {/* Progress bar line */}
              <div className="w-full bg-emerald-950/60 h-2 rounded-full overflow-hidden border border-emerald-900/40">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-300" 
                  style={{ width: `${((currentQuestionIdx + 1) / QUESTIONS.length) * 100}%` }}
                ></div>
              </div>

              {/* Card Question */}
              <div className="bg-emerald-950/30 border border-emerald-900/40 rounded-2xl p-6 backdrop-blur-md space-y-6 min-h-[160px] flex flex-col justify-center">
                <h2 className="text-lg md:text-xl font-semibold leading-relaxed text-amber-100 text-center">
                  {QUESTIONS[currentQuestionIdx].text}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3" id="test_options_container">
                {QUESTIONS[currentQuestionIdx].options.map((opt, idx) => (
                  <button
                    key={idx}
                    id={`option_btn_${idx}`}
                    onClick={() => handleAnswerQuestion(idx)}
                    className="w-full text-left p-4 rounded-xl border border-emerald-900/40 bg-emerald-950/40 hover:border-amber-500/40 hover:bg-amber-950/20 active:scale-[0.99] transition-all cursor-pointer flex items-start gap-3 group"
                  >
                    <span className="w-6 h-6 shrink-0 rounded-full bg-emerald-900/30 border border-emerald-800/40 text-xs font-bold text-amber-400 flex items-center justify-center group-hover:border-amber-500/40 group-hover:bg-amber-950/50 transition-all">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm md:text-base text-slate-200 leading-snug font-medium group-hover:text-amber-100 transition-colors">
                      {opt.text}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==========================================
              3. TRIBE REVEAL
             ========================================== */}
          {screen === 'REVEAL' && (
            <motion.div 
              key="reveal_screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full flex flex-col items-center text-center space-y-6"
              id="reveal_screen_view"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Звёздное предсказание сбылось!</p>
                <h1 className="text-2xl font-display text-slate-200">Твоё истинное племя:</h1>
              </div>

              {/* Big Tribe Card with custom color theme */}
              <div className={`w-full border rounded-2xl p-6 shadow-xl backdrop-blur-md bg-gradient-to-b ${currentTribeInfo.gradient} relative overflow-hidden`} style={{ boxShadow: `0 10px 30px -10px ${currentTribeInfo.glowColor}` }}>
                {/* Embedded decorative glowing logo */}
                <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none">
                  {(() => {
                    const Icon = currentTribeInfo.icon;
                    return <Icon className="w-48 h-48" />;
                  })()}
                </div>

                <div className="flex flex-col items-center space-y-4">
                  <div className={`p-4 rounded-full bg-black/40 border border-current animate-glow text-amber-400`}>
                    {(() => {
                      const Icon = currentTribeInfo.icon;
                      return <Icon className="w-14 h-14" />;
                    })()}
                  </div>

                  <div>
                    <h2 className="text-2xl font-display text-amber-100 tracking-wider uppercase mb-1">{currentTribeInfo.name}</h2>
                    <p className="text-xs italic text-amber-300 font-semibold uppercase tracking-wider">« {currentTribeInfo.motto} »</p>
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed text-center px-2">
                    {currentTribeInfo.description}
                  </p>

                  {/* Faction traits/abilities */}
                  <div className="w-full border-t border-white/10 pt-4 mt-2">
                    <p className="text-xs text-amber-300 uppercase tracking-widest font-semibold mb-2">Уникальные таланты воина:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {currentTribeInfo.abilities.map((ability, idx) => (
                        <span key={idx} className="text-xs bg-black/40 border border-white/5 text-slate-300 py-1 px-3 rounded-full font-medium">
                          🌟 {ability}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full space-y-3">
                <button 
                  id="enter_camp_btn"
                  onClick={handleEnterCamp}
                  className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Войти в лагерь племени <ChevronRight className="w-5 h-5" />
                </button>
                <p className="text-xs text-slate-400 leading-tight">
                  {playerName}, предки благословили тебя! Теперь твоя преданность принадлежит {currentTribeInfo.name.split(' (')[0]}.
                </p>
              </div>
            </motion.div>
          )}

          {/* ==========================================
              4. WORLD MAP SCREEN
             ========================================== */}
          {screen === 'MAP' && (
            <motion.div 
              key="map_screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col space-y-5"
              id="map_screen_view"
            >
              {/* Player Top Profile Bar */}
              <div className="bg-emerald-950/30 border border-emerald-900/40 rounded-2xl p-4 backdrop-blur-md flex flex-col gap-3" id="player_profile_widget">
                <div className="flex items-center justify-between">
                  {/* Name and Level */}
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold shrink-0">
                      {playerName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-amber-100 text-sm leading-tight">{playerName}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-black/30 border ${currentTribeInfo.color.split(' ')[0]}`}>
                          {TRIBES[playerTribe]?.name.split(' ')[0]}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">Уровень {playerLevel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Level text badge */}
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-amber-300 font-bold flex items-center gap-1">
                      <Award className="w-4 h-4 text-amber-500" />
                      {playerLevel} Ур.
                    </span>
                    <span className="text-[9px] text-emerald-400 font-semibold tracking-wider">ВОИТЕЛЬ</span>
                  </div>
                </div>

                {/* XP Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 pl-0.5">
                    <span>Опыт воителя:</span>
                    <span className="text-amber-400 font-bold">{playerXP} / 3 XP до уровня</span>
                  </div>
                  <div className="w-full bg-black/40 h-2.5 rounded-full overflow-hidden border border-emerald-900/30 p-0.5">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500" 
                      style={{ width: `${(playerXP / 3) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Map Title instruction */}
              <div className="text-center">
                <h2 className="text-base font-semibold text-amber-200">Карта Лесных Земель</h2>
                <p className="text-xs text-slate-400 mt-0.5">Выбери территорию для патрулирования и квестов</p>
              </div>

              {/* 4 Quadrants Interactive Grid Map */}
              <div className="grid grid-cols-2 gap-3" id="interactive_map_grid">
                {Object.keys(TRIBES).map((tribeKey) => {
                  const tribe = TRIBES[tribeKey];
                  const Icon = tribe.icon;
                  const isPlayerTribe = playerTribe === tribeKey;
                  const isSelected = selectedZone === tribeKey;

                  return (
                    <button
                      key={tribeKey}
                      id={`zone_card_${tribeKey}`}
                      onClick={() => handleSelectZone(tribeKey)}
                      className={`relative p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-28 overflow-hidden group ${
                        isSelected 
                        ? 'border-amber-400 bg-amber-950/20 shadow-lg shadow-amber-500/5' 
                        : 'border-emerald-900/30 bg-emerald-950/20 hover:border-emerald-700/50 hover:bg-emerald-950/40'
                      }`}
                    >
                      {/* Decorative watermark icon */}
                      <div className="absolute right-2 bottom-2 text-white/5 group-hover:scale-110 group-hover:text-white/10 transition-all pointer-events-none">
                        <Icon className="w-16 h-16" />
                      </div>

                      {/* Top labels */}
                      <div className="flex justify-between items-start w-full">
                        <span className={`p-1.5 rounded-lg bg-black/40 border border-white/5 ${tribe.color.split(' ')[0]}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        {isPlayerTribe && (
                          <span className="text-[8px] bg-emerald-500 text-stone-950 font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                            Твой лагерь
                          </span>
                        )}
                      </div>

                      {/* Territory details */}
                      <div className="z-10 mt-2">
                        <h4 className="font-bold text-xs text-amber-100">{tribe.territoryName}</h4>
                        <p className="text-[9px] text-slate-400 mt-0.5 truncate">{tribe.name.split(' (')[0]}</p>
                      </div>

                      {/* Small Active Highlight indicator */}
                      {isSelected && (
                        <div className="absolute top-0 right-0 w-3 h-3 bg-amber-500 rounded-bl-lg"></div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Selected Zone Detail Card */}
              {selectedZone && (
                <div className="bg-emerald-950/30 border border-emerald-900/40 rounded-xl p-4 backdrop-blur-md space-y-3" id="zone_info_panel">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <h3 className="font-bold text-sm text-amber-100">
                      {TRIBES[selectedZone]?.territoryName}
                    </h3>
                    <span className="text-[10px] text-slate-400 italic">
                      ({selectedZone === playerTribe ? 'Твоя родная земля' : 'Чужая территория'})
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-300 leading-relaxed pl-0.5">
                    {TRIBES[selectedZone]?.territoryDesc}
                  </p>

                  <button
                    id="start_quest_btn"
                    onClick={handleStartQuest}
                    className="w-full py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-md shadow-amber-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                  >
                    <BookOpen className="w-4 h-4" /> Отправиться на квест (+1 XP)
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* ==========================================
              5. QUEST SCREEN
             ========================================== */}
          {screen === 'QUEST' && activeQuest && (
            <motion.div 
              key="quest_screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col space-y-5"
              id="quest_screen_view"
            >
              <div className="text-center" id="quest_header">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 border border-emerald-850/40 px-3 py-1 rounded-full">
                  Патрулирование: {TRIBES[selectedZone]?.territoryName}
                </span>
                <h1 className="text-xl font-semibold text-amber-100 mt-3">{activeQuest.title}</h1>
              </div>

              {/* Quest description narrative */}
              <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-2xl p-5 backdrop-blur-md min-h-[140px] flex flex-col justify-center text-center">
                <p className="text-sm md:text-base text-slate-200 leading-relaxed font-medium">
                  {activeQuest.desc}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-amber-400 tracking-wider pl-1 mb-2">Какое решение ты примешь?</p>
                <div className="space-y-3" id="quest_choices_container">
                  {activeQuest.choices.map((choice, idx) => (
                    <button
                      key={idx}
                      id={`choice_btn_${idx}`}
                      onClick={() => handleQuestChoice(idx)}
                      className="w-full text-left p-4 rounded-xl border border-emerald-900/40 bg-emerald-950/40 hover:border-amber-500/40 hover:bg-amber-950/20 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <span className="text-sm text-slate-200 font-medium group-hover:text-amber-100 transition-colors pr-2 leading-snug">
                        {choice.text}
                      </span>
                      <ChevronRight className="w-5 h-5 text-emerald-600 group-hover:text-amber-500 shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ==========================================
              6. QUEST OUTCOME SCREEN
             ========================================== */}
          {screen === 'OUTCOME' && (
            <motion.div 
              key="outcome_screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center text-center space-y-6"
              id="outcome_screen_view"
            >
              <div className="inline-flex p-4 rounded-full bg-emerald-950/50 border border-emerald-800/30 text-amber-500">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Квест Успешно Завершён!</p>
                <h1 className="text-xl font-bold text-amber-100">Результат патрулирования</h1>
              </div>

              {/* Outcome narrative feedback */}
              <div className="bg-emerald-950/30 border border-emerald-900/40 rounded-2xl p-6 backdrop-blur-md space-y-4 w-full">
                <p className="text-sm text-slate-200 leading-relaxed">
                  {questOutcomeText}
                </p>

                {/* Award panel */}
                <div className="border border-emerald-500/20 bg-emerald-950/40 rounded-xl p-3 flex justify-center items-center gap-3">
                  <span className="text-amber-400 font-bold text-sm">Награда:</span>
                  <span className="bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-xs py-1 px-3 rounded-full flex items-center gap-1 shadow-inner">
                    ✨ +{xpGained} XP
                  </span>
                </div>
              </div>

              {/* LEVEL UP CELEBRATION! */}
              {didLevelUp && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-full p-5 border border-amber-500/30 bg-gradient-to-r from-amber-950/40 to-yellow-950/40 rounded-2xl text-center space-y-2 relative overflow-hidden"
                  id="level_up_badge"
                >
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.15),transparent)] pointer-events-none"></div>
                  <Sparkles className="w-8 h-8 text-amber-400 mx-auto animate-pulse" />
                  <h2 className="text-lg font-bold text-amber-300 uppercase tracking-wider">НОВЫЙ УРОВЕНЬ ВОИТЕЛЯ!</h2>
                  <p className="text-xs text-slate-300">
                    Твоя мудрость и сила выросли! Теперь ты воитель <span className="font-bold text-amber-400 font-mono text-sm">{playerLevel} уровня</span>!
                  </p>
                </motion.div>
              )}

              <button 
                id="finish_quest_btn"
                onClick={handleFinishQuest}
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-stone-950 shadow-md shadow-emerald-600/10 active:scale-[0.98] transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                Вернуться к карте лесов <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer Info / Creator signature */}
      <footer className="text-center text-[10px] text-slate-500 pt-4 border-t border-emerald-900/20 z-10 flex items-center justify-center gap-1" id="game_footer">
        <span>Сделано с любовью</span>
        <Heart className="w-3 h-3 text-red-500 fill-red-500" />
        <span>для юных Воителей</span>
      </footer>
    </div>
  );
}
