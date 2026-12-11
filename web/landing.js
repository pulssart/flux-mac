(() => {
  'use strict';

  const english = {
    trendsNav: 'Trends',
    trendsDeviceLink: 'Explore reading trends on Mac',
    trendsEyebrow: 'TRENDS ON MAC',
    trendsTitle: 'Your reading,',
    trendsTitleEnd: 'over time.',
    trendsIntro: 'See which sources you read most and how the tone of the headlines changes from one week to the next.',
    trendsDemoLabel: 'Interactive preview of Flux for Mac · Sample data',
    trendsDailyReading: 'Articles opened per day',
    trendsStaticPeriod: 'November 11 to December 10, 2026',
    trendsStaticOverview: '129 articles opened across 19 reading days and 8 sources. Flux analyzed 337 headlines over this period.',
    trendsPeriod: 'Period',
    trends7: '7d', trends30: '30d', trends90: '90d',
    trendsOpens: 'Articles opened',
    trendsDays: 'Reading days',
    trendsHeadlines: 'Headlines analyzed',
    trendsSources: 'Source journal',
    trendsSelectSource: 'Source to compare',
    trendsSourceShare: 'Share of your reading in each period',
    trendsTone: 'The mood of the news',
    trendsToneDescription: 'Daily breakdown of a sample of headlines from your feeds. Days without an analysis are left blank.',
    trendsCalendar: 'Your reading rhythm',
    trendsCalendarDescription: '52 weeks of reading. Each article counts once per day across all your devices.',

    wpEyebrow: "TAKE A LITTLE WITH YOU",
    wpTitle: "A little bit of Flux.",
    wpTitleEnd: "Right on your desktop.",
    wpIntro: "Four escapes into nature with our two companions. Wallpapers to download freely and keep the journey going.",
    wpDownload: "Download",
    wpNote: "4 wallpapers · High-resolution JPEG · No sign-up",
    wpdawnTitle: "Blue hour",
    wpforestTitle: "The golden trail",
    wpmeadowTitle: "Mountain air",
    wpauroraTitle: "Under the aurora",

    interopEyebrow: "FROM ONE READER TO ANOTHER",
    interopTitle: "Your discoveries.",
    interopTitleEnd: "Always with you.",
    interopIntro: "Already have your habits? Bring your sources and folders into Flux. And keep the freedom to take them with you.",
    interopExchange: "Import · Export OPML",
    interopOpmlTitle: "Your sources cross the bridge.",
    interopOpmlText: "Import or export your subscriptions and folders with Reeder, NetNewsWire, Feedly, Inoreader, NewsBlur and other OPML-compatible readers.",
    interopJsonTitle: "Your settings come along.",
    interopJsonText: "Back up your sources, folders and settings in Flux’s JSON format, then restore that configuration in Flux.",
    interopNote: "OPML does not transfer saved articles or read status. Flux JSON is not a universal exchange format. The apps mentioned are independent of Flux.",

    filmWatch: 'Play the film', filmReplay: 'Watch again', filmOpen: 'Open the film',
    filmError: 'The video couldn’t start.',
    listMode: 'List view', all: 'All',
    journalDay: 'SUNDAY', journalDate: '15 November 2026', demoShortDate: '15 Nov',
    journalAudioTitle: 'Your day, in your ears.',
    journalAudioText: 'A summary of the day’s stories, with room for perspective.',
    journalListen: 'Listen to the edition', journalGenerate: 'Generate an edition',
    journalFeatured: 'Listening to the silence of landscapes.',
    journalFeaturedText: 'What we discover when we take the time to look.',
    read4: '4 min read', read5: '5 min read', read6: '6 min read',
    listStoryTitle: 'Mountains still have so much to teach us.',
    listForestTitle: 'Listening to the life of the forest.',
    listExcerpt: 'Stories, ideas and a different view of the world around us.',
    readerSummary: 'Summary', readerReading: 'Read',
    readerParagraph1: 'In the morning, the peaks slowly emerge from the mist. The landscape seems still. Yet everything tells a story: the curve of a valley, the colour of a rock, the path the water chose.',
    readerSubtitle: 'Learning to look.',
    readerParagraph2: 'Sometimes, all it takes is a pause. To follow the horizon, listen to the wind, let one question lead to another. Curiosity often starts like that.',
    podcastLibraryIntro: 'Find your shows and pick up where you left off.',
    latestEpisodes: 'Latest episodes', resumeEpisodes: 'Continue listening', episodeListen: 'Listen', remaining: 'remaining', audioPlaying: 'Playing',
    podcastAdd: 'Add a podcast', podcastLibraryTitle: 'My podcasts', episodes: 'episodes',
    podcastCoverLabel: 'AUDIO NOTEBOOKS',
    podcastMountains: 'Under open skies', podcastStudio: 'The idea workshop',
    podcastForest: 'The paths less taken', podcastCoast: 'A taste of the world',
    podcastWater: 'Along the water', podcastWild: 'Life outside',
    podcastStories: 'Stories to share', podcastHorizons: 'Other horizons',
    wallPreview: 'A wall of images to follow your curiosity.',
    todayPreview: 'Your day, laid out like a journal. On Mac and iPad.',
    listPreview: 'Your sources, a list and room to read.',
    podcastsPreview: 'New episodes and the ones you’ve already started.',
    skip: 'Skip to content',
    navDiscover: 'Discover', navRhythm: 'At your pace', navIntelligence: 'On-device AI', navDevices: 'Your devices',
    download: 'Download', downloadFlux: 'Download Flux',
    heroTitle: 'A world to read.', heroAccent: 'At your own pace.',
    heroDescription: 'Your articles, podcasts and videos, together in a place where you can take your time.',
    availability: 'On iPhone, iPad and Mac', scroll: 'Follow your curiosity',
    chapter1: '01 · THE DISCOVERY',
    sourcesTitle1: 'The things that draw you in.', sourcesTitle2: 'The sources you love.',
    sourcesIntro: 'Your websites, blogs, YouTube channels and podcasts come together in Flux. You choose what deserves your attention.',
    nature: 'Nature', design: 'Design', culture: 'Culture',
    previewNote: 'A look at Flux · illustrated content',
    today: 'Today', wall: 'Feed wall', saved: 'Read later', podcasts: 'Podcasts', notes: 'Notes',
    folders: 'Folders', mySources: 'My sources', readYourWay: 'A moment for yourself',
    markRead: 'Mark all as read',
    demoSource: 'Carnet de curiosités · 5 min read',
    demoSummary: 'Sometimes, slowing down is all it takes to see the world differently.',
    demoPublisher1: 'Carnet de curiosités', demoPublisher2: 'Le Goût du monde',
    storyNature: 'What nature still has to teach us',
    storyMac: 'The world still has a few surprises for you.',
    storyIpad: 'Let your curiosity take you somewhere.',
    cardMountains: 'Mountains still have so much to teach us',
    cardForest: 'What we find when we take the long way round',
    cardStudio: 'In the studio, ideas take on new colours',
    cardCoast: 'The art of getting lost, somewhere by the sea',
    benefit1: 'Your sources, your choices.',
    benefit1Text: 'Add the websites, blogs, YouTube channels and podcasts you love to follow.',
    benefit2: 'A wall worth exploring.',
    benefit2Text: 'Browse new stories in a visual feed that invites you to pause.',
    benefit3: 'A place for later.',
    benefit3Text: 'Save the articles that catch your eye. Come back when the moment is right.',
    chapter2: '02 · AT YOUR OWN PACE',
    rhythmTitle1: 'To read, to listen.', rhythmTitle2: 'To enjoy.',
    rhythmIntro: 'Browse your headlines, spend time with an article or listen to your daily brief. A different way to discover, for every moment.',
    momentTodayTitle: 'Your day, in the headlines.',
    momentTodayText: 'Open your folders from Sources, search for an article or browse today’s edition.',
    momentSummaryTitle: 'The essentials, in a few lines.',
    momentSummaryText: 'Apple Intelligence summarises the article directly on your iPhone, so you can grasp its main ideas.',
    momentAudioTitle: 'Your day, read aloud.',
    momentAudioText: 'The day’s essentials are summarised on your iPhone, then read aloud in the voice you choose.',
    momentAudioTab: 'Listen',
    momentTodayCaption: 'Your curiosity starts here.',
    momentSummaryCaption: 'A little perspective, in a few lines.',
    momentAudioCaption: 'The day’s essentials, wherever you go.',
    aiNote: 'Summaries require a device compatible with Apple Intelligence. Apple or OpenAI voices, depending on your settings.',
    mobileDate: 'Sunday 15 November', mobileSearch: 'Articles and sources',
    mobileHeadlines: 'Top stories', mobileSources: 'Sources',
    mobileTodayStory: 'A world to discover, just around the bend.',
    mobileTodayExcerpt: 'A walk, a few detours and new ways of looking at the world.',
    mobileEssential: 'The essentials',
    mobileSummary1: 'Landscapes reveal themselves in the details: the path of water, the colours of rock, the traces left by the wind.',
    mobileSummary2: 'The article invites us to slow down and look closely. A few minutes spent looking and listening can change how we see a place.',
    mobileDailyBrief: 'Your daily brief',
    mobileAudioStory: 'What the silence of landscapes can teach us.',
    mobileAudioReady: 'Your edition is ready',
    mobilePreviewNote: 'iPhone preview · illustrated content',
    phoneSource: 'Carnet de curiosités · 5 min', phoneTitle: 'Take the time to see things differently.',
    phoneCaption: 'Your curiosity, in the palm of your hand.',
    chapterAI: '03 · ON-DEVICE INTELLIGENCE',
    intelligenceTitle: 'Intelligence,', intelligenceAccent: 'close to you.',
    intelligenceIntro: 'On Mac, iPad and iPhone, the intelligence in your device helps you make sense of your sources and find what matters.',
    intelligenceSortTitle: 'Everything finds its place.',
    intelligenceSortText: 'Apple Intelligence groups articles by topic to help you explore.',
    intelligenceSummaryTitle: 'Ideas become clearer.',
    intelligenceSummaryText: 'One article or your whole day: summaries are generated directly on your device.',
    intelligenceVoiceTitle: 'Words find their voice.',
    intelligenceVoiceText: 'Apple voices read your articles and daily brief aloud, at your pace.',
    intelligenceFrameTitle: 'The subject stays in view.',
    intelligenceFrameText: 'On iPhone, Vision detects faces and subjects to adjust the framing.',
    intelligenceNote: 'Apple Intelligence requires a compatible device. OpenAI voices are available as an option.',
    chapter4: '04 · ALWAYS WITH YOU',
    devicesTitle1: 'The same curiosity.', devicesTitle2: 'On every screen.',
    devicesIntro: 'From the palm of your hand to the big screen, find your library with iCloud.',
    macTitle: 'On Mac, see the bigger picture.',
    macText: 'Your library, folders and notes, with all the comfort of your desktop.',
    ipadTitle: 'On iPad, take your time.',
    ipadText: 'A generous wall of images and immersive reading, in portrait or landscape.',
    iphoneTitle: 'On iPhone, follow your curiosity.',
    iphoneText: 'Your articles, daily brief and podcasts, even when you only have a moment.',
    phoneCardsTitle: 'New ideas, with every page.',
    phoneHotTitle: 'The stories water tells us.',
    iphoneCardsCaption: 'Cards mode · Fur',
    iphoneClassicCaption: 'Full-screen reading',
    iphoneHotCaption: 'Hot topics · Stories that stand out',
    iphoneGalleryHint: 'Three views of your feed wall. Swipe to explore.',
    cloud: 'iCloud sync', opml: 'OPML import and export', noAccount: 'No Flux account',
    syncNote: 'Turn on sync in settings, using your iCloud account.',
    faqTitle: 'Before you go…', faqIntro: 'A question, an idea, a little hiccup?',
    supportLink: 'Contact support',
    q1: 'Do I need to understand RSS feeds?',
    a1: 'No. Add a website address and Flux looks for its feed when one is available. You can also add an RSS or Atom feed, a YouTube channel or a podcast directly.',
    q2: 'Can I bring my sources with me?',
    a2: 'Yes. Import an OPML file to bring your subscriptions over, then organise them into folders. With iCloud sync enabled, find your library on devices connected to the same account.',
    q3: 'Is artificial intelligence required?',
    a3: 'No. Following sources, reading and listening to podcasts work without enabling AI. Topic grouping and summaries use Apple Intelligence on compatible devices. Audio can use Apple voices or, optionally, OpenAI.',
    q4: 'Are articles always available in full?',
    a4: 'Flux displays the content each source makes available. When a publisher shares only an excerpt, open the article on their website to keep reading.',
    closingTitle1: 'Leave a little room', closingTitle2: 'for curiosity.',
    closingText: 'Your next discovery is waiting.',
    support: 'Support', privacy: 'Privacy',

  };

  const sidebarSource = document.querySelector('[data-wall="sources"] .app-sidebar');
  document.querySelectorAll('[data-preview-sidebar]').forEach(slot => {
    const sidebar = sidebarSource.cloneNode(true);
    const extraRows = slot.querySelector('template');
    if (extraRows) sidebar.querySelector('.sidebar-main .sidebar-row:last-child').before(extraRows.content.cloneNode(true));
    if (slot.getAttribute('aria-hidden') === 'true') sidebar.setAttribute('aria-hidden', 'true');
    sidebar.querySelectorAll('.sidebar-main .sidebar-row').forEach(row => {
      row.classList.toggle('current', row.querySelector('[data-copy]')?.dataset.copy === slot.dataset.previewSidebar);
    });
    slot.replaceWith(sidebar);
  });

  const french = Object.fromEntries(
    [...document.querySelectorAll('[data-copy]')].map(el => [el.dataset.copy, el.textContent])
  );
  Object.assign(french, {
    filmWatch: 'Lancer le film', filmReplay: 'Revoir le film',
    wallPreview: 'Un mur d’images pour suivre vos envies.',
    todayPreview: 'Votre journée, comme un journal. Sur Mac et iPad.',
    listPreview: 'Vos sources, une liste et la place de lire.',
    podcastsPreview: 'Les derniers épisodes et ceux dont vous avez commencé l’écoute.',
    momentSummaryCaption: 'Un peu de recul, en quelques lignes.',
    momentAudioCaption: 'L’essentiel du jour, où que vous soyez.'
  });

  let language = 'fr';
  let previewView = 'wall';
  const previewTabs = [...document.querySelectorAll('[data-preview-view]')];
  const previewDescription = document.querySelector('.preview-status');
  previewDescription.id = 'source-preview-description';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wordmarkReplay = document.querySelector('.wordmark-replay');
  const wordmarkLetters = [...document.querySelectorAll('.site-header .flux-wordmark-letter')];
  let wordmarkAnimations = [];

  function stopWordmarkAnimation() {
    wordmarkAnimations.forEach(animation => animation.cancel());
    wordmarkAnimations = [];
  }

  function replayWordmark() {
    stopWordmarkAnimation();
    if (reducedMotion.matches) return;
    wordmarkAnimations = wordmarkLetters.map((letter, index) => {
      const tilt = index % 2 === 0 ? -12 : 10;
      const unitsPerPixel = 694 / (letter.ownerSVGElement.getBoundingClientRect().height || 694);
      return letter.animate([
        { opacity: 0, transform: `translateY(${10 * unitsPerPixel}px) rotate(${tilt}deg) scale(.45)`, offset: 0 },
        { opacity: 1, transform: `translateY(${-4 * unitsPerPixel}px) rotate(${-tilt / 4}deg) scale(1.12)`, offset: .5 },
        { opacity: 1, transform: `translateY(${1.5 * unitsPerPixel}px) rotate(${tilt / 12}deg) scale(.96)`, offset: .72 },
        { opacity: 1, transform: `translateY(${-0.5 * unitsPerPixel}px) rotate(0deg) scale(1.02)`, offset: .87 },
        { opacity: 1, transform: 'none', offset: 1 }
      ], { duration: 500, delay: 45 + index * 110, easing: 'ease-out', fill: 'backwards' });
    });
  }

  if (wordmarkReplay && wordmarkLetters.every(letter => typeof letter.animate === 'function')) {
    wordmarkReplay.disabled = false;
    wordmarkReplay.addEventListener('click', replayWordmark);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) stopWordmarkAnimation();
    });
    window.addEventListener('pagehide', stopWordmarkAnimation);
    window.addEventListener('pageshow', event => {
      if (event.persisted) replayWordmark();
    });
    replayWordmark();
  }
  const copy = key => (language === 'en' ? english : french)[key] || french[key] || '';
  const film = document.getElementById('flux-film');
  const filmPlay = document.querySelector('.film-play');
  const filmError = document.querySelector('.film-error');
  function updateFilmCaptions() {
    for (const track of film.textTracks) {
      track.mode = track.language === language ? 'showing' : 'disabled';
    }
  }
  film.controls = false;
  filmPlay.hidden = false;
  filmPlay.addEventListener('click', async () => {
    filmError.hidden = true;
    if (film.ended) film.currentTime = 0;
    film.controls = true;
    try {
      await film.play();
      filmPlay.hidden = true;
      film.focus({ preventScroll: true });
    } catch {
      filmPlay.hidden = false;
      filmError.hidden = false;
    }
  });
  film.addEventListener('play', () => { filmPlay.hidden = true; });
  film.addEventListener('loadedmetadata', updateFilmCaptions);
  film.addEventListener('ended', () => {
    filmPlay.hidden = false;
    filmPlay.setAttribute('aria-label', copy('filmReplay'));
  });
  film.addEventListener('error', () => {
    filmError.hidden = false;
    filmPlay.hidden = false;
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) film.pause(); });
  const rhythmTabs = [...document.querySelectorAll('[data-rhythm]')];
  const rhythmCompactLayout = window.matchMedia('(max-width: 700px)');
  const rhythmCaptions = { today: 'momentTodayCaption', summary: 'momentSummaryCaption', audio: 'momentAudioCaption' };
  const rhythmDescriptions = { today: 'momentTodayText', summary: 'momentSummaryText', audio: 'momentAudioText' };
  let rhythmView = 'today';

  function updateRhythm(animate = false) {
    rhythmTabs.forEach(button => {
      const active = button.dataset.rhythm === rhythmView;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    });
    document.querySelector('.rhythm-tabs').setAttribute('aria-orientation', rhythmCompactLayout.matches ? 'horizontal' : 'vertical');
    const caption = document.querySelector('.rhythm-caption');
    caption.dataset.copy = rhythmCaptions[rhythmView];
    caption.textContent = copy(caption.dataset.copy);
    document.querySelector('.rhythm-mobile-description').textContent = copy(rhythmDescriptions[rhythmView]);
    const panel = document.getElementById('rhythm-panel-' + rhythmView);
    if (animate && !reducedMotion.matches && panel.animate) {
      panel.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
    }
  }

  rhythmCompactLayout.addEventListener('change', () => updateRhythm());
  rhythmTabs.forEach((button, index) => {
    button.addEventListener('click', () => {
      rhythmView = button.dataset.rhythm;
      updateRhythm(true);
    });
    button.addEventListener('keydown', event => {
      const nextKey = rhythmCompactLayout.matches ? 'ArrowRight' : 'ArrowDown';
      const previousKey = rhythmCompactLayout.matches ? 'ArrowLeft' : 'ArrowUp';
      let target;
      if (event.key === nextKey) target = (index + 1) % rhythmTabs.length;
      else if (event.key === previousKey) target = (index - 1 + rhythmTabs.length) % rhythmTabs.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = rhythmTabs.length - 1;
      else return;
      event.preventDefault();
      rhythmView = rhythmTabs[target].dataset.rhythm;
      rhythmTabs[target].focus();
      updateRhythm(true);
    });
  });

  function updatePreview(animate = false) {
    previewTabs.forEach(button => {
      const active = button.dataset.previewView === previewView;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      panel.hidden = !active;
      panel.setAttribute('aria-describedby', previewDescription.id);
    });
    previewDescription.dataset.copy = previewView + 'Preview';
    previewDescription.textContent = copy(previewDescription.dataset.copy);
    const panel = document.getElementById('preview-panel-' + previewView);
    if (animate && !reducedMotion.matches && panel.animate) {
      panel.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
    }
  }

  function setLanguage(value) {
    language = value === 'en' ? 'en' : 'fr';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-copy]').forEach(el => {
      const value = copy(el.dataset.copy);
      if (value) el.textContent = value;
    });
    document.querySelectorAll('[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    const isEnglish = language === 'en';
    filmPlay.setAttribute('aria-label', copy(film.ended ? 'filmReplay' : 'filmWatch'));
    film.setAttribute('aria-label', isEnglish ? 'The Flux film' : 'Le film Flux');
    document.getElementById('film').setAttribute('aria-label', isEnglish ? 'The Flux film' : 'Le film Flux');
    document.querySelector('nav').setAttribute('aria-label', isEnglish ? 'Main navigation' : 'Navigation principale');
    document.querySelector('.languages').setAttribute('aria-label', isEnglish ? 'Language' : 'Langue');
    document.querySelector('.source-filters').setAttribute('aria-label', isEnglish ? 'Explore Flux views' : 'Explorer les modes de Flux');
    document.querySelector('.rhythm-tabs').setAttribute('aria-label', isEnglish ? 'Explore iPhone features' : 'Explorer les fonctions iPhone');
    document.querySelector('.device-tabs').setAttribute('aria-label', isEnglish ? 'Choose a device' : 'Choisir un appareil');
    document.querySelectorAll('a.wordmark, .wordmark-home').forEach(link => link.setAttribute('aria-label', isEnglish ? 'Flux, home' : 'Flux, accueil'));
    wordmarkReplay?.setAttribute('aria-label', isEnglish ? 'Animate the Flux logo' : 'Animer le logo Flux');
    document.title = isEnglish ? 'Flux — A world to read. At your own pace.' : 'Flux — Un monde à lire. À votre rythme.';
    document.querySelector('meta[property="og:title"]').content = document.title;
    const description = copy('heroDescription') + ' ' + copy('availability') + '.';
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelectorAll('a[href*="support.html"], a[href*="privacy-policy.html"]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('lang', language);
      link.href = url.href;
    });
    updatePreview();
    updateRhythm();
    updateFilmCaptions();
    try { localStorage.setItem('flux-site-lang', language); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
  }

  document.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });
  previewTabs.forEach((button, index) => {
    button.addEventListener('click', () => {
      previewView = button.dataset.previewView;
      updatePreview(true);
    });
    button.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % previewTabs.length;
      else if (event.key === 'ArrowLeft') target = (index - 1 + previewTabs.length) % previewTabs.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = previewTabs.length - 1;
      else return;
      event.preventDefault();
      previewView = previewTabs[target].dataset.previewView;
      previewTabs[target].focus();
      updatePreview(true);
    });
  });

  const deviceTabs = [...document.querySelectorAll('[data-device]')];
  function selectDevice(selected) {
    deviceTabs.forEach(button => {
      const active = button === selected;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    });
    const panel = document.getElementById(selected.getAttribute('aria-controls'));
    if (!reducedMotion.matches && panel.animate) {
      panel.animate([{ opacity: .35, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 280, easing: 'ease-out' });
    }
  }
  deviceTabs.forEach((button, index) => {
    button.addEventListener('click', () => selectDevice(button));
    button.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % deviceTabs.length;
      else if (event.key === 'ArrowLeft') target = (index - 1 + deviceTabs.length) % deviceTabs.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = deviceTabs.length - 1;
      else return;
      event.preventDefault();
      deviceTabs[target].focus();
      selectDevice(deviceTabs[target]);
    });
  });

  let savedLanguage;
  try { savedLanguage = localStorage.getItem('flux-site-lang'); } catch {}
  const requestedLanguage = new URLSearchParams(location.search).get('lang') || savedLanguage || 'fr';
  setLanguage(requestedLanguage.toLowerCase().startsWith('en') ? 'en' : 'fr');
})();
