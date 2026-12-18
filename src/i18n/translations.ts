import type { LanguageCode } from '../types/gift';

export interface Translations {
  appName: string;
  tagline: string;
  tabs: {
    create: string;
    discover: string;
    myGiffts: string;
    menu: string;
  };
  home: {
    chooseGifft: string;
    searchPlaceholder: string;
    christmasTitle: string;
    explore: string;
    all: string;
    trending: string;
    fun: string;
    love: string;
    holiday: string;
    noResults: string;
    tryDemo: string;
    createNow: string;
  };
  unboxing: {
    loadingTitle: string;
    loadingSubtitle: string;
    somebodySent: string;
    pressToOpen: string;
    from: string;
    reply: string;
    createOwn: string;
    addReply: string;
    messagePlaceholder: string;
    yourNamePlaceholder: string;
    sendReply: string;
    replySentToast: string;
    scratchHint: string;
    bubbleHint: string;
    eggHint: string;
    captchaHint: string;
    cakeHint: string;
    balloonsHint: string;
  };
  discover: {
    title: string;
    challengeTitle: string;
    openedProgress: string;
    startChallenge: string;
    continueChallenge: string;
    completedTitle: string;
    resetChallenge: string;
  };
  myGiffts: {
    thankYou: string;
    serviceName: string;
    yourGifts: string;
    feedTitle: string;
    feedDesc: string;
    viewSaved: string;
    signUp: string;
    receivedTab: string;
    sentTab: string;
    openGift: string;
    noGifts: string;
  };
  composer: {
    customize: string;
    recipientLabel: string;
    recipientPlaceholder: string;
    senderLabel: string;
    senderPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    previewGift: string;
    createAndShare: string;
    createdToast: string;
    copyLink: string;
    copiedToast: string;
    shareTelegram: string;
  };
  menu: {
    hiGuest: string;
    signUpOrLogin: string;
    signedInAs: string;
    signOut: string;
    main: string;
    home: string;
    createNew: string;
    discoverAll: string;
    myGiffts: string;
    settings: string;
    about: string;
    giftTypes: string;
    holidayGifts: string;
    otherProjects: string;
    networks: string;
    communityCallout: string;
    myLanguage: string;
    appearance: string;
    darkMode: string;
    lightMode: string;
    feedbackTitle: string;
    askQuestion: string;
    reportProblem: string;
    suggestImprovement: string;
    boringLegal: string;
    madeWithLove: string;
  };
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: 'Gifft.me',
    tagline: 'Surprise Gift Service',
    tabs: {
      create: 'Create',
      discover: 'Discover',
      myGiffts: 'My Giffts',
      menu: 'Menu',
    },
    home: {
      chooseGifft: 'Choose gifft',
      searchPlaceholder: 'Search 38+ interactive gifts...',
      christmasTitle: 'Christmas gifts',
      explore: 'Explore',
      all: 'All',
      trending: 'Trending',
      fun: 'Fun',
      love: 'Love',
      holiday: 'Holiday',
      noResults: 'No gifts match your search.',
      tryDemo: 'Preview Unboxing',
      createNow: 'Create this Gifft',
    },
    unboxing: {
      loadingTitle: 'Surprise Gift Service',
      loadingSubtitle: 'Loading your gift',
      somebodySent: 'Somebody sent you a gifft',
      pressToOpen: 'Press to open',
      from: 'From',
      reply: 'Reply',
      createOwn: 'Create your own gifft',
      addReply: 'Add Reply',
      messagePlaceholder: 'Message',
      yourNamePlaceholder: 'Your name',
      sendReply: 'Send Reply',
      replySentToast: 'Reply sent!',
      scratchHint: 'Scratch the card to reveal your surprise',
      bubbleHint: 'Pop all bubbles to reveal your message',
      eggHint: 'Tap the egg 3 times to crack it open',
      captchaHint: 'Slide the puzzle piece to unlock your gift',
      cakeHint: 'Tap the candles to blow them out',
      balloonsHint: 'Pop the balloons to reveal your wish',
    },
    discover: {
      title: 'Discover all gifts',
      challengeTitle: 'Open gifts challenge',
      openedProgress: '{count} of 8 opened',
      startChallenge: 'Start challenge',
      continueChallenge: 'Continue challenge',
      completedTitle: 'All 8 gifts opened! 🎉',
      resetChallenge: 'Play again',
    },
    myGiffts: {
      thankYou: 'Thank you for visiting',
      serviceName: 'Surprise Gift Service',
      yourGifts: 'Your Gifts',
      feedTitle: 'Get Gifts Feed',
      feedDesc: 'Every gift you create or receive is auto saved on your Gift Feed!',
      viewSaved: 'View saved gifts',
      signUp: 'Sign up',
      receivedTab: 'Received',
      sentTab: 'Created',
      openGift: 'Open',
      noGifts: 'No gifts here yet. Create your first surprise!',
    },
    composer: {
      customize: 'Customize your gifft',
      recipientLabel: 'For whom?',
      recipientPlaceholder: 'Friend, Partner, Alex...',
      senderLabel: 'From',
      senderPlaceholder: 'Your name (or Somebody)',
      messageLabel: 'Personal message',
      messagePlaceholder: 'Write something heartfelt, funny, or mysterious...',
      previewGift: 'Preview',
      createAndShare: 'Create & Share Gifft',
      createdToast: 'Gifft created & saved to My Giffts!',
      copyLink: 'Copy link',
      copiedToast: 'Gift link copied!',
      shareTelegram: 'Share in Telegram',
    },
    menu: {
      hiGuest: 'Hi, Guest',
      signUpOrLogin: 'Sign up or login',
      signedInAs: 'Signed in as',
      signOut: 'Sign out',
      main: 'Main',
      home: 'Home',
      createNew: 'Create new Gifft 🌟',
      discoverAll: 'Discover all gifts',
      myGiffts: 'My Giffts',
      settings: 'Settings',
      about: 'About Gifft.me',
      giftTypes: 'Gift types',
      holidayGifts: 'Holiday gifts',
      otherProjects: 'Other projects',
      networks: 'Networks 😂',
      communityCallout: 'Join Giffters community and take part in life of gifftme :)',
      myLanguage: 'My Language',
      appearance: 'Appearance',
      darkMode: 'Dark',
      lightMode: 'Light',
      feedbackTitle: 'Feedback about Gifft.me',
      askQuestion: 'Ask Question',
      reportProblem: 'Report Problem',
      suggestImprovement: 'Suggest Improvement',
      boringLegal: 'Boring Legal',
      madeWithLove: 'Made with love ❤️',
    },
  },
  uz: {
    appName: 'Gifft.me',
    tagline: 'Syurpriz Sovg‘a Xizmati',
    tabs: {
      create: 'Yaratish',
      discover: 'Kashf etish',
      myGiffts: 'Sovg‘alarim',
      menu: 'Menyu',
    },
    home: {
      chooseGifft: 'Sovg‘a tanlang',
      searchPlaceholder: '38+ interaktiv sovg‘alardan qidiring...',
      christmasTitle: 'Yangi yil sovg‘alari',
      explore: 'Ko‘rish',
      all: 'Barchasi',
      trending: 'Trendda',
      fun: 'Qiziqarli',
      love: 'Sevgi',
      holiday: 'Bayram',
      noResults: 'So‘rov bo‘yicha sovg‘a topilmadi.',
      tryDemo: 'Ochilishini ko‘rish',
      createNow: 'Sovg‘a yaratish',
    },
    unboxing: {
      loadingTitle: 'Syurpriz Sovg‘a Xizmati',
      loadingSubtitle: 'Sovg‘angiz yuklanmoqda',
      somebodySent: 'Kimdir sizga sovg‘a yubordi',
      pressToOpen: 'Ochish uchun bosing',
      from: 'Kimdan',
      reply: 'Javob yozish',
      createOwn: 'O‘z sovg‘angizni yarating',
      addReply: 'Javob qo‘shish',
      messagePlaceholder: 'Xabar',
      yourNamePlaceholder: 'Ismingiz',
      sendReply: 'Yuborish',
      replySentToast: 'Javob yuborildi!',
      scratchHint: 'Syurprizni ko‘rish uchun kartani qiring',
      bubbleHint: 'Xabarni ko‘rish uchun pufakchalarni yoring',
      eggHint: 'Tuxumni sindirish uchun 3 marta bosing',
      captchaHint: 'Sovg‘ani ochish uchun slayderni suring',
      cakeHint: 'Shamlarni o‘chirish uchun ustiga bosing',
      balloonsHint: 'Tilakni ko‘rish uchun sharlarni yoring',
    },
    discover: {
      title: 'Barcha sovg‘alarni kashf eting',
      challengeTitle: 'Sovg‘a ochish chellenji',
      openedProgress: '8 tadan {count} tasi ochildi',
      startChallenge: 'Chellenjni boshlash',
      continueChallenge: 'Davom ettirish',
      completedTitle: 'Barcha 8 ta sovg‘a ochildi! 🎉',
      resetChallenge: 'Qayta o‘ynash',
    },
    myGiffts: {
      thankYou: 'Tashrifingiz uchun rahmat',
      serviceName: 'Syurpriz Sovg‘a Xizmati',
      yourGifts: 'Sizning sovg‘alaringiz',
      feedTitle: 'Sovg‘alar lentasi',
      feedDesc: 'Yaratgan yoki olgan har bir sovg‘angiz avtomatik saqlanadi!',
      viewSaved: 'Saqlangan sovg‘alarni ko‘rish',
      signUp: 'Ro‘yxatdan o‘tish',
      receivedTab: 'Qabul qilingan',
      sentTab: 'Yaratilgan',
      openGift: 'Ochish',
      noGifts: 'Hozircha sovg‘alar yo‘q. Birinchi syurprizingizni yarating!',
    },
    composer: {
      customize: 'Sovg‘ani moslashtiring',
      recipientLabel: 'Kimga?',
      recipientPlaceholder: 'Do‘st, Yaqin inson, Ali...',
      senderLabel: 'Kimdan',
      senderPlaceholder: 'Ismingiz (yoki Kimdir)',
      messageLabel: 'Shaxsiy tabrik',
      messagePlaceholder: 'Samimiy, kulgili yoki sirli xabar yozing...',
      previewGift: 'Ko‘rib chiqish',
      createAndShare: 'Yaratish va ulashish',
      createdToast: 'Sovg‘a yaratildi va saqlandi!',
      copyLink: 'Havolani nusxalash',
      copiedToast: 'Havola nusxalandi!',
      shareTelegram: 'Telegramda ulashish',
    },
    menu: {
      hiGuest: 'Salom, Mehmon',
      signUpOrLogin: 'Kirish yoki ro‘yxatdan o‘tish',
      signedInAs: 'Tizimda',
      signOut: 'Chiqish',
      main: 'Asosiy',
      home: 'Bosh sahifa',
      createNew: 'Yangi sovg‘a yaratish 🌟',
      discoverAll: 'Barcha sovg‘alar',
      myGiffts: 'Sovg‘alarim',
      settings: 'Sozlamalar',
      about: 'Gifft.me haqida',
      giftTypes: 'Sovg‘a turlari',
      holidayGifts: 'Bayram sovg‘alari',
      otherProjects: 'Boshqa loyihalar',
      networks: 'Tarmoqlar 😂',
      communityCallout: 'Giffters hamjamiyatiga qo‘shiling :)',
      myLanguage: 'Til',
      appearance: 'Ko‘rinish',
      darkMode: 'Tungi',
      lightMode: 'Kunduzgi',
      feedbackTitle: 'Gifft.me haqida fikr bildirish',
      askQuestion: 'Savol berish',
      reportProblem: 'Muammo haqida xabar berish',
      suggestImprovement: 'Taklif kiritish',
      boringLegal: 'Huquqiy ma’lumotlar',
      madeWithLove: 'Muhabbat bilan yaratilgan ❤️',
    },
  },
  ru: {
    appName: 'Gifft.me',
    tagline: 'Сервис сюрприз-подарков',
    tabs: {
      create: 'Создать',
      discover: 'Открыть',
      myGiffts: 'Мои подарки',
      menu: 'Меню',
    },
    home: {
      chooseGifft: 'Выберите подарок',
      searchPlaceholder: 'Поиск среди 38+ подарков...',
      christmasTitle: 'Новогодние подарки',
      explore: 'Смотреть',
      all: 'Все',
      trending: 'В тренде',
      fun: 'Веселые',
      love: 'Любовь',
      holiday: 'Праздники',
      noResults: 'Подарки не найдены.',
      tryDemo: 'Предпросмотр',
      createNow: 'Создать подарок',
    },
    unboxing: {
      loadingTitle: 'Сервис сюрприз-подарков',
      loadingSubtitle: 'Загрузка вашего подарка',
      somebodySent: 'Кто-то отправил вам подарок',
      pressToOpen: 'Нажмите, чтобы открыть',
      from: 'От',
      reply: 'Ответить',
      createOwn: 'Создать свой подарок',
      addReply: 'Добавить ответ',
      messagePlaceholder: 'Сообщение',
      yourNamePlaceholder: 'Ваше имя',
      sendReply: 'Отправить',
      replySentToast: 'Ответ отправлен!',
      scratchHint: 'Сотрите защитный слой, чтобы увидеть сюрприз',
      bubbleHint: 'Лопните все пузырьки, чтобы открыть сообщение',
      eggHint: 'Нажмите на яйцо 3 раза, чтобы разбить его',
      captchaHint: 'Сдвиньте ползунок, чтобы открыть подарок',
      cakeHint: 'Нажмите на свечи, чтобы задуть их',
      balloonsHint: 'Лопните шарики, чтобы увидеть пожелание',
    },
    discover: {
      title: 'Открыть все подарки',
      challengeTitle: 'Челлендж: открой подарки',
      openedProgress: 'Открыто {count} из 8',
      startChallenge: 'Начать челлендж',
      continueChallenge: 'Продолжить',
      completedTitle: 'Все 8 подарков открыты! 🎉',
      resetChallenge: 'Играть снова',
    },
    myGiffts: {
      thankYou: 'Спасибо за визит',
      serviceName: 'Сервис сюрприз-подарков',
      yourGifts: 'Ваши подарки',
      feedTitle: 'Лента подарков',
      feedDesc: 'Каждый созданный или полученный подарок сохраняется автоматически!',
      viewSaved: 'Смотреть сохранённые',
      signUp: 'Войти',
      receivedTab: 'Полученные',
      sentTab: 'Созданные',
      openGift: 'Открыть',
      noGifts: 'Здесь пока пусто. Создайте свой первый сюрприз!',
    },
    composer: {
      customize: 'Настройте подарок',
      recipientLabel: 'Для кого?',
      recipientPlaceholder: 'Друг, Любимый человек, Алекс...',
      senderLabel: 'От кого',
      senderPlaceholder: 'Ваше имя (или Инкогнито)',
      messageLabel: 'Личное сообщение',
      messagePlaceholder: 'Напишите что-нибудь теплое или веселое...',
      previewGift: 'Предпросмотр',
      createAndShare: 'Создать и поделиться',
      createdToast: 'Подарок создан и сохранен!',
      copyLink: 'Копировать ссылку',
      copiedToast: 'Ссылка скопирована!',
      shareTelegram: 'Поделиться в Telegram',
    },
    menu: {
      hiGuest: 'Привет, Гость',
      signUpOrLogin: 'Войти или зарегистрироваться',
      signedInAs: 'Вы вошли как',
      signOut: 'Выйти',
      main: 'Главное',
      home: 'Главная',
      createNew: 'Создать новый подарок 🌟',
      discoverAll: 'Все подарки',
      myGiffts: 'Мои подарки',
      settings: 'Настройки',
      about: 'О Gifft.me',
      giftTypes: 'Типы подарков',
      holidayGifts: 'Праздничные подарки',
      otherProjects: 'Другие проекты',
      networks: 'Соцсети 😂',
      communityCallout: 'Присоединяйтесь к сообществу Giffters :)',
      myLanguage: 'Язык',
      appearance: 'Тема',
      darkMode: 'Тёмная',
      lightMode: 'Светлая',
      feedbackTitle: 'Обратная связь о Gifft.me',
      askQuestion: 'Задать вопрос',
      reportProblem: 'Сообщить о проблеме',
      suggestImprovement: 'Предложить идею',
      boringLegal: 'Правовая информация',
      madeWithLove: 'Сделано с любовью ❤️',
    },
  },
};
