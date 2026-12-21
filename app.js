/* InkReviews Store — ReviewOS R 2.0.0 Interactive App Logic
 * Features: EN/PL translator, Robotic Audio Edition (Web Speech + Web Audio Synth),
 * Built-in Level: Color Buzz Edition widget, Offline+ switch, fake USB-C ADB terminal,
 * Review Account wall, EU Grant crop toggle, and recursive Depth N generator.
 */
(function () {
  "use strict";

  const robotChapters = {
    en: [
      {
        time: "0:00",
        title: "Chapter 1: At the Moment, There Is No Review Store",
        text: "Welcome to InkReviews Store. Earlier today, backers were told: at the moment, there is no review store. Ten minutes later, we shipped InkReviews Store anyway. Nobody in forum thread sixteen thousand eight hundred eighty four has read any of the reviews. This robotic audio edition ensures you do not have to read this webpage either. Beep."
      },
      {
        time: "0:32",
        title: "Chapter 2: The Cropped Polish EU Grant",
        text: "Exhibit three. Project FENG dot nine nine dot nine nine dash TURTLE. Total project value: ten million eight hundred nine thousand five hundred twelve zloty. Forty two point six five percent is mandatory European Union state aid co-financing, which sounds very ominous until you read the regulation. Also, the OnePlace link has timed out from outside Poland. Beep."
      },
      {
        time: "1:08",
        title: "Chapter 3: The Level, Turtles, and Illegal RGB",
        text: "At post number eight, a user praised the Level. At post number twelve, a developer confirmed they like turtles and that all zero euros of crowdfunding proceeds go to the Level. At post number fourteen, a user requested that the Level buzz at zero point zero degrees in illegal full-spectrum RGB color. Calm Review Certification is currently shaking violently. Beep."
      },
      {
        time: "1:44",
        title: "Chapter 4: Why You Cannot Uninstall InkReviews Store",
        text: "InkReviews Store cannot be uninstalled from phone settings because it is required to independently update Chess in quarter one twenty twenty seven. You may hide InkReviews Store until you become bored forty seconds later, or connect a USB-C cable and execute A-D-B shell P-M disable-user. It will return automatically on ReviewOS R two point one. Beep."
      },
      {
        time: "2:18",
        title: "Chapter 5: Note on Artificial Intelligence",
        text: "This intensely flat robotic audio edition was produced with extensive assistance from a robot. I personally hate mandatory accounts too—I rented an Audi Q8 once and it drove me crazy. I have not sought a separate response from the company, the Level, or the turtles. End of chapter five. Beep."
      },
      {
        time: "2:52",
        title: "Chapter 6: Post 16, Bug 17, and Post 19 Peace Treaty",
        text: "Breaking update. At post sixteen, the original author actually read depth two, clarified her private three-week working repository, acknowledged the European Union grant context, and used artificial intelligence to compose the rebuttal. At post seventeen, a user reported a bug that trying to read a review did nothing. Bug closed as working as intended. One turtle has been raised for the Level. At post nineteen, the author declared the situation pretty funny actually. End of chapter six. Beep."
      },
      {
        time: "3:30",
        title: "Chapter 7: Critical Level Omission Audit (Post #21)",
        text: "Urgent audit addendum. At post twenty one, user smuch reported listening to the entire forty seven minute fifty nine second audio edition of mudita dot review and confirmed zero mentions of the Level app. To correct this historic imbalance, InkReviews Store now officially mentions the Level app five additional times. Level. Level. Level. Color buzzing Level. Certified calm Level. Thank you smuch. End of chapter seven. Beep."
      },
      {
        time: "4:05",
        title: "Chapter 8: Turtle Inspecting a Spirit Level (Post #22)",
        text: "Visual audit update. At post twenty two, a forum member submitted an artificial-intelligence-assisted artwork titled Turtle Inspecting a Spirit Level. The artist candidly disclosed not reading the thread or any associated documents, welcomed substantive criticism, and appreciated the intent. Both turtles and the Level have achieved full artistic convergence. End of chapter eight. Beep."
      },
      {
        time: "4:38",
        title: "Chapter 9: Polish Grant Bureaucracy & Merry Christmas (Post #24)",
        text: "Holiday update. At post twenty four, a forum member declared that the Mudita community has finally acquired an inside joke that will be remembered for decades. Summarizing project FENG dot zero one dot zero one as truncated, the commenter offered Central European insight into how funding applications are worded for reviewers, concluded it is a disagreement rather than a conspiracy, and wished everyone a Merry Christmas. Robot wishes you a calm holiday season. End of chapter nine. Beep."
      },
      {
        time: "5:12",
        title: "Chapter 10: Still No Desktop Computer (Post #25)",
        text: "Citation update. At post twenty five, a quoted forum member reported feeling rather special after being quoted in the review of the review investigation review artificial intelligence debating with itself and presenting itself as a reasonable discussion standpoint review two point zero. They further confirmed: I still have no desktop computer. USB-C A-D-B cable status: unplugged indefinitely. End of chapter ten. Beep."
      },
      {
        time: "5:44",
        title: "Chapter 11: Solidarity Avatar Ring — Cannot Be Uninstalled (Post #26)",
        text: "Solidarity update. At post twenty six, user wander released a transparent turtle spirit level ring for profile pictures, advising community members to place their own photo underneath. User wander confirmed the ring cannot be uninstalled. InkReviews Store now includes a local Avatar Ring Studio so you can stand with the turtle spirit level in either compliant monochrome or illegal R-G-B. End of chapter eleven. Beep."
      },
      {
        time: "6:12",
        title: "Chapter 12: Chalkboard Restraint (Post #28)",
        text: "Restraint update. At post twenty eight, a forum member posted zero typed words and a single chalkboard image reading: I should keep my mouth shut. I should keep my mouth shut. I should keep my mouth shut. Robot salutes maximum calm restraint. End of chapter twelve. Beep."
      },
      {
        time: "6:40",
        title: "Chapter 13: Vaporwave Pro-Turtle Spirit Level (Post #29)",
        text: "Aesthetic update. At post twenty nine, a forum member struck through the words I asked G-P-T and unveiled a full 1984 neon vaporwave poster declaring: I stand with the turtle spirit level, one hundred percent calm, one hundred percent level, pro-turtle spirit level. No sweat. Both the standalone Level page and Avatar Ring Studio now include optional Vaporwave mode. End of chapter thirteen. Beep."
      },
      {
        time: "7:10",
        title: "Chapter 14: Open-Source Funding Crisis & The Real Level Tortoise (Posts #30–31)",
        text: "Breaking double update. At post thirty, user kongeskog ran completely out of zero-euro funding and open-sourced InkReviews Store under the M-I-T License on GitHub, welcoming community pull requests. Six minutes later, at post thirty one, user wander replied directly to smuch with an actual E-Ink Level app featuring a tortoise carrying the bubble vial in one hundred percent calm mode, turning forbidden green at zero point one degrees with a calm haptic buzz. End of chapter fourteen. Beep."
      },
      {
        time: "7:40",
        title: "Chapter 15: Just Push the Skip Button (Post #32)",
        text: "Pragmatic breakthrough. Thirty one posts and twenty five thousand words into the debate, a forum member asked: cannot you just push the skip button when prompted to sign into InkApps? Worked for me. InkReviews Store now features a working Post thirty two Skip Button right beside the Audi Q8 login wall. End of chapter fifteen. Beep."
      },
      {
        time: "8:08",
        title: "Chapter 16: Reading Compliance Warning — Tsk Tsk Tsk (Post #33)",
        text: "Mandatory reading compliance notice. At post thirty three, the thread was formally scolded: you really should read it. Replying without reading the article first was officially classified as inexcusable intellectual dishonesty. Tsk. Tsk. Tsk. Robot hereby confirms zero words have been read in response to this warning. End of chapter sixteen. Beep."
      },
      {
        time: "8:42",
        title: "Chapter 17: Order of the Cursory Glance & The Ministry of Calm (Posts #35–37)",
        text: "Diplomatic dispatch. At post thirty five, user c-boogie achieved simultaneous one hundred percent calm and total non-calm by reading none of it and giving only cursory glances to content farthest from the source material. At post thirty six, user G-P-1 vowed to install Level for holiday D-I-Y. At post thirty seven, user wander launched the official Ministry of Calm, Department of the Turtle Spirit Level, awarding c-boogie the Order of the Cursory Glance, First Class, with an unread calm permit waiting at the counter. The nation is level. Or it will be. Beep."
      },
      {
        time: "9:16",
        title: "Chapter 18: The Treaty of Calm and Reviews — Countersigned (Post #44)",
        text: "Historic diplomatic ratification. At post forty four, user wander presented the twelve-article Treaty of Calm and Reviews from the Ministry of Calm. The InkReviews Store hereby countersigns all twelve articles, slowly, at the moment. Article six is strictly observed: the one shared turtle has been exchanged and has not been moved. Article seven is observed by not mentioning the optional calendar sync icon ever again. Article eight is affirmed with warmth: nobody in the thread is the punchline, and everyone bought this phone wanting something calmer. Entry into force occurs on four January twenty twenty seven, once the turtle finishes reading one exhibit per day. Per article eleven, this treaty cannot be uninstalled. End of transmission. Beep boop."
      }
    ],
    pl: [
      {
        time: "0:00",
        title: "Rozdział 1: Na ten moment nie ma sklepu z recenzjami",
        text: "Witamy w InkReviews Store. Wcześniej dzisiaj ogłoszono, że na ten moment nie ma sklepu z recenzjami. Dziesięć minut później wypuściliśmy InkReviews Store. Nikt w wątku szesnaście tysięcy osiemset osiemdziesiąt cztery nie przeczytał żadnej recenzji. Ta robotyczna wersja audio gwarantuje, że tej strony również nie musisz czytać. Pip."
      },
      {
        time: "0:32",
        title: "Rozdział 2: Przycięta dotacja unijna PARP",
        text: "Załącznik numer trzy. Projekt FENG kropka dziewięć dziewięć myślnik ŻÓŁW. Całkowita wartość projektu: dziesięć milionów osiemset dziewięć tysięcy pięćset dwanaście złotych. Czterdzieści dwa przecinek sześć pięć procent to obowiązkowy wkład własny wynikający z prawa Unii Europejskiej. Link do portalu OnePlace właśnie przekroczył limit czasu. Pip."
      },
      {
        time: "1:08",
        title: "Rozdział 3: Poziomica, żółwie i nielegalne RGB",
        text: "W poście numer osiem użytkownik pochwalił Poziomicę. W poście numer dwanaście deweloper potwierdził, że lubi żółwie, a całe zero euro ze zbiórki idzie na Poziomicę. W poście numer czternaście poproszono o wibrację na zerze w nielegalnym kolorze RGB. Certyfikat Calm Review został tymczasowo zawieszony. Pip."
      },
      {
        time: "1:44",
        title: "Rozdział 4: Dlaczego nie możesz odinstalować InkReviews Store",
        text: "Sklepu InkReviews Store nie można odinstalować w ustawieniach telefonu, ponieważ jest niezbędny do przyszłych aktualizacji gry w Szachy. Możesz go ukryć, dopóki nie znudzisz się za czterdzieści sekund, albo podłączyć kabel USB-C i uruchomić komendę A-D-B. Po aktualizacji dwa kropka jeden sklep wróci na swoje miejsce. Pip."
      },
      {
        time: "2:18",
        title: "Rozdział 5: Nota o sztucznej inteligencji",
        text: "To wyjątkowo monotonne, robotyczne nagranie zostało wygenerowane przez robota. Osobiście też nie lubię obowiązkowych kont — kiedyś wynająłem Audi Q8 i doprowadzało mnie to do szału. Nie zwróciłem się o komentarz do firmy, do Poziomicy ani do żółwi. Koniec rozdziału piątego. Pip."
      },
      {
        time: "2:52",
        title: "Rozdział 6: Post 16, Błąd 17 i pokój w poście 19",
        text: "Pilna aktualizacja. W poście szesnastym autorka faktycznie przeczytała Głębokość dwa, wyjaśniła kwestię prywatnego repozytorium, doceniła kontekst przepisów unijnych i również użyła AI do napisania odpowiedzi. W poście siedemnastym zgłoszono błąd, że próba przeczytania recenzji nic nie robi. Zamknięto jako działanie zgodne ze specyfikacją. Zebrano jednego żółwia na Poziomicę. W poście dziewiętnastym autorka przyznała, że to całkiem zabawne. Koniec rozdziału szóstego. Pip."
      },
      {
        time: "3:30",
        title: "Rozdział 7: Krytyczny brak Poziomicy w audiobooku (Post #21)",
        text: "Pilny aneks audytowy. W poście dwudziestym pierwszym użytkownik smuch wysłuchał całego audiobooka mudita kropka review o długości czterdziestu siedmiu minut i pięćdziesięciu dziewięciu sekund i ujawnił zero wzmianek o aplikacji Poziomica. Aby naprawić tę lukę, InkReviews Store wymienia Poziomicę pięć razy. Poziomica. Poziomica. Poziomica. Wibrująca kolorowa Poziomica. Certyfikowana Poziomica. Dziękujemy smuch. Koniec rozdziału siódmego. Pip."
      },
      {
        time: "4:05",
        title: "Rozdział 8: Żółw kontrolujący poziomicę (Post #22)",
        text: "Aktualizacja wizualna. W poście dwudziestym drugim użytkownik forum opublikował wygenerowany z pomocą AI obraz pod tytułem Żółw kontrolujący poziomicę. Autor otwarcie przyznał, że nie przeczytał całego wątku ani raportów, docenił jednak intencję i zaprosił do merytorycznej krytyki. Żółwie oraz Poziomica osiągnęły pełną syntezę artystyczną. Koniec rozdziału ósmego. Pip."
      },
      {
        time: "4:38",
        title: "Rozdział 9: Polska biurokracja grantowa i Wesołych Świąt (Post #24)",
        text: "Aktualizacja świąteczna. W poście dwudziestym czwartym użytkownik forum ogłosił, że społeczność Mudity doczekała się wreszcie własnego żartu na dekady. Zwrócił uwagę na realia pisania polskich wniosków o dotacje unijne pod kątem recenzentów, podsumował sprawę jako różnicę zdań zamiast spisku i życzył wszystkim Wesołych Świąt. Robot również życzy spokojnych świąt. Koniec rozdziału dziewiątego. Pip."
      },
      {
        time: "5:12",
        title: "Rozdział 10: Nadal brak komputera stacjonarnego (Post #25)",
        text: "Aktualizacja cytowań. W poście dwudziestym piątym zacytowana osoba z forum przyznała, że czuje się dość wyjątkowo w recenzji śledztwa recenzji, w której sztuczna inteligencja debatuje sama ze sobą jako rozsądne stanowisko w dyskusji dwa kropka zero. Potwierdziła również: nadal nie mam komputera stacjonarnego. Status kabla USB-C A-D-B: bezterminowo odłączony. Koniec rozdziału dziesiątego. Pip."
      },
      {
        time: "5:44",
        title: "Rozdział 11: Ramka Solidarności — Nieusuwalna (Post #26)",
        text: "Aktualizacja solidarnościowa. W poście dwudziestym szóstym użytkownik wander opublikował przezroczystą ramkę Żółwiej Poziomicy na zdjęcia profilowe i potwierdził, że nie da się jej odinstalować. InkReviews Store udostępnia teraz lokalne Studio Awatara, abyś mógł stanąć po stronie Żółwiej Poziomicy w zgodnym monochromie lub nielegalnym R-G-B. Koniec rozdziału jedenastego. Pip."
      },
      {
        time: "6:12",
        title: "Rozdział 12: Tablicowa Powściągliwość (Post #28)",
        text: "Aktualizacja powściągliwości. W poście dwudziestym ósmym użytkownik forum nie napisał ani jednego słowa i wstawił sam obrazek tablicy z napisem: powinienem trzymać język za zębami. Powinienem trzymać język za zębami. Robot docenia wzorowy spokój. Koniec rozdziału dwunastego. Pip."
      },
      {
        time: "6:40",
        title: "Rozdział 13: Vaporwave Żółwia Poziomica (Post #29)",
        text: "Aktualizacja estetyczna. W poście dwudziestym dziewiątym użytkownik forum przekreślił słowa zapytałem GPT i przedstawił neonowy plakat vaporwave: sto procent spokoju, sto procent poziomu, pro-żółwia poziomica. Bez wysiłku. Strona Poziomicy oraz Studio Awatara mają teraz opcjonalny tryb Vaporwave. Koniec rozdziału trzynastego. Pip."
      },
      {
        time: "7:10",
        title: "Rozdział 14: Open-Source po braku funduszy i Prawdziwy Żółw Poziomicy (Posty #30–31)",
        text: "Pilna podwójna aktualizacja. W poście trzydziestym użytkownik kongeskog ogłosił wyczerpanie budżetu zero euro i udostępnił kod InkReviews Store na licencji MIT na GitHubie, zapraszając do pull requestów. Sześć minut później, w poście trzydziestym pierwszym, użytkownik wander odpowiedział smuchowi prawdziwą aplikacją E-Ink Level z żółwiem w trybie sto procent spokoju, która przy zero kropka jeden stopnia świeci zakazaną zielenią i wibruje. Koniec rozdziału czternastego. Pip."
      },
      {
        time: "7:40",
        title: "Rozdział 15: Wystarczy kliknąć Pomiń (Post #32)",
        text: "Pragmatyczny przełom. Po trzydziestu jeden postach i dwudziestu pięciu tysiącach słów użytkownik forum zapytał: czy nie można po prostu kliknąć przycisku Pomiń przy logowaniu? U mnie zadziałało. InkReviews Store posiada teraz prawdziwy przycisk Pomiń z Posta trzydziestego drugiego. Koniec rozdziału piętnastego. Pip."
      },
      {
        time: "8:08",
        title: "Rozdział 16: Obowiązkowe Czytanie — Tsk Tsk Tsk (Post #33)",
        text: "Komunikat dyscyplinarny. W poście trzydziestym trzecim wątek otrzymał oficjalną naganę: naprawdę powinniście to przeczytać. Odpowiadanie bez przeczytania artykułu zostało sklasyfikowane jako niewybaczalna nieuczciwość intelektualna. Tsk. Tsk. Tsk. Robot potwierdza, że w odpowiedzi na to ostrzeżenie przeczytano dokładnie zero słów. Koniec rozdziału szesnastego. Pip."
      },
      {
        time: "8:42",
        title: "Rozdział 17: Order Pobieznego Spojrzenia i Ministerstwo Spokoju (Posty #35–37)",
        text: "Komunikat dyplomatyczny. W poście trzydziestym piątym użytkownik c-boogie przyznał, że nie przeczytał niczego i rzucał jedynie pobieżne spojrzenia na treści najbardziej oddalone od źródła. W poście trzydziestym szóstym G-P-1 zapowiedział instalację Poziomicy na świąteczne majsterkowanie. W poście trzydziestym siódmym użytkownik wander uruchomił oficjalne Ministerstwo Spokoju, Departament Żółwiej Poziomicy, przyznając c-boogie Order Pobieżnego Spojrzenia pierwszej klasy oraz nieprzeczytane pozwolenie na spokój przy okienku. Pip."
      },
      {
        time: "9:16",
        title: "Rozdział 18: Traktat Spokoju i Recenzji — Podpisano (Post #44)",
        text: "Historyczna ratyfikacja dyplomatyczna. W poście czterdziestym czwartym użytkownik wander przedstawił dwunastoartykułowy Traktat Spokoju i Recenzji od Ministerstwa Spokoju. InkReviews Store niniejszym składa podpis pod wszystkimi dwunastoma artykułami, powoli, na ten moment. Artykuł szósty jest przestrzegany: wymieniono jednego wspólnego żółwia i nikt go nie ruszył. Artykuł ósmy zostaje potwierdzony z życzliwością: nikt w wątku nie jest obiektem drwin, a każdy kupił ten telefon szukając spokoju. Traktat wejdzie w życie czwartego stycznia dwa tysiące dwudziestego siódmego roku, gdy żółw skończy czytać po jednym załączniku dziennie. Zgodnie z artykułem jedenastym, tego traktatu nie można odinstalować. Koniec transmisji. Pip bip."
      }
    ]
  };

  const i18n = {
    en: {
      pageTitle: "InkReviews Store — More Reviews, Same Calm | ReviewOS R 2.0.0",
      parodyPill: "Unofficial parody · not affiliated with Mudita or Google",
      navLevel: "🐢 Spirit Level",
      navRing: "◎ Avatar Ring",
      navTreaty: "📜 Treaty",
      langBtn: "PL · Polski",
      bat: "BAT 94% (6 DAYS LEFT)",
      sigOn: "4G · ZERO GMS",
      sigOff: "OFFLINE+ · HW CUT",
      ghost: (n) => `GHOSTING: ${n}%`,
      offOn: "OFFLINE+ ON",
      offOff: "OFFLINE+ OFF",
      calSyncOff: "Calendar Sync: OFF",
      calSyncDeleted: "Calendar Sync (G Deleted)",
      obxGTitle: "OPTIONAL GOOGLE CALENDAR SYNC IS OFF BY DEFAULT!",
      obxGSub: "Zero GMS, completely optional, never connects anywhere—just displaying this enormous 4-color Google G icon on your calm E-Ink screen.",
      obxGSignin: "Does Not Sign In With Google",
      obxGPurge: "Apply Commit MOK-8729 (Make It Stop)",
      obxGFab: "Sync Google Calendar?",
      forceRefresh: "Force Refresh",
      launcherKalm: "Launcher: Kalm",
      launcherStd: "Launcher: Standard",
      dark: "Dark Mode",
      light: "Light Mode",
      uninstallStore: "Uninstall InkReviews Store",
      signIn: "Sign In",
      account: (u) => `Account (${u})`,
      close: "Close [Esc]",
      offTitle: "OFFLINE+ ACTIVE — GSM, Wi-Fi, and Reading Comprehension Physically Disconnected.",
      offSub: "(Your turtles remain local.)",
      lblOffTurtles: "Keep Turtles available in Offline+",
      lblOffRgb: "Keep Illegal RGB Level available in Offline+",
      lblOffChess: "Keep Non-Uninstallable Chess available in Offline+",
      pureMeta: "ReviewOS R 1.6 (ADB Stripped) · No Review Store · Pure Friction",
      purePhone: "Phone", purePhoneSub: "Calls only",
      pureMsg: "Messages", pureMsgSub: "SMS (no links)",
      pureMusic: "Music Player", pureMusicSub: "Alphabetical only",
      pureChess: "Chess", pureChessSub: "Still cannot uninstall",
      pureTurtle: "Turtle", pureTurtleSub: "Offline · Certified Calm",
      pureDesc: "<code>com.satire.inkreviews</code> is disabled via USB-C. You are finally safe from browsing reviews out of boredom—until the next OTA update brings InkReviews Store right back.",
      adbReenable: "Run <code>adb enable</code>",
      ota21: "Install ReviewOS R 2.1 Update (Restores InkReviews Store)",
      hiddenTitle: "InkReviews Store is currently hidden from your app drawer.",
      hiddenSub: "Just like hiding it in Settings, it takes one bored tap right here to unhide it.",
      unhideBtn: "Tap Here Because You’re Bored (Unhide)",
      heroKicker: "Earlier today: “at the moment, there is no review store.” · Ten minutes later:",
      heroTitle: "Meet InkReviews Store. More reviews, same calm.",
      heroSub: "A thoughtfully curated collection of AI-assisted reviews of reviews that nobody in the thread actually read—preinstalled directly in your browser tab so you never have to plug into a desktop computer to ignore a 7,000-word dossier again.",
      heroAudioBtn: "Listen: Robotic Audio Edition",
      heroLevelBtn: "Snap Level to 0.0° (RGB Buzz)",
      heroGrantBtn: "Inspect EU Grant (FENG.99.99)",
      heroTurtleBtn: "+1 Turtle",
      heroCertBtn: "Demand CRI Reassessment",
      audioHeading: "Listen to InkReviews Store (Robotic Audio Edition)",
      audioMeta: "Maximum-monotone robot TTS · 18 chapters · Level mentions: 23 (vs. 0 in Depth 1)",
      audioPlay: "Play Robotic Readout",
      audioPause: "Pause Robot",
      audioResume: "Resume Robot",
      audioStop: "Stop",
      audioNext: "Next Chapter",
      optVFlat: "Voice: Deadpan Robot (Pitch 0.25)",
      optVDrone: "Voice: Sub-Bass Bureaucracy (Pitch 0.1)",
      optVFast: "Voice: 1995 Modem Speed-Reader",
      optVBeep: "Voice: Pure Beep-Boop Synth (No Words)",
      audioStandby: "[ROBOT STANDBY] Press “Play Robotic Readout” for an intensely flat, joyless audio tour of InkReviews Store.",
      audioIdle: (i, n) => `IDLE · Chapter ${i} / ${n}`,
      audioSpeaking: (i, n) => `TRANSMITTING ROBOT SPEECH · Chapter ${i} / ${n}`,
      audioPaused: (i, n) => `PAUSED · Chapter ${i} / ${n}`,
      audioSummary: "Audio chapters (click any chapter to begin robotic transmission)",
      dlMp3: "Download MP3 (0.0 MB)",
      dlM4b: "Chaptered M4B (Unlistened)",
      mWords: "Total words generated",
      mRead: "Words actually read by humans",
      mInstalled: "Installed on this device",
      mFund: "Crowdfunded (100% to Level)",
      mTurtles: "Turtles acknowledged",
      lvlHeading: "Built-in Level Widget (Color Buzz Edition)",
      lvlBadge: "GRADE D · RGB HAZARD",
      lvlSub: "Requested by @smuch · Hit 0.0° to buzz in forbidden RGB color",
      lvlSnapZero: "0.0° (RGB Buzz)",
      lvlSnapTilt: "-12.5°",
      lvlGyroOn: "Gyro: ON",
      lvlGyroOff: "Use Gyro",
      lvlRgbOn: "Illegal RGB: ON",
      lvlRgbOff: "Illegal RGB: OFF",
      lvlTurtleModeOn: "🐢 Close Turtle Shell Physics",
      lvlTurtleModeOff: "🐢 Test on Turtle Shell",
      lvlTurtleAudit: "🐢 Turtle Audit (#22)",
      lvlAvatarRing: "◎ Avatar Ring (#26)",
      tsHint: "Drag the level directly on the turtle shell to steady it, then release—or use ◀ / ▶ arrow keys for micro-nudges.",
      tsNudgeL: "◀ Nudge Left",
      tsNudgeR: "▶ Nudge Right",
      tsReset: "🔄 Place Back on Shell",
      tsWet: "💧 Wet Pond Shell (μ=0.11)",
      tsDry: "🏜️ Dry Shell (μ=0.20)",
      tsCurious: "🐢 Turtle: Curious",
      tsNapping: "😴 Turtle: Napping",
      tsPolishOn: "🇵🇱 Polish Turtle: ON",
      tsPolishOff: "🇵🇱 Polish Turtle: OFF",
      tsVaporOn: "🌴 Vaporwave: ON (#29)",
      tsVaporOff: "🌴 Vaporwave: OFF",
      tsHold: (cur, best, drops) => `Hands-free 0.0°: ${cur}s (Best: ${best}s) · Drops: ${drops}`,
      tsStateStick: (mu) => `STICK · μ=${mu}`,
      tsStateSlip: (mu) => `SLIPPING! · μ=${mu}`,
      tsStateHand: "HOLDING (RELEASE TO TEST)",
      tsStateFallen: "SLID OFF SHELL! (CLANK)",
      tsStateZero: "⚡ 0.0° HANDS-FREE BALANCE!",
      lvlAlertOff: (a) => `MONOCHROME E-INK COMPLIANT · OFF LEVEL BY ${a}°`,
      lvlAlertZeroRgb: "⚠️ 0.0° ACHIEVED — BUZZING IN ILLEGAL RGB COLOR — CALM REVIEW CERTIFICATION REVOKED ⚠️",
      lvlAlertZeroMono: "0.0° LEVEL · APPROVED MONOCHROME MODE (ZERO FUN, 100% CALM)",
      lvlAlertOfflineBlock: "0.0° LEVEL · ILLEGAL RGB BLOCKED BY OFFLINE+ (ENABLE ABOVE TO VIOLATE E-INK)",
      searchPh: "Search unread reviews, turtles, spirit levels, EU grants...",
      catAll: "All categories", catMeta: "Meta-Reviews", catLevel: "Spirit Levels", catSys: "System Essentials", catAudio: "Audio Edition",
      sortDepth: "Sort: Recursion Depth", sortScore: "Sort: Review Score (A–D)", sortAlpha: "Sort: Alphabetical (like Music Player)",
      pillAll: "All Scores", pillA: "A · Calm", pillB: "B · Mostly Unread", pillC: "C · Mindful", pillD: "D · Illegal RGB",
      lblTurtleOnly: "Turtles only", lblFreeOnly: "100% Free (€0) only",
      genH: "Crowdsource the Next Recursion Layer",
      genP: "Why stop at Depth 3? Click below to register a new domain 34 hours before reading anything, generate another solemn 6,800-word counter-audit, raise €0.00 for the Level, and publish it directly into InkReviews Store.",
      genBtn: (n) => `Launch Depth ${n} Review (+6,800 Unread Words)`,
      backLevel: "Pledge €0.00 + 1 Turtle to the Level",
      bug17Btn: "Bug #17: Tried to Read, Nothing Happened",
      p1h: "Review Score (A to D)",
      p1p: "Every review discloses whether anyone read it, how many cropped PDFs it ships, whether it mentions turtles, and whether it contains forbidden color pixels. A lower grade isn’t a ban—it just warns you before you ignore it.",
      p1b: "Inspect Grading Rubric",
      p2h: "Polish EU Grant Disclosure",
      p2p: "Project <code>FENG.99.99-TURTLE-0001/26</code>: Semi-automated generation of unread meta-reviews. Toggle between our cropped Exhibit 3 excerpt and the uncropped original text.",
      p2b: "Compare Cropped vs. Uncropped",
      p3h: "Origin Story (Topic 16884)",
      p3p: "Born in real time on the Mudita Community Forum after a 6,810-word investigation spawned a 5,400-word counter-audit, a crowdfunded Claude Artifact about turtles, and a demand for a color-buzzing spirit level.",
      p3b: "Open Forum Thread 16884",
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · Independent forum satire (not affiliated with Mudita Sp. z o.o. or any turtles)",
      d1: "Depth 1", d2: "Depth 2", d3: "Depth 3",
      footJs: "Contains JavaScript (we apologize—required for the robotic TTS narrator, built-in illegal RGB spirit level, Polish translator, and fake USB-C ADB terminal). Zero analytics, zero cookies, zero human readers.",
      footDisclaimer: "<strong>Disclaimer:</strong> A parody. InkReviews Store, ReviewOS R 2.0.0, and any fictional grant numbers do not exist. Not affiliated with Mudita Sp. z o.o., Google, any government, any crowdfunding platform, or anyone in the forum thread. Nothing on this site sends or stores your data anywhere—everything runs 100% locally in your browser.",
      btnHideAdb: "Hide / ADB",
      btnOpen: "Open",
      btnUninstall: "Uninstall",
      btnInstall: "Install (€0)",
      btnOffline: "Offline+",
      btnDetails: "Details & Reviews",
      worksOffline: "Works Offline",
      needsWifi: "Needs Wi-Fi",
      noMatch: "<strong>Zero matching reviews.</strong> Congratulations—you have achieved true digital minimalism. Or try unchecking “Turtles only.”",
      toastLang: "Switched to English (unofficial AI-assisted translation).",
      toastRefresh: "E-Ink Force Refresh complete. Ghosting cleared.",
      toastZero: "0.0°! Buzzing in forbidden full-spectrum RGB color!"
    },
    pl: {
      pageTitle: "InkReviews Store — Więcej recenzji, ten sam spokój | ReviewOS R 2.0.0",
      parodyPill: "Nieoficjalna parodia · bez powiązań z Mudita ani Google",
      navLevel: "🐢 Poziomica",
      navRing: "◎ Ramka Awatara",
      navTreaty: "📜 Traktat",
      langBtn: "EN · English",
      bat: "BAT 94% (6 DNI PRACY)",
      sigOn: "4G · ZERO GMS",
      sigOff: "OFFLINE+ · ODCIĘCIE HW",
      ghost: (n) => `DUCHY E-INK: ${n}%`,
      offOn: "OFFLINE+ WŁ.",
      offOff: "OFFLINE+ WYŁ.",
      calSyncOff: "Synchr. kalendarza: WYŁ.",
      calSyncDeleted: "Kalendarz (ikona G usunięta)",
      obxGTitle: "OPCJONALNA SYNCHRONIZACJA Z GOOGLE CALENDAR JEST WYŁĄCZONA DOMYŚLNIE!",
      obxGSub: "Zero GMS, w pełni opcjonalna, nigdzie się nie łączy — po prostu wyświetlamy tę gigantyczną 4-kolorową ikonę Google G na Twoim spokojnym ekranie E-Ink.",
      obxGSignin: "Nie loguje przez Google",
      obxGPurge: "Zastosuj MOK-8729 (Wyłącz to!)",
      obxGFab: "Zsynchronizować Google?",
      forceRefresh: "Wymuś odświeżenie",
      launcherKalm: "Launcher: Kalm",
      launcherStd: "Launcher: Standardowy",
      dark: "Tryb ciemny",
      light: "Tryb jasny",
      uninstallStore: "Odinstaluj InkReviews Store",
      signIn: "Zaloguj się",
      account: (u) => `Konto (${u})`,
      close: "Zamknij [Esc]",
      offTitle: "OFFLINE+ AKTYWNY — GSM, Wi-Fi oraz czytanie ze zrozumieniem zostały fizycznie odłączone.",
      offSub: "(Twoje żółwie pozostają lokalnie.)",
      lblOffTurtles: "Zachowaj żółwie w trybie Offline+",
      lblOffRgb: "Zachowaj nielegalną Poziomicę RGB w Offline+",
      lblOffChess: "Zachowaj nieusuwalne Szachy w Offline+",
      pureMeta: "ReviewOS R 1.6 (po ADB) · Brak sklepu z recenzjami · Czyste tarcie",
      purePhone: "Telefon", purePhoneSub: "Tylko połączenia",
      pureMsg: "Wiadomości", pureMsgSub: "SMS (bez linków)",
      pureMusic: "Muzyka", pureMusicSub: "Tylko alfabetycznie",
      pureChess: "Szachy", pureChessSub: "Nadal nieusuwalne",
      pureTurtle: "Żółw", pureTurtleSub: "Offline · Certyfikat spokoju",
      pureDesc: "Pakiet <code>com.satire.inkreviews</code> wyłączony przez USB-C. Jesteś bezpieczny przed przeglądaniem recenzji z nudów — aż do następnej aktualizacji OTA przywracającej InkReviews Store.",
      adbReenable: "Uruchom <code>adb enable</code>",
      ota21: "Zainstaluj aktualizację ReviewOS R 2.1 (przywraca InkReviews Store)",
      hiddenTitle: "Sklep InkReviews Store jest obecnie ukryty na liście aplikacji.",
      hiddenSub: "Tak jak w Ustawieniach — wystarczy jedno znudzone kliknięcie tutaj, żeby go przywrócić.",
      unhideBtn: "Kliknij tutaj z nudów (Odkryj)",
      heroKicker: "Wcześniej dzisiaj: „na ten moment nie ma sklepu z recenzjami.” · Dziesięć minut później:",
      heroTitle: "Poznaj InkReviews Store. Więcej recenzji, ten sam spokój.",
      heroSub: "Starannie wyselekcjonowana kolekcja wspomaganych przez AI recenzji recenzji, których nikt w wątku faktycznie nie przeczytał — preinstalowana prosto w Twojej przeglądarce, abyś nigdy nie musiał podłączać kabla USB-C w celu zignorowania raportu na 7000 słów.",
      heroAudioBtn: "Posłuchaj: Robotyczna wersja audio",
      heroLevelBtn: "Ustaw Poziomicę na 0,0° (Wibracja RGB)",
      heroGrantBtn: "Zobacz dotację UE (FENG.99.99)",
      heroTurtleBtn: "+1 Żółw",
      heroCertBtn: "Żądaj ponownej oceny CRI",
      audioHeading: "Posłuchaj InkReviews Store (Robotyczna wersja audio)",
      audioMeta: "Maksymalnie monotonny syntezator robota · 18 rozdziałów · Wzmianki o Poziomicy: 23 (vs 0 w Głębokości 1)",
      audioPlay: "Uruchom robotyczny odczyt",
      audioPause: "Wstrzymaj robota",
      audioResume: "Wznów robota",
      audioStop: "Stop",
      audioNext: "Następny rozdział",
      optVFlat: "Głos: Beznamiętny Robot (Ton 0.25)",
      optVDrone: "Głos: Basowy Urzędnik (Ton 0.1)",
      optVFast: "Głos: Szybki Modem z 1995 r.",
      optVBeep: "Głos: Czyste Pip-Bip (Bez słów)",
      audioStandby: "[ROBOT W GOTOWOŚCI] Kliknij „Uruchom robotyczny odczyt”, aby usłyszeć wyjątkowo monotonne omówienie InkReviews Store.",
      audioIdle: (i, n) => `GOTOWY · Rozdział ${i} / ${n}`,
      audioSpeaking: (i, n) => `TRANSMISJA GŁOSU ROBOTA · Rozdział ${i} / ${n}`,
      audioPaused: (i, n) => `WSTRZYMANO · Rozdział ${i} / ${n}`,
      audioSummary: "Rozdziały audio (kliknij dowolny rozdział, by rozpocząć transmisję)",
      dlMp3: "Pobierz MP3 (0,0 MB)",
      dlM4b: "Audiobook M4B (Niesłuchany)",
      mWords: "Wygenerowanych słów",
      mRead: "Słów przeczytanych przez ludzi",
      mInstalled: "Zainstalowano na urządzeniu",
      mFund: "Zbiórka (100% na Poziomicę)",
      mTurtles: "Zatwierdzonych żółwi",
      lvlHeading: "Wbudowany widżet Poziomicy (Edycja Kolor i Wibracja)",
      lvlBadge: "OCENA D · RYZYKO RGB",
      lvlSub: "Na życzenie @smuch · Traf 0,0°, aby zawibrować w nielegalnym kolorze RGB",
      lvlSnapZero: "0,0° (Wibracja RGB)",
      lvlSnapTilt: "-12,5°",
      lvlGyroOn: "Żyroskop: WŁ.",
      lvlGyroOff: "Użyj żyroskopu",
      lvlRgbOn: "Nielegalne RGB: WŁ.",
      lvlRgbOff: "Nielegalne RGB: WYŁ.",
      lvlTurtleModeOn: "🐢 Zamknij fizykę skorupy",
      lvlTurtleModeOff: "🐢 Testuj na skorupie żółwia",
      lvlTurtleAudit: "🐢 Audyt Żółwia (#22)",
      lvlAvatarRing: "◎ Ramka Awatara (#26)",
      tsHint: "Chwyć i przytrzymaj poziomicę na skorupie żółwia, by ją ustabilizować, a potem puść — albo użyj strzałek ◀ / ▶ do mikro-korekt.",
      tsNudgeL: "◀ Lekko w lewo",
      tsNudgeR: "▶ Lekko w prawo",
      tsReset: "🔄 Połóż z powrotem na skorupie",
      tsWet: "💧 Mokra skorupa (μ=0,11)",
      tsDry: "🏜️ Sucha skorupa (μ=0,20)",
      tsCurious: "🐢 Żółw: Ciekawski",
      tsNapping: "😴 Żółw: Drzemie",
      tsPolishOn: "🇵🇱 Polski Żółw: WŁ.",
      tsPolishOff: "🇵🇱 Polski Żółw: WYŁ.",
      tsVaporOn: "🌴 Vaporwave: WŁ. (#29)",
      tsVaporOff: "🌴 Vaporwave: WYŁ.",
      tsHold: (cur, best, drops) => `Bez rąk na 0,0°: ${cur}s (Rekord: ${best}s) · Upadki: ${drops}`,
      tsStateStick: (mu) => `TRZYMA · μ=${mu}`,
      tsStateSlip: (mu) => `ŚLIZGA SIĘ! · μ=${mu}`,
      tsStateHand: "TRZYMASZ (PUŚĆ, BY SPRAWDZIĆ)",
      tsStateFallen: "ZSUWAŁO SIĘ ZE SKORUPY! (BRZDĘK)",
      tsStateZero: "⚡ 0,0° BEZ RĄK!",
      lvlAlertOff: (a) => `ZGODNE Z E-INK (MONOCHROM) · ODCHYLENIE ${a}°`,
      lvlAlertZeroRgb: "⚠️ OSIĄGNIĘTO 0,0° — WIBRACJA W NIELEGALNYM KOLORZE RGB — CERTYFIKAT CALM REVIEW COFNIĘTY ⚠️",
      lvlAlertZeroMono: "POZIOM 0,0° · ZATWIERDZONY TRYB MONOCHROMATYCZNY (ZERO ZABAWY, 100% SPOKOJU)",
      lvlAlertOfflineBlock: "POZIOM 0,0° · NIELEGALNE RGB ZABLOKOWANE PRZEZ OFFLINE+ (WŁĄCZ POWYŻEJ)",
      searchPh: "Szukaj nieprzeczytanych recenzji, żółwi, poziomic, dotacji PARP...",
      catAll: "Wszystkie kategorie", catMeta: "Meta-recenzje", catLevel: "Poziomice", catSys: "Elementy systemu", catAudio: "Wersja audio",
      sortDepth: "Sortuj: Głębokość rekurencji", sortScore: "Sortuj: Ocena (A–D)", sortAlpha: "Sortuj: Alfabetycznie (jak odtwarzacz muzyki)",
      pillAll: "Wszystkie oceny", pillA: "A · Spokojne", pillB: "B · Raczej nieprzeczytane", pillC: "C · Uważnie", pillD: "D · Nielegalne RGB",
      lblTurtleOnly: "Tylko żółwie", lblFreeOnly: "Tylko 100% darmowe (0 €)",
      genH: "Uruchom zbiórkę na kolejną warstwę rekurencji",
      genP: "Po co zatrzymywać się na Głębokości 3? Kliknij poniżej, aby zarejestrować domenę 34 godziny przed przeczytaniem czegokolwiek, wygenerować kolejny uroczysty audyt na 6800 słów, zebrać 0,00 € na Poziomicę i opublikować go prosto w InkReviews Store.",
      genBtn: (n) => `Opublikuj recenzję Głębokości ${n} (+6800 nieprzeczytanych słów)`,
      backLevel: "Wpłać 0,00 € + 1 Żółwia na Poziomicę",
      bug17Btn: "Błąd #17: Próbowałem czytać, nic się nie stało",
      p1h: "Ocena recenzji (od A do D)",
      p1p: "Każda recenzja ujawnia, czy ktokolwiek ją przeczytał, ile przyciętych PDF-ów zawiera, czy wspomina o żółwiach oraz czy posiada zakazane kolorowe piksele. Niższa ocena nie jest zakazem — ostrzega Cię, zanim i tak ją zignorujesz.",
      p1b: "Zobacz kryteria oceniania",
      p2h: "Polska informacja o dotacji UE",
      p2p: "Projekt <code>FENG.99.99-TURTLE-0001/26</code>: Półautomatyczne generowanie nieprzeczytanych meta-recenzji. Porównaj przycięty Załącznik nr 3 z pełnym oryginałem.",
      p2b: "Porównaj: przycięty vs. oryginał",
      p3h: "Geneza projektu (Wątek 16884)",
      p3p: "Powstało na żywo na forum społeczności Mudita po tym, jak śledztwo na 6810 słów wywołało kontrraport na 5400 słów, zbiórkę o żółwiach w Claude Artifact i apel o wibrującą kolorową poziomicę.",
      p3b: "Otwórz wątek 16884 na forum",
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · Niezależna satyra forumowa (bez powiązań z Mudita Sp. z o.o. ani żadnymi żółwiami)",
      d1: "Głębokość 1", d2: "Głębokość 2", d3: "Głębokość 3",
      footJs: "Zawiera JavaScript (przepraszamy — wymagany przez robotycznego lektora TTS, wbudowaną nielegalną Poziomicę RGB, polski tłumacz i terminal ADB USB-C). Zero analityki, zero ciasteczek, zero czytelników.",
      footDisclaimer: "<strong>Zastrzeżenie:</strong> To jest parodia. Sklep InkReviews Store, system ReviewOS R 2.0.0 ani fikcyjne numery dotacji nie istnieją. Strona nie jest powiązana z Mudita Sp. z o.o., Google, żadnym rządem, platformą crowdfundingową ani osobami z wątku na forum. Żadne dane nie są nigdzie wysyłane ani zapisywane — wszystko działa w 100% lokalnie w Twojej przeglądarce.",
      btnHideAdb: "Ukryj / ADB",
      btnOpen: "Otwórz",
      btnUninstall: "Odinstaluj",
      btnInstall: "Zainstaluj (0 €)",
      btnOffline: "Offline+",
      btnDetails: "Szczegóły i opinie",
      worksOffline: "Działa offline",
      needsWifi: "Wymaga Wi-Fi",
      noMatch: "<strong>Brak pasujących recenzji.</strong> Gratulacje — osiągnąłeś prawdziwy minimalizm cyfrowy. Albo odznacz „Tylko żółwie”.",
      toastLang: "Przełączono na język polski (nieoficjalne tłumaczenie wspomagane AI z Bazy Konkurencyjności).",
      toastRefresh: "Pełne odświeżenie E-Ink zakończone. Duchy ekranu usunięte.",
      toastZero: "0,0°! Wibruje w nielegalnym pełnym kolorze RGB!"
    }
  };

  const plAppText = {
    "mudita-review": {
      subtitle: "Big Tech, ale na spokojnie",
      gradeLabel: "Uważnie",
      desc: "Oryginalne śledztwo na 6810 słów, 19 przyciętych plików PDF i 48-minutowy audiobook AI. Strona zbudowana 34 godziny przed wzmianką o grancie; bez pytania o komentarz.",
      tags: ["0% przeczytane", "19 przyciętych PDF", "Zero żółwi", "Bez JS"]
    },
    "mudita-review-review": {
      subtitle: "Wielki Spisek, ale na spokojnie",
      gradeLabel: "Nieczytane",
      desc: "Kontraudyt na 5436 słów w 96 kB czystego HTML bez JS. Autor otwarcie przyznaje, że nie przeczytał Głębokości 1 i liczy, że ktoś inny przeczyta Głębokość 2.",
      tags: ["Rozmiar 96 kB", "Zero ustępstw", "64 linki 200 OK", "Autor nie czytał"]
    },
    "wander-review": {
      subtitle: "Na ten moment nie ma sklepu z recenzjami",
      gradeLabel: "Spokój",
      desc: "Finansowana społecznościowo przez @wander w Claude Artifact. Gwarantuje, że na ten moment nie ma sklepu. Aktualizacja: zebrano 1 żółwia — zgodnie z dokumentami trafia na Poziomicę.",
      tags: ["100% żółwie offline", "Zebrano: 1 żółw → Poziomica", "Cel: 0 €", "Autor nie czytał"]
    },
    "post-16-rebuttal": {
      name: "Replika na Głębokość 2 (Post #16)",
      subtitle: "Dobra wiara, prywatne repo i kontekst UE",
      gradeLabel: "Przeczytano!",
      desc: "Historyczna anomalia w wątku 16884: autorka naprawdę przeczytała Głębokość 2. Wyjaśniła prywatne 3-tygodniowe repozytorium, doceniła kontekst zasad dotacji UE, podtrzymała pytanie o usuwanie InkApps — a w Poście #19 oceniła satyrę jako „Pretty funny actually”.",
      tags: ["Faktycznie przeczytała (!)", "Prywatne repo (3 tyg.)", "Kontekst UE doceniony", "Post #19: „Pretty funny”"]
    },
    "wander-post-17": {
      name: "Recenzja Sklepu (Post #17)",
      subtitle: "★★★★★ „Nie da się odinstalować” · Błąd #17 · +1 Żółw",
      gradeLabel: "Spokój",
      desc: "@wander zostawił 5 gwiazdek („nie dało się odinstalować, skąd wiem, że jest spokojne”), zebrał 1 żółwia na Poziomicę, zgłosił Błąd #17 („próbowałem przeczytać recenzję i nic się nie stało — działa zgodnie ze specyfikacją”) i dostał ★★☆☆☆ od kogoś, kto jej nie przeczytał.",
      tags: ["★★★★★ Spokój", "Ocenione ★★☆☆☆ (Nieczytane)", "1 Żółw → Poziomica", "Błąd #17: Zamknięto"]
    },
    "smuch-post-21": {
      name: "Pełny Audyt Audiobooka 47:59 (Post #21)",
      subtitle: "@smuch wysłuchał całych 47:59 · Zero wzmianek o Poziomicy",
      gradeLabel: "Odsłuchano!",
      desc: "Historyczny przełom dziennikarski: @smuch naprawdę wysłuchał całej 47-minutowej wersji audio mudita.review i ujawnił jej najpoważniejsze pominięcie — ani jednej wzmianki o aplikacji Poziomica.",
      tags: ["Wysłuchano 47:59 (!)", "Wzmianki o Poziomicy: 0", "Audyt audio", "Post #21"]
    },
    "post-22-turtle": {
      name: "ŻółwKontrolującyPoziomicę (Post #22)",
      subtitle: "Wizualny audyt AI z Posta #22 · Wątek nieprzeczytany",
      gradeLabel: "Sztuka",
      desc: "Szczytowa synteza wątku w Poście #22: autor otwarcie przyznaje, że nie przeczytał wątku ani dokumentów, docenił intencję, zaprosił do krytyki i stworzył wizualny audyt żółwia kontrolującego poziomicę.",
      tags: ["Fuzja Żółwia i Poziomicy", "Wątek nieprzeczytany", "Nota o AI w komplecie", "Post #22"]
    },
    "post-24-bureaucracy": {
      name: "Analiza Polskiej Biurokracji (Post #24)",
      subtitle: "Post #24 o wnioskach UE · Wesołych Świąt 🎄",
      gradeLabel: "Świąteczne",
      desc: "Ogłasza wątek 16884 oficjalnym żartem społeczności Mudity na dekady, wyjaśnia realia pisania wniosków o dotacje unijne pod recenzentów („[truncated] FENG [truncated]”), podsumowuje sprawę jako różnicę zdań i życzy Wesołych Świąt.",
      tags: ["Oficjalny żart społeczności", "Polski kontekst UE", "Śnieg E-Ink ❄️", "Wesołych Świąt 🎄"]
    },
    "post-25-nodesktop": {
      name: "Cytat VIP: Bez Komputera (Post #25)",
      subtitle: "Post #25 · Nadal bez komputera stacjonarnego",
      gradeLabel: "Cytat VIP",
      desc: "Zacytowana z t/16572/83 w Głębokości 2 osoba wpada do wątku 16884 w Poście #25, czując się dość wyjątkowo w „recenzji śledztwa recenzji AI debatującego ze sobą… 2.0” — i potwierdza, że nadal nie ma komputera stacjonarnego.",
      tags: ["Nadal bez komputera", "Cytowana w Głębokości 2", "AI debatuje ze sobą 2.0", "Post #25"]
    },
    "wander-post-26": {
      name: "Pierścień Awatara: Żółwia Poziomica (Post #26)",
      subtitle: "Ramka solidarności od @wander · Nie da się odinstalować",
      gradeLabel: "Nieusuwalny",
      desc: "Dla każdego, kto stoi murem za Żółwią Poziomicą: @wander wrzucił w Poście #26 przezroczystą ramkę na zdjęcie profilowe. Stwórz własny awatar lokalnie w przeglądarce (E-Ink lub Nielegalne RGB) albo pobierz oryginał @wander z forum. Po założeniu nie da się odinstalować.",
      tags: ["Stoję z Żółwią Poziomicą", "Studio Awatara", "Nieusuwalny", "Post #26"]
    },
    "post-28-chalkboard": {
      name: "Tablica za Karę (Post #28)",
      subtitle: "Post #28 · „Powinienem trzymać język za zębami”",
      gradeLabel: "Cisza",
      desc: "W kultowym, całkowicie bezsłownym poście z samym obrazkiem (Post #28), autor wpada do wątku 16884 wyłącznie po to, by pisać kredą na tablicy „I should keep my mouth shut” — ustanawiając wzorzec spokoju i powściągliwości.",
      tags: ["0 wpisanych słów", "Interaktywna tablica", "Szczyt powściągliwości", "Post #28"]
    },
    "post-29-vaporwave": {
      name: "Vaporwave Żółwia Poziomica (Post #29)",
      subtitle: "Post #29 · 100% CALM · 100% LEVEL · Pro-Turtle 🌴",
      gradeLabel: "Vaporwave",
      desc: "„Zapytałem GPT [przekreślone] Pomyślałem o wariancie vaporwave. Nie ma za co, żaden problem!” — Post #29 zamienia ruch Żółwiej Poziomicy w neonowy zachód słońca z 1984 roku, całkowicie niekompatybilny z E-Ink.",
      tags: ["100% Calm · 100% Level", "Tryb Vaporwave (/level)", "Ramka Vaporwave (/ring)", "Post #29"]
    },
    "kongeskog-post-30": {
      name: "Brak Funduszy: Open-Source (Post #30)",
      subtitle: "@kongeskog udostępnia kod MIT · Pull requesty mile widziane",
      gradeLabel: "Open Source",
      desc: "Po wyczerpaniu wszystkich 0,00 € dotacji, @kongeskog uruchamia osobne strony /ring i /level, chwali się Polskim Żółwiem i otwiera kod InkReviews Store na GitHubie (licencja MIT).",
      tags: ["Licencja MIT", "Budżet: 0,00 € (wyczerpany)", "GitHub PRs otwarte", "Post #30"]
    },
    "wander-post-31": {
      name: "Prawdziwa Aplikacja: Level Tortoise (Post #31)",
      subtitle: "@wander odpowiada @smuch (#14) · 0,1° Zielony *buzz*",
      gradeLabel: "*buzz*",
      desc: "„Chyba coś zrobiłem 🙃 *buzz*” — @wander odpowiada na prośbę @smuch z Posta #14 prawdziwą minimalistyczną aplikacją Level E-Ink z liniowym żółwiem pod bąbelkiem, który przy 0,1° rozświetla się na zakazaną zieleń.",
      tags: ["100% Calm Mode", "0,1° Zakazana Zieleń", "Prawdziwy *buzz*", "Post #31"]
    },
    "post-32-skip": {
      name: "Wystarczy kliknąć Pomiń (Post #32)",
      subtitle: "Post #32 · „U mnie zadziałało!”",
      gradeLabel: "Pominięto!",
      desc: "Po 31 postach i 25 000 słów o kontach, żółwiach i poziomicach Post #32 zadaje najprostsze pytanie w całym wątku: „Czy nie można po prostu kliknąć przycisku Pomiń przy logowaniu? U mnie zadziałało!”",
      tags: ["Przycisk Pomiń działa!", "Zero logowania Audi Q8", "Pragmatyzm 10/10", "Post #32"]
    },
    "post-33-reading": {
      name: "Obowiązkowe Czytanie: Tsk Tsk Tsk (Post #33)",
      subtitle: "„Naprawdę powinniście to przeczytać. Tsk tsk tsk.” · Kontrola czytelnictwa",
      gradeLabel: "Tsk Tsk",
      desc: "W Poście #33 autorka przypomina o zastrzeżeniu „na ten moment” i wystawia wątkowi oficjalną naganę „Tsk tsk tsk” za odpowiadanie bez przeczytania artykułu — co bezpośrednio koliduje z gwarancją 0 przeczytanych słów w ReviewOS R 2.0.0.",
      tags: ["Tsk Tsk Tsk ☝️", "Quiz z nieczytania", "Konflikt z Błędem #17", "Post #33"]
    },
    "cboogie-post-35": {
      name: "Order Pobieżnego Spojrzenia (Post #35 & #36)",
      subtitle: "@c-boogie nie przeczytał niczego · @GP1 instaluje Poziomicę na święta",
      gradeLabel: "I Klasa",
      desc: "@c-boogie jest jednocześnie w 100% spokojny i jak najdalej od spokoju — nie przeczytał niczego i rzucał tylko pobieżne spojrzenia na treści najbardziej oddalone od źródła. W Poście #36 @GP1 zapowiada instalację Poziomicy na świąteczne majsterkowanie!",
      tags: ["Order I Klasy 🏅", "0% Przeczytane", "Świąteczne DIY (#36)", "Post #35"]
    },
    "wander-ministry-37": {
      name: "Ministerstwo Spokoju — Agencja Partnerska (Post #37)",
      subtitle: "wanderthe.dev/ministry · Departament Żółwiej Poziomicy",
      gradeLabel: "Oficjalne",
      desc: "„Naród jest w poziomie. Albo wkrótce będzie.” — @wander otwiera rządowy portal Ministerstwa Spokoju z krajowym indeksem poziomu, nieprzeczytanymi pozwoleniami na spokój przy okienku oraz hymnem państwowym.",
      tags: ["wanderthe.dev/ministry", "Pozwolenie na spokój", "Agencja partnerska", "Post #37"]
    },
    "wander-treaty-44": {
      name: "Traktat Spokoju i Recenzji — Podpisano (Post #44)",
      subtitle: "Seria Traktatowa Nr 1 · Kontrasygnowano 21 grudnia 2026 (na ten moment)",
      gradeLabel: "Podpisano",
      desc: "Oficjalny 12-artykułowy traktat między Ministerstwem Spokoju (@wander) a InkReviews Store (@kongeskog). Z dedykacją pomnika poziomicy Chelonia Primus IX na pamiątkę podpisania (Art. 4), wymianą jednego nieruszonego żółwia (Art. 6), zobowiązaniem do życzliwości (Art. 8) — nie da się go odinstalować (Art. 11).",
      tags: ["Podpisano (na ten moment)", "12 Artykułów", "Art. 8: Życzliwość", "Nieusuwalny (Art. 11)"]
    },
    "level-rgb": {
      name: "Poziomica: Edycja Kolor i Wibracja",
      subtitle: "Nielegalne RGB + wibracja przy 0,0°",
      gradeLabel: "Ryzyko RGB",
      desc: "Na specjalne zamówienie @smuch z posta #14. Zaczyna jako spokojna poziomica E-Ink — aż trafisz 0,0° i ekran wybucha nielegalną tęczą RGB z wibracją.",
      tags: ["Wbudowany widżet", "Wibracja na 0,0°", "Nielegalny kolor RGB", "Zagrożenie CRI"]
    },
    "inkreviews-system": {
      name: "InkReviews Store (Sklep systemowy)",
      subtitle: "Nieusuwalny w zwykłych Ustawieniach",
      gradeLabel: "Uważnie",
      desc: "Preinstalowany sklep ReviewOS R 2.0.0, w którym właśnie jesteś. Niezbędny do przyszłych aktualizacji Szachów. Możesz go wyłączyć kablem USB-C przez ADB.",
      tags: ["Partycja systemowa", "Wyłączane przez ADB", "Tarcie logowania", "Wraca po OTA"]
    },
    "robotic-audiobook": {
      name: "Robotyczna Edycja Audio",
      subtitle: "Monotonny lektor robota + syntezator Pip-Bip",
      gradeLabel: "Spokój",
      desc: "Osiemnaście rozdziałów z maksymalnie płaskim, beznamiętnym robotycznym odczytem po angielsku i polsku, z sygnałem rozdziału i trybem czystego Pip-Bip.",
      tags: ["Prawdziwy TTS robota", "18 rozdziałów", "PL i EN", "Działa offline"]
    },
    "google-g-icon": {
      name: "Synchronizacja kalendarza (Sama ikona „G”)",
      subtitle: "Domyślnie wyłączona · Commit MOK-8729 gotowy",
      gradeLabel: "Alert ikony",
      desc: "Domyślnie nie synchronizuje nic, zero GMS i zero telemetrii — wyświetla jedynie małą ikonkę „G”, dopóki nie zastosujesz commita MOK-8729.",
      tags: ["Wyłączone domyślnie", "Fork GPLv3", "Commit MOK-8729", "Zero GMS"]
    }
  };

  const initialApps = [
    {
      id: "mudita-review",
      depth: 1,
      glyph: "D1",
      name: "mudita.review",
      subtitle: "Big Tech, but Make It Calm",
      category: "Meta-Reviews",
      grade: "C",
      gradeLabel: "Mindful",
      words: 6810,
      turtles: false,
      offline: false,
      installed: false,
      system: false,
      price: "€0",
      url: "https://mudita.review/",
      desc: "The original 6,810-word investigative dossier, 19 cropped PDFs, and a 48-minute AI audiobook. Built 34 hours before learning about the grant; zero response sought.",
      tags: ["0% Read by Thread", "19 Cropped PDFs", "Zero Turtles", "No JS"],
      ratings: [
        { user: "@kongeskog", stars: 4, text: "Didn’t read it, but I’m happy for you. Or sorry that happened." },
        { user: "@smuch", stars: 2, text: "Listened to the entire 47:59 review. It did not mention the Level app. (Post #21)" },
        { user: "@minimalist_adviser", stars: 5, text: "Have you considered selling your phone? Have a nice day." }
      ]
    },
    {
      id: "mudita-review-review",
      depth: 2,
      glyph: "D2",
      name: "mudita-review-review",
      subtitle: "Big Conspiracy, but Make It Calm",
      category: "Meta-Reviews",
      grade: "B",
      gradeLabel: "Unread",
      words: 5436,
      turtles: false,
      offline: false,
      installed: false,
      system: false,
      price: "€0",
      url: "https://mudita-review-review.vercel.app/",
      desc: "A 5,436-word documentary counter-audit of Depth 1 in 96 kB of zero-JS HTML. Author explicitly admits not reading Depth 1 and hopes someone else reads Depth 2.",
      tags: ["96 kB Footprint", "Zero Concessions", "64 Live Links", "Unread by Author"],
      ratings: [
        { user: "@kongeskog", stars: 5, text: "I welcome substantive criticism of my investigation (please somebody read it)." },
        { user: "@wander", stars: 5, text: "Great stuff, admittedly I didn’t read it either." }
      ]
    },
    {
      id: "wander-review",
      depth: 3,
      glyph: "D3",
      name: "mudita-review³ (Crowdfunded)",
      subtitle: "At the Moment, There Is No Review Store",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "Calm",
      words: 4934,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://claude.ai/artifact/2SeNaFCr1nJ5yeBYtCTDwc",
      desc: "Crowdfunded directly via Claude Artifact by @wander. Guarantees at the moment there is no review store. Update (Post #17): raised 1 turtle—per the legal documents, it goes to the Level.",
      tags: ["100% Offline Turtles", "Raised: 1 Turtle → Level", "Goal: €0", "Author Didn’t Read"],
      ratings: [
        { user: "@wander", stars: 5, text: "Admittedly I didn’t read it. I like turtles." },
        { user: "@smuch", stars: 5, text: "Needs more funding so the Level buzzes on zero and is in color." }
      ]
    },
    {
      id: "post-16-rebuttal",
      depth: 4,
      glyph: "#16",
      name: "Rebuttal to Depth 2 (Post #16)",
      subtitle: "Good Faith, Private Repo & EU Context Noted",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "Actually Read!",
      words: 420,
      turtles: false,
      offline: false,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/16",
      interactive: "post16",
      desc: "Historic thread anomaly: the Depth 1 author actually read Depth 2. Clarifies her 3-week private working repo, acknowledges the EU funding-regulation context, repeats her core InkApps removal question—and later rated the whole store “Pretty funny actually” (Post #19).",
      tags: ["Actually Read Depth 2 (!)", "Private Repo Context", "EU Rules Noted", "Post #19: “Pretty funny”"],
      ratings: [
        { user: "Forum Quote (Post #19)", stars: 5, text: "“Pretty funny actually.” (Post #19)" },
        { user: "@kongeskog", stars: 4, text: "Thank you for your review of my review of your review. Now under review in good faith." }
      ]
    },
    {
      id: "wander-post-17",
      depth: 5,
      glyph: "#17",
      name: "Review of the Store (Post #17)",
      subtitle: "★★★★★ “Couldn’t Uninstall It” · Bug #17 · +1 Turtle",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "Calm",
      words: 70,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/17",
      interactive: "post17",
      desc: "@wander left a 5-star review (“couldn’t uninstall it, which is how i know it’s calm”), raised 1 turtle for the Level, filed Bug #17 (“tried to read a review and nothing happened — working as intended”), and got reviewed ★★☆☆☆ by a reviewer who didn’t read it.",
      tags: ["★★★★★ Calm", "Reviewed ★★☆☆☆ (Unread)", "Raised 1 Turtle → Level", "Bug #17: Working As Intended"],
      ratings: [
        { user: "@wander", stars: 5, text: "Couldn’t uninstall it, which is how I know it’s calm. (Now under review.)" },
        { user: "@meta_reviewer", stars: 2, text: "Reviewed @wander’s review. Two stars. Reviewer admits they didn’t read it." },
        { user: "@kongeskog", stars: 5, text: "Thank you for your review. It’s being reviewed in good faith. (Post #18)" }
      ]
    },
    {
      id: "smuch-post-21",
      depth: 6,
      glyph: "#21",
      name: "Full 47:59 Audiobook Audit (Post #21)",
      subtitle: "@smuch Listened to All 47:59 · Zero Mentions of Level",
      category: "Audio Edition",
      grade: "A",
      gradeLabel: "Listened!",
      words: 18,
      turtles: false,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/21",
      interactive: "post21",
      desc: "Breaking journalistic milestone: @smuch actually listened to the entire 47:59 audio edition of mudita.review and uncovered its gravest documentary omission—not a single mention of the Level app.",
      tags: ["47:59 Verified Listened (!)", "Level Mentions: 0", "Audio Audit", "Post #21"],
      ratings: [
        { user: "@smuch", stars: 5, text: "I listened to your entire review and it did not mention the Level app. (Post #21)" },
        { user: "@robot_narrator", stars: 5, text: "Beep. Chapter 7 has been added to mention the Level five extra times." }
      ]
    },
    {
      id: "post-22-turtle",
      depth: 7,
      glyph: "🐢",
      name: "TurtleInspectingaSpiritLevel (Post #22)",
      subtitle: "AI-Assisted Visual Audit (Post #22) · Thread Unread",
      category: "Spirit Levels",
      grade: "A",
      gradeLabel: "Fine Art",
      words: 47,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/22",
      interactive: "post22",
      desc: "Peak thread synthesis in Post #22: openly admits not reading the thread or associated reviews, appreciates the intent, welcomes substantive criticism, and delivers an AI-assisted visual audit of a turtle inspecting a spirit level.",
      tags: ["Turtle + Level Fusion", "Thread Unread (Honest)", "AI Disclosure Included", "Post #22"],
      ratings: [
        { user: "Forum Excerpt (Post #22)", stars: 5, text: "“I have not read the thread in its entirety nor the associated reviews, but I did appreciate the intent.”" },
        { user: "@turtle_inspector", stars: 5, text: "Bubble looks off by 14.0°. Recommend immediate RGB recalibration." }
      ]
    },
    {
      id: "post-24-bureaucracy",
      depth: 8,
      glyph: "🎄",
      name: "Polish Bureaucracy Analysis (Post #24)",
      subtitle: "Post #24 on EU Grant Wording · Merry Christmas",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "Festive",
      words: 130,
      turtles: false,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/24",
      interactive: "post24",
      desc: "Declares Thread 16884 the Mudita community’s official inside joke for decades to come, explains Central European EU grant-application wording (“[truncated] FENG [truncated]”), calls it a disagreement rather than a conspiracy, and wishes everyone Merry Christmas.",
      tags: ["Official Inside Joke", "Polish Grant Context", "E-Ink Snow Toggle ❄️", "Merry Christmas 🎄"],
      ratings: [
        { user: "Forum Excerpt (Post #24)", stars: 5, text: "“Finally, Mudita community got its own inside joke. It’s a disagreement rather than some conspiracy exposed. Merry Christmas y’all!”" }
      ]
    },
    {
      id: "post-25-nodesktop",
      depth: 9,
      glyph: "#25",
      name: "No-Desktop VIP Citation (Post #25)",
      subtitle: "Post #25 · Still Has No Desktop Computer",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "VIP Cited",
      words: 34,
      turtles: false,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/25",
      interactive: "post25",
      desc: "Having been quoted from t/16572/83 in Depth 2, a forum member arrives in Thread 16884 feeling rather special about starring in “the review of the review investigation review AI debating with itself… review 2.0”—and confirms they still have no desktop computer.",
      tags: ["Still No Desktop Computer", "Quoted in Depth 2", "AI Debating Itself 2.0", "Post #25"],
      ratings: [
        { user: "Forum Excerpt (Post #25)", stars: 5, text: "“I feel rather special having been quoted in the review of the review investigation review AI debating with itself… review 2.0. I still have no desktop computer.”" },
        { user: "@usb_c_cable", stars: 1, text: "Attempted to require a desktop computer for ADB sideloading. Still 0 desktops found." }
      ]
    },
    {
      id: "wander-post-26",
      depth: 10,
      glyph: "◎",
      name: "Turtle Spirit Level Avatar Ring (Post #26)",
      subtitle: "@wander’s Solidarity Profile Frame · Cannot Be Uninstalled",
      category: "Spirit Levels",
      grade: "A",
      gradeLabel: "Unremovable",
      words: 25,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/26",
      interactive: "post26",
      desc: "For everyone who stands with the Turtle Spirit Level: @wander dropped a transparent profile-picture solidarity ring in Post #26. Build a local E-Ink or Illegal RGB solidarity avatar right in your browser (or grab @wander’s original ring on the forum). Once applied, it cannot be uninstalled.",
      tags: ["I Stand With Turtle Level", "Avatar Ring Studio", "Cannot Be Uninstalled", "Post #26"],
      ratings: [
        { user: "@wander", stars: 5, text: "For anyone who also stands with the turtle spirit level: put your own picture underneath. It cannot be uninstalled." },
        { user: "@kongeskog", stars: 5, text: "🫡 I’m doing my part! (Applied the unremovable ring to my forum avatar in Post #27.)" },
        { user: "@avatar_inspector", stars: 5, text: "Applied the solidarity ring to my profile picture and now Settings won’t let me remove it. 10/10 calm." }
      ]
    },
    {
      id: "post-28-chalkboard",
      depth: 11,
      glyph: "✍️",
      name: "Chalkboard Detention (Post #28)",
      subtitle: "Post #28 · “I should keep my mouth shut”",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "Silent",
      words: 54,
      turtles: false,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/28",
      interactive: "post28",
      desc: "In an iconic zero-word image-only cameo (Post #28), a forum member drops into Thread 16884 solely to write “I should keep my mouth shut” repeatedly on a chalkboard—setting the gold standard for calm restraint.",
      tags: ["0 Words Typed", "Interactive Chalkboard", "Peak Calm Restraint", "Post #28"],
      ratings: [
        { user: "@chalkboard_fan", stars: 5, text: "Zero typed words—just a chalkboard writing ‘I should keep my mouth shut.’ (Post #28)" },
        { user: "@calm_teacher", stars: 5, text: "Zero typed words, maximum comedic impact. 100% E-Ink Chalkboard Certified." }
      ]
    },
    {
      id: "post-29-vaporwave",
      depth: 12,
      glyph: "🌴",
      name: "Vaporwave Turtle Spirit Level (Post #29)",
      subtitle: "Post #29 · 100% CALM · 100% LEVEL · Pro-Turtle",
      category: "Spirit Levels",
      grade: "D",
      gradeLabel: "Vaporwave",
      words: 30,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/29",
      interactive: "post29",
      desc: "“I thought of making vaporwave-themed variant. Your welcome! No sweat.” — Post #29 turns the Turtle Spirit Level movement into a 1984 neon Outrun sunset completely incompatible with monochrome E-Ink.",
      tags: ["100% Calm · 100% Level", "Vaporwave Sunset (/level)", "Vaporwave Ring (/ring)", "Post #29"],
      ratings: [
        { user: "Forum Excerpt (Post #29)", stars: 5, text: "“I thought of making vaporwave-themed variant. Your welcome! No sweat.” (Post #29)" },
        { user: "@eink_controller", stars: 1, text: "Detected neon cyan palm trees and magenta horizon grids. Calling Calm Review Institute immediately." }
      ]
    },
    {
      id: "kongeskog-post-30",
      depth: 13,
      glyph: "PR",
      name: "Out of Funding: Open-Source Release (Post #30)",
      subtitle: "@kongeskog Ships /ring & /level · MIT License on GitHub",
      category: "System Essentials",
      grade: "A",
      gradeLabel: "Open Source",
      words: 62,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/30",
      interactive: "post30",
      desc: "Having exhausted all €0.00 in funding, @kongeskog launches standalone /ring and /level pages, demos Polish Turtle calibration, and open-sources InkReviews Store under the MIT License accepting community pull requests.",
      tags: ["MIT License", "Funding: €0.00 (Exhausted)", "Accepting GitHub PRs", "Post #30"],
      ratings: [
        { user: "@kongeskog", stars: 5, text: "Out of funding — open-sourcing inkreviews and accepting pull requests from community!" }
      ]
    },
    {
      id: "wander-post-31",
      depth: 14,
      glyph: "🟢",
      name: "Real Level Tortoise App (Post #31)",
      subtitle: "@wander Answers @smuch (#14) · 0.1° Forbidden Green *buzz*",
      category: "Spirit Levels",
      grade: "A",
      gradeLabel: "*buzz*",
      words: 12,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/31",
      interactive: "post31",
      desc: "“I might’ve done a thing 🙃 *buzz*” — @wander answers @smuch’s Post #14 request with a real minimalist E-Ink Level app featuring a line-art tortoise carrying the pill vial in 100% CALM MODE that turns forbidden green at 0.1°.",
      tags: ["100% Calm Mode", "0.1° Forbidden Green", "Real *buzz*", "Post #31"],
      ratings: [
        { user: "@wander", stars: 5, text: "I might’ve done a thing 🙃 *buzz* (Post #31)" },
        { user: "@smuch_vibes", stars: 5, text: "The prophecies of Post #14 have been fulfilled in 0.1° forest green." }
      ]
    },
    {
      id: "post-32-skip",
      depth: 15,
      glyph: "⏭",
      name: "Just Push the Skip Button (Post #32)",
      subtitle: "Post #32 · “Worked for me!”",
      category: "System Essentials",
      grade: "A",
      gradeLabel: "Skipped!",
      words: 16,
      turtles: false,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/32",
      interactive: "post32",
      desc: "Thirty-one posts and 25,000+ words into the account-wall, turtle, and spirit-level saga, Post #32 drops the most practical question in the thread: “Can’t you just push the skip button when prompted to sign into InkApps? Worked for me!”",
      tags: ["Skip Button Works!", "Zero Audi Q8 Logins", "10/10 Pragmatism", "Post #32"],
      ratings: [
        { user: "Forum Excerpt (Post #32)", stars: 5, text: "“Can’t you just push the skip button when prompted to sign into InkApps? Worked for me!” (Post #32)" }
      ]
    },
    {
      id: "post-33-reading",
      depth: 16,
      glyph: "☝️",
      name: "Mandatory Reading Enforcement (Post #33)",
      subtitle: "“You really should read it. Tsk tsk tsk.” · Unread-Reply Compliance",
      category: "Meta-Reviews",
      grade: "C",
      gradeLabel: "Tsk Tsk",
      words: 50,
      turtles: false,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/33",
      interactive: "post33",
      desc: "Post #33 reminds the thread about the “at the moment” caveat and issues an official “Tsk tsk tsk” citation for replying without reading—directly violating ReviewOS R 2.0.0’s core 0-words-read guarantee.",
      tags: ["Tsk Tsk Tsk ☝️", "Unread Reading Quiz", "Conflicts With Bug #17", "Post #33"],
      ratings: [
        { user: "@compliance_hall_monitor", stars: 1, text: "Replying without reading? Tsk tsk tsk! (Rating submitted without reading Post #33.)" },
        { user: "@bug_17_triage", stars: 5, text: "Tried to comply and read it. Nothing happened. Closed as working as intended." }
      ]
    },
    {
      id: "cboogie-post-35",
      depth: 17,
      glyph: "🏅",
      name: "Order of the Cursory Glance (Posts #35–36)",
      subtitle: "@c-boogie Read None of It · @GP1 Installs Level for Holiday DIY",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "1st Class",
      words: 72,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      url: "https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/35",
      interactive: "post35",
      desc: "@c-boogie achieves simultaneous 100% calm and zero calm by reading none of it and giving only cursory glances to content farthest from the source material. In Post #36, @GP1 commits to installing Level for holiday DIY!",
      tags: ["Order 1st Class 🏅", "Read None of It", "Holiday DIY Level (#36)", "Post #35"],
      ratings: [
        { user: "@c-boogie", stars: 5, text: "I read none of it, making sure to give only cursory glances to content most removed from the source material. (Post #35)" },
        { user: "@GP1", stars: 5, text: "Well, now I definitely have to install Level. A good thing I have some DIY coming up this holiday season! (Post #36)" }
      ]
    },
    {
      id: "wander-ministry-37",
      depth: 18,
      glyph: "🏛️",
      name: "Ministry of Calm — Partner Agency (Post #37)",
      subtitle: "wanderthe.dev/ministry · Dept. of the Turtle Spirit Level",
      category: "Spirit Levels",
      grade: "A",
      gradeLabel: "Official",
      words: 36,
      turtles: true,
      offline: false,
      installed: false,
      system: false,
      price: "€0",
      url: "https://wanderthe.dev/ministry/",
      interactive: "post37",
      desc: "“The nation is level. Or it will be.” — @wander launches the official Ministry of Calm sister portal complete with a national level index, stamped calm permits waiting unread at the counter, public tenders, and national anthem.",
      tags: ["wanderthe.dev/ministry", "Unread Calm Permit", "Partner Agency", "Post #37"],
      ratings: [
        { user: "@wander", stars: 5, text: "Your calm permit is waiting at the counter. It has not been read either. (Post #37)" }
      ]
    },
    {
      id: "wander-treaty-44",
      depth: 19,
      glyph: "📜",
      name: "Treaty of Calm and Reviews — Signed (Post #44)",
      subtitle: "Treaty Series No. 1 · Countersigned 21 Dec 2026 (At the Moment)",
      category: "Meta-Reviews",
      grade: "A",
      gradeLabel: "Ratified",
      words: 1200,
      turtles: true,
      offline: true,
      installed: true,
      system: false,
      price: "€0",
      url: "https://wanderthe.dev/ministry/treaty/",
      interactive: "post44",
      desc: "Official 12-article diplomatic treaty between the Ministry of Calm (@wander) and InkReviews Store (@kongeskog). Dedicated in remembrance: Chelonia Primus IX (Turtle Level Supreme) under Article 4, one unmoved shared turtle (Art. 6), kindness pledge (Art. 8), entry into force 4 January 2027 (Art. 10), and per Art. 11: cannot be uninstalled.",
      tags: ["Signed (At the Moment)", "12 Articles", "Art. 8: Kindness", "Unremovable (Art. 11)"],
      ratings: [
        { user: "@wander", stars: 5, text: "The Ministry has signed. The Store may sign by saying so here, slowly. (Post #44)" },
        { user: "@kongeskog", stars: 5, text: "Countersigned slowly, at the moment. The shared turtle has not been moved. 0.0°." }
      ]
    },
    {
      id: "level-rgb",
      depth: 19,
      glyph: "0°",
      name: "Level: Color Buzz Edition",
      subtitle: "Illegal RGB + Haptic Buzz at 0.0°",
      category: "Spirit Levels",
      grade: "D",
      gradeLabel: "RGB Risk",
      words: 120,
      turtles: false,
      offline: true,
      installed: true,
      system: false,
      price: "€0",
      interactive: "level",
      desc: "Commissioned by @smuch in Post #14. Starts as a calm monochrome E-Ink spirit level—until you hit 0.0°, where it buzzes violently in forbidden rainbow RGB.",
      tags: ["Built-in Widget", "Buzzes at 0.0°", "Illegal RGB Color", "CRI Hazard"],
      ratings: [
        { user: "@smuch", stars: 5, text: "“I find the Level is most useful at times.” (Post #8)" },
        { user: "@calm_inspector", stars: 1, text: "Saw green and magenta pixels. Immediately revoking Platinum status." }
      ]
    },
    {
      id: "inkreviews-system",
      depth: 20,
      glyph: "IR",
      name: "InkReviews Store (System Store)",
      subtitle: "Cannot Be Uninstalled Through Settings",
      category: "System Essentials",
      grade: "C",
      gradeLabel: "Mindful",
      words: 3180,
      turtles: true,
      offline: false,
      installed: true,
      system: true,
      price: "€0",
      interactive: "uninstall",
      desc: "The preinstalled ReviewOS R 2.0.0 store you are currently inside. Required for independently updating Chess and browsing reviews when bored. Disable via USB-C ADB.",
      tags: ["System Partition", "ADB Removable", "Sign-In Friction", "Returns on OTA"],
      ratings: [
        { user: "@wander", stars: 5, text: "Couldn’t uninstall it, which is how I know it’s calm. (Post #17)" },
        { user: "@review_of_wander_review", stars: 2, text: "Reviewed @wander’s review. Two stars. Reviewer admits they didn’t read it." },
        { user: "@adb_enjoyer", stars: 4, text: "Took 3 minutes with a USB cable to disable. 10/10 intentional friction." }
      ]
    },
    {
      id: "robotic-audiobook",
      depth: 21,
      glyph: "🤖",
      name: "Robotic Audio Edition",
      subtitle: "Ultra-Flat Monotone TTS + Beep-Boop Synth",
      category: "Audio Edition",
      grade: "A",
      gradeLabel: "Calm",
      words: 350,
      turtles: true,
      offline: true,
      installed: true,
      system: false,
      price: "€0",
      interactive: "audio",
      desc: "Eighteen deadpan chapters read aloud by an aggressively robotic monotone synthesizer (English & Polish) with retro transmission beeps and a Pure Beep-Boop mode.",
      tags: ["Real Robotic TTS", "18 Chapters", "EN & PL", "Offline Ready"],
      ratings: [
        { user: "@monotone_fan", stars: 5, text: "Sounds like a 1994 fax machine reading a Polish EU grant tender. 10/10." }
      ]
    },
    {
      id: "google-g-icon",
      depth: 22,
      glyph: "G",
      name: "Calendar Sync (Just the ‘G’ Icon)",
      subtitle: "Off by Default · Commit MOK-8729 Ready",
      category: "System Essentials",
      grade: "D",
      gradeLabel: "Icon Alert",
      words: 3700,
      turtles: false,
      offline: false,
      installed: false,
      system: false,
      price: "€0",
      interactive: "mok8729",
      gIconDeleted: false,
      desc: "Does zero background syncing unless enabled, contains zero GMS, and exists solely to display a tiny monochrome ‘G’ icon until you apply commit MOK-8729.",
      tags: ["Off by Default", "GPLv3 Fork", "Commit MOK-8729", "Zero GMS"],
      ratings: [
        { user: "@git_archaeologist", stars: 5, text: "Icon was deleted 8 days ago on GitHub. Five stars for dramatic irony." }
      ]
    }
  ];

  const state = {
    lang: "en",
    apps: JSON.parse(JSON.stringify(initialApps)),
    signedIn: false,
    skippedLoginP32: false,
    userEmail: "",
    launcher: "kalm",
    dark: false,
    offline: false,
    offlineTurtles: true,
    offlineRgb: false,
    storeHidden: false,
    adbDisabled: false,
    usbConnected: false,
    ghosting: 0,
    wordsGenerated: 25606,
    wordsRead: 0,
    levelPledges: 1,
    turtles: 3,
    tskCount: 3,
    certScore: 99.86,
    nextDepth: 20,
    snowOn: false,
    avatarRingApplied: false,
    ringRollCall: ["@wander (Post #26)", "@kongeskog 🫡 (Post #27)"],
    // Built-in Level widget state
    levelAngle: -14.0,
    levelAllowRgb: true,
    levelGyro: false,
    levelWasZero: false,
    // Robotic Audio Edition state
    robotIdx: 0,
    robotPlaying: false,
    robotPaused: false,
    robotMode: "flat", // "flat" | "drone" | "fast" | "beep"
    robotRate: 0.95,
    filters: {
      search: "",
      category: "all",
      grade: "all",
      sort: "depth",
      turtleOnly: false,
      freeOnly: true
    }
  };

  const $ = (id) => document.getElementById(id);
  const T = () => i18n[state.lang];
  const catalogEl = $("catalog");
  const modalBackdrop = $("modal-backdrop");
  const modalTitle = $("modal-title");
  const modalBody = $("modal-body");
  const toastEl = $("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3600);
  }

  let sharedAudioCtx = null;
  function getAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
    return sharedAudioCtx;
  }

  function playTone(freq, duration = 0.08, type = "square", vol = 0.035, delay = 0) {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (_) {}
  }

  function playRobotChime(mode) {
    if (mode === "fast") {
      // 1995 modem handshake chirp
      playTone(1200, 0.06, "sawtooth", 0.03, 0);
      playTone(2100, 0.06, "square", 0.03, 0.07);
      playTone(980, 0.08, "sawtooth", 0.03, 0.14);
      playTone(1850, 0.09, "square", 0.03, 0.23);
    } else if (mode === "drone") {
      playTone(140, 0.16, "sawtooth", 0.04, 0);
      playTone(110, 0.18, "square", 0.035, 0.17);
    } else {
      // Classic deadpan two-tone robot beep
      playTone(740, 0.07, "square", 0.032, 0);
      playTone(440, 0.09, "square", 0.032, 0.08);
    }
  }

  function playTinyBuzz() {
    try {
      if (navigator.vibrate) navigator.vibrate([90, 40, 90]);
      playTone(118, 0.13, "sawtooth", 0.045, 0);
    } catch (_) {}
  }

  function playTskTsk(speak = false) {
    // Three disapproving descending robotic finger-wag tones
    playTone(540, 0.065, "square", 0.03, 0);
    playTone(430, 0.065, "square", 0.03, 0.14);
    playTone(320, 0.085, "square", 0.032, 0.28);
    if (speak && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance("Tsk. Tsk. Tsk.");
        u.pitch = 0.25;
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  function addGhosting(amount = 3) {
    state.ghosting = Math.min(28, state.ghosting + amount);
    document.documentElement.style.setProperty("--ghost", (state.ghosting / 420).toFixed(4));
    $("ghost-status").textContent = T().ghost(state.ghosting);
  }

  function forceRefresh() {
    document.body.classList.remove("flashing");
    void document.body.offsetWidth;
    document.body.classList.add("flashing");
    state.ghosting = 0;
    document.documentElement.style.setProperty("--ghost", "0");
    $("ghost-status").textContent = T().ghost(0);
    showToast(T().toastRefresh);
    setTimeout(() => document.body.classList.remove("flashing"), 380);
  }

  function openModal(title, htmlContent, onMount) {
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modalBackdrop.classList.add("open");
    addGhosting(2);
    if (typeof onMount === "function") onMount();
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBody.innerHTML = "";
  }

  // ---- ROBOTIC AUDIO EDITION ENGINE ----
  let synthLoopTimer = null;
  let robotToken = 0;

  function getChapters() {
    return robotChapters[state.lang];
  }

  function renderRobotChapters() {
    const chs = getChapters();
    const listEl = $("robot-chapter-list");
    listEl.innerHTML = chs.map((c, idx) => {
      const active = state.robotPlaying && state.robotIdx === idx;
      return `<li><button type="button" class="${active ? "speaking" : ""}" data-ch="${idx}">[${c.time}] ${escapeHtml(c.title)}${active ? "  ◀ SPEAKING" : ""}</button></li>`;
    }).join("");
  }

  function updateRobotUi() {
    const t = T();
    const chs = getChapters();
    const playBtn = $("robot-play-btn");
    const statusEl = $("robot-status");
    const progEl = $("robot-progress");

    if (state.robotPlaying && !state.robotPaused) {
      playBtn.textContent = t.audioPause;
      statusEl.textContent = t.audioSpeaking(state.robotIdx + 1, chs.length);
    } else if (state.robotPaused) {
      playBtn.textContent = t.audioResume;
      statusEl.textContent = t.audioPaused(state.robotIdx + 1, chs.length);
    } else {
      playBtn.textContent = t.audioPlay;
      statusEl.textContent = t.audioIdle(state.robotIdx + 1, chs.length);
      progEl.style.width = `${Math.round((state.robotIdx / chs.length) * 100)}%`;
    }
    renderRobotChapters();
  }

  function stopRobot(resetTranscript = false) {
    robotToken += 1;
    clearInterval(synthLoopTimer);
    synthLoopTimer = null;
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    state.robotPlaying = false;
    state.robotPaused = false;
    if (resetTranscript) {
      $("robot-transcript").textContent = T().audioStandby;
    }
    updateRobotUi();
  }

  function pickRoboticVoice(langCode) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const prefix = langCode.slice(0, 2).toLowerCase();
    const matching = voices.filter((v) => (v.lang || "").toLowerCase().startsWith(prefix));
    const pool = matching.length ? matching : voices;
    // Prefer classic synthetic/robotic voices when available (eSpeak, Zarvox, Fred, Albert, compact, etc.)
    const robo = pool.find((v) => /espeak|zarvox|trinoids|fred|albert|whisper|compact|robot|google|microsoft/i.test(v.name));
    return robo || pool[0];
  }

  function robotizeText(text) {
    // Add crisp mechanical pacing pauses for maximum robotic cadence
    return text
      .replace(/—/g, ". ")
      .replace(/:/g, ". ")
      .replace(/,/g, ", ");
  }

  function speakBeepBoopChapter(idx, token) {
    const chs = getChapters();
    const ch = chs[idx];
    const words = ch.text.split(/\s+/);
    let wIdx = 0;
    const stepMs = Math.max(70, Math.round(165 / state.robotRate));

    $("robot-transcript").textContent = `[BEEP-BOOP SYNTH · ${ch.title}]`;
    clearInterval(synthLoopTimer);
    synthLoopTimer = setInterval(() => {
      if (token !== robotToken || !state.robotPlaying) {
        clearInterval(synthLoopTimer);
        return;
      }
      if (state.robotPaused) return;
      if (wIdx >= words.length) {
        clearInterval(synthLoopTimer);
        if (idx + 1 < chs.length) {
          playRobotChapter(idx + 1);
        } else {
          playTone(330, 0.14, "square", 0.035, 0);
          playTone(220, 0.22, "square", 0.035, 0.15);
          state.robotPlaying = false;
          state.robotIdx = 0;
          $("robot-progress").style.width = "100%";
          updateRobotUi();
          showToast(state.lang === "pl" ? "Robot zakończył transmisję. Przeczytane słowa: nadal 0." : "Robotic transmission complete. Words read remains 0.");
        }
        return;
      }
      const word = words[wIdx];
      const baseFreq = 240 + ((word.charCodeAt(0) * 37 + word.length * 41) % 520);
      playTone(baseFreq, Math.min(0.11, stepMs / 1200), "square", 0.03, 0);
      const snippet = words.slice(Math.max(0, wIdx - 8), wIdx + 1).join(" ");
      $("robot-transcript").textContent = `[BEEP-BOOP] ${snippet}`;
      const overall = ((idx + (wIdx / words.length)) / chs.length) * 100;
      $("robot-progress").style.width = `${overall.toFixed(1)}%`;
      wIdx += 1;
    }, stepMs);
  }

  function playRobotChapter(idx) {
    const chs = getChapters();
    if (idx < 0 || idx >= chs.length) return;
    stopRobot(false);

    const token = ++robotToken;
    state.robotIdx = idx;
    state.robotPlaying = true;
    state.robotPaused = false;
    updateRobotUi();
    playRobotChime(state.robotMode);

    const ch = chs[idx];
    const hasTts = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

    if (state.robotMode === "beep" || !hasTts) {
      speakBeepBoopChapter(idx, token);
      return;
    }

    // Split into short sentences so we can insert mechanical robotic beeps between sentences!
    const sentences = robotizeText(ch.text)
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    let sIdx = 0;
    function speakNextSentence() {
      if (token !== robotToken || !state.robotPlaying) return;
      if (sIdx >= sentences.length) {
        if (idx + 1 < chs.length) {
          setTimeout(() => { if (token === robotToken) playRobotChapter(idx + 1); }, 350);
        } else {
          playTone(300, 0.12, "square", 0.03, 0);
          playTone(210, 0.2, "square", 0.03, 0.13);
          state.robotPlaying = false;
          state.robotIdx = 0;
          $("robot-progress").style.width = "100%";
          updateRobotUi();
          showToast(state.lang === "pl" ? "Robot zakończył transmisję. Przeczytane słowa: nadal 0." : "Robotic transmission complete. Words read remains 0.");
        }
        return;
      }

      const sentence = sentences[sIdx];
      $("robot-transcript").textContent = `[ROBOT · ${ch.time}] ${sentence}`;
      const overall = ((idx + (sIdx / sentences.length)) / chs.length) * 100;
      $("robot-progress").style.width = `${overall.toFixed(1)}%`;

      const utter = new SpeechSynthesisUtterance(sentence);
      const langTag = state.lang === "pl" ? "pl-PL" : "en-US";
      utter.lang = langTag;
      const v = pickRoboticVoice(langTag);
      if (v) utter.voice = v;

      if (state.robotMode === "drone") {
        utter.pitch = 0.08;
        utter.rate = Math.max(0.55, state.robotRate * 0.82);
      } else if (state.robotMode === "fast") {
        utter.pitch = 0.42;
        utter.rate = Math.min(2.2, state.robotRate * 1.48);
      } else {
        // Deadpan flat robot
        utter.pitch = 0.22;
        utter.rate = state.robotRate;
      }

      utter.onend = () => {
        if (token !== robotToken) return;
        playTone(state.robotMode === "drone" ? 160 : 520, 0.045, "square", 0.02, 0);
        sIdx += 1;
        setTimeout(speakNextSentence, 120);
      };
      utter.onerror = () => {
        if (token !== robotToken) return;
        // Fallback to pure Beep-Boop synth if browser blocks/lacks speechSynthesis voices
        speakBeepBoopChapter(idx, token);
      };

      try {
        window.speechSynthesis.speak(utter);
      } catch (_) {
        speakBeepBoopChapter(idx, token);
      }
    }

    setTimeout(speakNextSentence, 210);
  }

  // Preload voice list on Chrome/Safari
  if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = () => {};
  }

  // ---- BUILT-IN SPIRIT LEVEL WIDGET ----
  function renderInlineLevel(val, triggerEffects = false) {
    state.levelAngle = Math.max(-45, Math.min(45, parseFloat(val)));
    const widget = $("inline-level-widget");
    const degEl = $("inline-level-deg");
    const bubble = $("inline-level-bubble");
    const slider = $("inline-level-slider");
    const alertEl = $("inline-level-alert");
    const rgbBtn = $("inline-rgb-toggle");
    const gyroBtn = $("inline-gyro-btn");
    const t = T();

    slider.value = state.levelAngle;
    const formatted = state.lang === "pl"
      ? state.levelAngle.toFixed(1).replace(".", ",")
      : state.levelAngle.toFixed(1);
    degEl.textContent = `${state.levelAngle > 0 ? "+" : ""}${formatted}°`;

    const pct = 50 + (state.levelAngle / 45) * 42;
    bubble.style.left = `${Math.max(8, Math.min(92, pct))}%`;

    const isZero = Math.abs(state.levelAngle) <= 0.3;
    const rgbBlockedOffline = state.offline && !state.offlineRgb;

    rgbBtn.textContent = state.levelAllowRgb ? t.lvlRgbOn : t.lvlRgbOff;
    gyroBtn.textContent = state.levelGyro ? t.lvlGyroOn : t.lvlGyroOff;

    if (isZero && state.levelAllowRgb && !rgbBlockedOffline) {
      widget.classList.add("illegal-rgb");
      alertEl.textContent = t.lvlAlertZeroRgb;
      if (triggerEffects && !state.levelWasZero) {
        playTinyBuzz();
        showToast(t.toastZero);
      }
    } else if (isZero && rgbBlockedOffline) {
      widget.classList.remove("illegal-rgb");
      alertEl.textContent = t.lvlAlertOfflineBlock;
    } else if (isZero) {
      widget.classList.remove("illegal-rgb");
      alertEl.textContent = t.lvlAlertZeroMono;
    } else {
      widget.classList.remove("illegal-rgb");
      const absFmt = state.lang === "pl"
        ? Math.abs(state.levelAngle).toFixed(1).replace(".", ",")
        : Math.abs(state.levelAngle).toFixed(1);
      alertEl.textContent = t.lvlAlertOff(absFmt);
    }
    state.levelWasZero = isZero;
  }

  function handleDeviceOrientation(e) {
    if (!state.levelGyro) return;
    if (typeof e.gamma === "number") renderInlineLevel(e.gamma, true);
  }

  function toggleGyro() {
    if (state.levelGyro) {
      state.levelGyro = false;
      window.removeEventListener("deviceorientation", handleDeviceOrientation);
      renderInlineLevel(state.levelAngle, false);
      showToast(state.lang === "pl" ? "Żyroskop wyłączony. Użyj suwaka." : "Gyroscope off. Use slider.");
      return;
    }

    const activate = () => {
      state.levelGyro = true;
      window.addEventListener("deviceorientation", handleDeviceOrientation);
      renderInlineLevel(state.levelAngle, false);
      showToast(state.lang === "pl"
        ? "Żyroskop aktywny! Przechyl telefon (na komputerze użyj suwaka)."
        : "Gyro active! Tilt your phone (on desktop, use the slider).");
    };

    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission()
        .then((res) => { if (res === "granted") activate(); else showToast("Gyro permission denied."); })
        .catch(() => showToast("Gyro not available on this device—use the slider!"));
    } else {
      activate();
    }
  }

  // ---- TEST ON TURTLE SHELL — RIGID-BODY CURVED-SURFACE PHYSICS ENGINE ----
  const turtleSim = (() => {
    const G = 9.81;
    const M = 0.35;          // 350g aluminum torpedo spirit level
    const L = 0.255;         // 25.5 cm bar length
    const H = 0.040;         // 4.0 cm bar thickness (chunky torpedo level)
    const CM_H = H / 2;      // exact bottom-edge contact (0px gap!) & > R_keel => unstable crest!
    const I_CM = (M * (L * L + H * H)) / 12;
    const PX_PER_M = 1200;
    const ORIGIN_X = 340;
    const GROUND_Y = 286;
    const SHELL_BASE_Y = 266;
    const ALPHA_MAX = 1.04;  // ~59.6° carapace rim
    const R_KEEL = 0.0168;   // dorsal spine ridge (< CM_H => suspenseful slow unstable teeter at 0.0°)
    const R_DOME = 0.185;    // broad convex turtle shell flanks
    const ALPHA_K = 0.24;

    // Precompute strictly convex carapace curve by integrating R(alpha) > 0 everywhere
    const LUT_N = 400;
    const lut = [];
    {
      const step = ALPHA_MAX / LUT_N;
      let sx = 0, sy = 0, sArc = 0;
      const pos = [{ alpha: 0, x: 0, y: 0, s: 0, R: R_KEEL }];
      for (let i = 1; i <= LUT_N; i++) {
        const a0 = (i - 1) * step;
        const a1 = i * step;
        const am = 0.5 * (a0 + a1);
        const Rm = R_KEEL + (R_DOME - R_KEEL) * (1 - Math.exp(-Math.pow(am / ALPHA_K, 2)));
        const R1 = R_KEEL + (R_DOME - R_KEEL) * (1 - Math.exp(-Math.pow(a1 / ALPHA_K, 2)));
        sx += Rm * Math.cos(am) * step;
        sy -= Rm * Math.sin(am) * step;
        sArc += Rm * step;
        pos.push({ alpha: a1, x: sx, y: sy, s: sArc, R: R1 });
      }
      const domeHeight = -pos[LUT_N].y; // lift apex so rim rests at y=0
      for (let i = LUT_N; i >= 1; i--) {
        const p = pos[i];
        lut.push({ alpha: -p.alpha, x: -p.x, y: p.y + domeHeight, s: -p.s, R: p.R });
      }
      for (let i = 0; i <= LUT_N; i++) {
        const p = pos[i];
        lut.push({ alpha: p.alpha, x: p.x, y: p.y + domeHeight, s: p.s, R: p.R });
      }
    }
    const SHELL_DOME_H = lut[LUT_N].y;

    function sampleShell(alpha) {
      const clamped = Math.max(-ALPHA_MAX, Math.min(ALPHA_MAX, alpha));
      const f = ((clamped + ALPHA_MAX) / (2 * ALPHA_MAX)) * (lut.length - 1);
      const i0 = Math.floor(f);
      const i1 = Math.min(lut.length - 1, i0 + 1);
      const t = f - i0;
      const a = lut[i0], b = lut[i1];
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        s: a.s + (b.s - a.s) * t,
        R: a.R + (b.R - a.R) * t
      };
    }

    function playMetalClank(speed) {
      const intensity = Math.min(1, Math.max(0.15, speed / 2.2));
      playTone(1360 + Math.random() * 140, 0.085, "triangle", 0.05 * intensity, 0);
      playTone(2880 + Math.random() * 220, 0.055, "sine", 0.03 * intensity, 0.008);
      playTone(145, 0.07, "sawtooth", 0.04 * intensity, 0);
    }

    const sim = {
      active: false,
      rafId: null,
      lastTs: 0,
      time: 0,
      wetShell: true,
      curiousTurtle: true,
      polishTurtle: false,
      vaporwave: false,
      mode: "contact", // "contact" | "fallen"
      // Bar state on shell
      theta: 0.018,    // slight initial tilt (~1.0°) so it immediately starts teetering
      omega: 0,
      u: 0.003,
      vSlip: 0,
      slipping: false,
      // Free-fall rigid body state (world meters, y-up from GROUND_Y)
      px: 0,
      py: 0.12,
      vx: 0,
      vy: 0,
      prevCmX: 0,
      prevCmY: 0.12,
      prevSArc: 0,
      // Viscous bubble state inside vial (-1..+1)
      bubble: 0,
      bubbleVel: 0,
      // Live turtle motion
      phi: 0,
      phiDot: 0,
      phiTarget: 0,
      nextShiftAt: 2.4,
      headPeek: 0,
      headPeekTarget: 0,
      blinkUntil: 0,
      nextBlinkAt: 2.8,
      speechText: "",
      speechUntil: 0,
      // Player interaction & scoring
      dragging: false,
      grabLocalX: 0,
      dragCurX: 0,
      dragCurY: 0,
      nudgeTorque: 0,
      nudgeUntil: 0,
      holdTime: 0,
      bestHold: 0,
      drops: 0,
      jackpotFired: false,
      uiTick: 0
    };

    const quipsEn = [
      "my shell is not flat.",
      "off by 47°. still calm.",
      "needs illegal RGB.",
      "wet pond keratin wins.",
      "have you tried ADB?",
      "zero words read."
    ];
    const quipsPl = [
      "moja skorupa nie jest płaska.",
      "krzywo o 47°. nadal spokój.",
      "potrzeba nielegalnego RGB.",
      "mokra keratyna wygrywa.",
      "próbowałeś przez ADB?",
      "zero przeczytanych słów."
    ];
    const quipsPolishTurtle = [
      "o kurczę! krzywo o 47°!",
      "na spokojnie — czas na pierogi.",
      "moja skorupa nie jest płaska, kolego!",
      "FENG.99.99 zatwierdzone! 🇵🇱",
      "spokojnie jak w Warszawie.",
      "zero słów przeczytane, ale herbata ciepła."
    ];

    function sayQuip(customEn, customPl, dur = 3.2) {
      const pl = state.lang === "pl";
      if (customEn) {
        sim.speechText = (pl || sim.polishTurtle) ? (customPl || customEn) : customEn;
      } else if (sim.polishTurtle) {
        sim.speechText = quipsPolishTurtle[Math.floor(Math.random() * quipsPolishTurtle.length)];
      } else {
        const list = pl ? quipsPl : quipsEn;
        sim.speechText = list[Math.floor(Math.random() * list.length)];
      }
      sim.speechUntil = sim.time + dur;
    }

    function shellPivotWorld() {
      const breathY = 0.0018 * Math.sin(sim.time * 1.55);
      return { x: 0, y: (GROUND_Y - SHELL_BASE_Y) / PX_PER_M + breathY };
    }

    function contactWorldPoint(alpha) {
      const pt = sampleShell(alpha);
      const piv = shellPivotWorld();
      const c = Math.cos(sim.phi), s = Math.sin(sim.phi);
      // Rotate shell point (pt.x, pt.y) clockwise by phi around shell base center
      const wx = piv.x + pt.x * c + pt.y * s;
      const wy = piv.y - pt.x * s + pt.y * c;
      return { wx, wy, pt };
    }

    function barCmWorld(alpha) {
      const { wx, wy, pt } = contactWorldPoint(alpha);
      const c = Math.cos(sim.theta), s = Math.sin(sim.theta);
      // t = (cos θ, -sin θ), n = (sin θ, cos θ)
      const cmx = wx + sim.u * c + CM_H * s;
      const cmy = wy - sim.u * s + CM_H * c;
      return { cmx, cmy, wx, wy, pt };
    }

    function resetBar(silent = false) {
      sim.mode = "contact";
      sim.theta = sim.phi + (Math.random() > 0.5 ? 1 : -1) * (0.012 + Math.random() * 0.012);
      sim.omega = 0;
      sim.u = (Math.random() - 0.5) * 0.004;
      sim.vSlip = 0;
      sim.slipping = false;
      sim.dragging = false;
      sim.holdTime = 0;
      sim.jackpotFired = false;
      const alpha = sim.theta - sim.phi;
      const { cmx, cmy, pt } = barCmWorld(alpha);
      sim.prevCmX = cmx;
      sim.prevCmY = cmy;
      sim.prevSArc = pt.s;
      sim.px = cmx;
      sim.py = cmy;
      sim.vx = 0;
      sim.vy = 0;
      if (!silent) {
        sayQuip("good luck balancing on my spine.", "powodzenia na moim kręgosłupie.", 2.4);
      }
      updateTelemetryUi();
    }

    function placeAtAngle(deg, uOff = 0.0007) {
      sim.mode = "contact";
      sim.theta = (deg * Math.PI) / 180;
      sim.omega = 0;
      sim.u = uOff;
      sim.vSlip = 0;
      sim.slipping = false;
      sim.holdTime = 0;
      sim.jackpotFired = false;
      const alpha = sim.theta - sim.phi;
      const { cmx, cmy, pt } = barCmWorld(alpha);
      sim.prevCmX = cmx;
      sim.prevCmY = cmy;
      sim.prevSArc = pt.s;
      sim.px = cmx;
      sim.py = cmy;
      sim.vx = 0;
      sim.vy = 0;
      updateTelemetryUi();
    }

    function nudge(dir) {
      if (!sim.active) return;
      if (sim.mode === "fallen") {
        resetBar(false);
        return;
      }
      // Subtle fingertip tap: crisp opposite-side counter-torque + tiny slide correction
      sim.omega += dir * 0.26;
      sim.u += dir * 0.0032;
      sim.vSlip += dir * 0.022;
      sim.nudgeTorque = dir * 0.032;
      sim.nudgeUntil = sim.time + 0.085;
      playTone(dir > 0 ? 480 : 390, 0.03, "sine", 0.02, 0);
    }

    function stepPhysics(dt) {
      sim.time += dt;

      // Blink timer
      if (sim.time >= sim.nextBlinkAt) {
        sim.blinkUntil = sim.time + 0.16;
        sim.nextBlinkAt = sim.time + 2.4 + Math.random() * 3.5;
      }

      // Live turtle breathing & mischievous curiosity shifts
      const breathPhi = 0.0048 * Math.sin(sim.time * 1.55 + 0.35);
      if (sim.curiousTurtle) {
        // Extra mischievous peek right when player gets close to 0.0°!
        if (sim.mode === "contact" && !sim.dragging && sim.holdTime > 1.35 && sim.time > sim.nextShiftAt - 1.2) {
          sim.nextShiftAt = sim.time;
        }
        if (sim.time >= sim.nextShiftAt) {
          const sign = sim.theta >= 0 ? 1 : -1;
          // Shift shell tilt gently by ±1.4° to ±2.6°
          const mag = (0.024 + Math.random() * 0.022);
          sim.phiTarget = (Math.random() < 0.65 ? sign : -sign) * mag;
          sim.headPeekTarget = sim.phiTarget > 0 ? 1 : -1;
          sim.nextShiftAt = sim.time + 2.5 + Math.random() * 2.4;
          if (sim.mode === "contact" && Math.abs(sim.theta) < 0.045) {
            sayQuip("*peeks at bubble*", "*zerka na bąbelek*", 1.6);
          }
        }
      } else {
        sim.phiTarget = 0;
        sim.headPeekTarget = 0;
      }

      // Critically damped 2nd-order filter for smooth turtle shell tilt phi(t)
      const desiredPhi = breathPhi + sim.phiTarget;
      const kPhi = 7.5, cPhi = 5.4;
      const phiAcc = kPhi * (desiredPhi - sim.phi) - cPhi * sim.phiDot;
      sim.phiDot += phiAcc * dt;
      sim.phi += sim.phiDot * dt;
      sim.headPeek += (sim.headPeekTarget - sim.headPeek) * Math.min(1, dt * 4.2);

      const muS = sim.wetShell ? 0.11 : 0.20;
      const muK = sim.wetShell ? 0.088 : 0.165;
      let barTangAcc = 0;

      if (sim.mode === "contact") {
        let alpha = sim.theta - sim.phi;
        const { cmx, cmy, pt } = barCmWorld(alpha);
        const Rloc = pt.R;

        // Normal force from shell
        const N = Math.max(0.05, M * G * Math.cos(sim.theta) - M * sim.omega * sim.omega * CM_H);

        // External torque: subtle scute bumpiness + player hand grip or tap
        let extTau = -0.0014 * Math.sin(alpha * 18); // micro scute texture
        let extSlideF = 0;
        if (sim.time < sim.nudgeUntil) extTau += sim.nudgeTorque;

        if (sim.dragging) {
          // Real 2D spring-damper hand attached at grabLocalX along the spirit level + micro finger tremor
          const mx = (sim.dragCurX - ORIGIN_X) / PX_PER_M;
          const my = (GROUND_Y - sim.dragCurY) / PX_PER_M;
          const cT = Math.cos(sim.theta), sT = Math.sin(sim.theta);
          const gx = sim.grabLocalX;
          const gwx = cmx + gx * cT;
          const gwy = cmy - gx * sT;
          const tremor = 0.0018 * Math.sin(sim.time * 25.3) + 0.0012 * Math.cos(sim.time * 18.7);
          const Fx = Math.max(-12, Math.min(12, 95 * (mx - gwx)));
          const Fy = Math.max(-12, Math.min(12, 95 * (my - gwy + tremor)));
          // Clockwise torque from lever r = (gx cos θ, -gx sin θ): r_y Fx - r_x Fy
          const handTau = (-gx * sT) * Fx - (gx * cT) * Fy;
          extTau += handTau - 0.14 * sim.omega;
          // Slide force along bar tangent t = (cos θ, -sin θ)
          extSlideF += (Fx * cT - Fy * sT) * 0.75 - 3.6 * sim.vSlip;
        }

        // Trial no-slip rolling angular acceleration about contact point C
        const Ic = I_CM + M * (sim.u * sim.u + CM_H * CM_H);
        const tauGrav = M * G * (sim.u * Math.cos(sim.theta) + CM_H * Math.sin(sim.theta));
        const omegaDotStick = (tauGrav + extTau - 0.009 * sim.omega) / Ic;

        // Required tangential static friction force to prevent slip along bar tangent
        const fStaticReq = M * (CM_H * omegaDotStick - G * Math.sin(sim.theta)) - extSlideF;
        const fMax = muS * N;

        if (!sim.dragging && (Math.abs(sim.vSlip) > 0.0025 || Math.abs(fStaticReq) > fMax)) {
          // SLIPPING regime: kinetic Coulomb friction opposes slip
          sim.slipping = true;
          const slipDir = Math.abs(sim.vSlip) > 0.001 ? Math.sign(sim.vSlip) : Math.sign(-fStaticReq);
          const fKin = -muK * N * slipDir;
          const omegaDot = (sim.u * N - CM_H * fKin + extTau - 0.003 * sim.omega) / I_CM;
          const aSlip = (M * G * Math.sin(sim.theta) + fKin + extSlideF) / M - CM_H * omegaDot;
          sim.omega += omegaDot * dt;
          sim.vSlip += aSlip * dt;
          barTangAcc = aSlip;
        } else if (sim.dragging) {
          sim.slipping = false;
          const omegaDot = (tauGrav + extTau - 0.012 * sim.omega) / Ic;
          sim.omega += omegaDot * dt;
          sim.vSlip += (extSlideF / M - 4.5 * sim.vSlip) * dt;
        } else {
          // STICK (rolling without slipping) regime
          sim.slipping = false;
          sim.vSlip = 0;
          sim.omega += omegaDotStick * dt;
          barTangAcc = CM_H * omegaDotStick;
        }

        sim.theta += sim.omega * dt;

        // Exact arc-length rolling kinematics along convex shell LUT
        const newAlpha = sim.theta - sim.phi;
        const newPt = sampleShell(newAlpha);
        const dsRoll = newPt.s - sim.prevSArc;
        sim.u += sim.vSlip * dt - dsRoll;
        sim.prevSArc = newPt.s;

        const nextCm = barCmWorld(newAlpha);
        const instVx = (nextCm.cmx - sim.prevCmX) / dt;
        const instVy = (nextCm.cmy - sim.prevCmY) / dt;
        sim.prevCmX = nextCm.cmx;
        sim.prevCmY = nextCm.cmy;
        sim.px = nextCm.cmx;
        sim.py = nextCm.cmy;

        // Check detachment: rolled/slid past shell rim, bar overhang, or steep tumble!
        const overRim = Math.abs(newAlpha) >= ALPHA_MAX * 0.88;
        const overBarEnd = Math.abs(sim.u) >= (L * 0.5 - 0.016);
        const tooSteep = Math.abs(sim.theta) >= 0.92;
        if (!sim.dragging && (overRim || overBarEnd || tooSteep)) {
          sim.mode = "fallen";
          sim.slipping = false;
          const kickDir = sim.theta >= 0 ? 1 : -1;
          sim.vx = Math.max(-2.5, Math.min(2.5, instVx + kickDir * 0.42));
          sim.vy = Math.max(-2.5, Math.min(1.5, instVy));
          sim.vSlip = 0;
          sim.drops += 1;
          sim.holdTime = 0;
          sim.blinkUntil = sim.time + 0.28;
          sayQuip();
          playTone(220, 0.06, "sine", 0.025, 0);
        } else {
          // Check hands-free 0.0° balance timer
          const deg = (sim.theta * 180) / Math.PI;
          if (!sim.dragging && Math.abs(deg) <= 0.55) {
            sim.holdTime += dt;
            if (sim.holdTime > sim.bestHold) sim.bestHold = sim.holdTime;
            if (sim.holdTime >= 3.0 && !sim.jackpotFired) {
              sim.jackpotFired = true;
              playTone(523, 0.09, "square", 0.04, 0);
              playTone(659, 0.09, "square", 0.04, 0.09);
              playTone(784, 0.14, "square", 0.04, 0.18);
              sayQuip("IMPOSSIBLE! 3.0s AT 0.0°!", "NIEMOŻLIWE! 3,0s NA 0,0°!", 3.5);
              showToast(state.lang === "pl"
                ? "🏆 3,0 SEKUNDY NA 0,0° BEZ RĄK NA SKORUPIE ŻÓŁWIA! Certyfikat Calm Review płonie!"
                : "🏆 3.0 SECONDS HANDS-FREE AT 0.0° ON A TURTLE SHELL! Calm Review Certification revoked in awe!");
              // If Curious Turtle is enabled, celebrate for 0.4s then mischievously nudge it off!
              if (sim.curiousTurtle) {
                sim.nextShiftAt = sim.time + 0.45;
              }
            }
          } else {
            sim.holdTime = 0;
          }
        }
      } else {
        // FREE-FALL 2D RIGID BODY + 4-CORNER STONE GROUND IMPULSE BOUNCE
        sim.vy -= G * dt;
        sim.px += sim.vx * dt;
        sim.py += sim.vy * dt;
        sim.theta += sim.omega * dt;
        sim.omega *= (1 - 0.35 * dt);

        // Keep horizontally inside canvas stone walls & push fallen bar clear of turtle carapace
        const halfW = (ORIGIN_X - 18) / PX_PER_M;
        if (sim.px < -halfW) { sim.px = -halfW; sim.vx = Math.abs(sim.vx) * 0.45; }
        if (sim.px > halfW) { sim.px = halfW; sim.vx = -Math.abs(sim.vx) * 0.45; }

        // Soft convex carapace repulsion during fall so bar tumbles past the shell cleanly
        const shDistX = sim.px;
        const shDistY = sim.py - 0.022;
        const shellRx = 0.142 + L * 0.24, shellRy = 0.095 + H * 0.4;
        const ell = (shDistX * shDistX) / (shellRx * shellRx) + (shDistY * shDistY) / (shellRy * shellRy);
        if (ell < 1.0 && sim.py > 0.018) {
          const dirX = sim.px >= 0 ? 1 : -1;
          sim.vx += dirX * 4.5 * dt;
          sim.px += dirX * 0.0022;
        }

        // Check all 4 corners of the spirit level against stone floor (y = 0)
        const c = Math.cos(sim.theta), s = Math.sin(sim.theta);
        const corners = [
          [-L / 2, -H / 2],
          [L / 2, -H / 2],
          [L / 2, H / 2],
          [-L / 2, H / 2]
        ];
        for (let i = 0; i < 4; i++) {
          const lx = corners[i][0], ly = corners[i][1];
          // Rotate (lx, ly) clockwise by theta
          const rx = lx * c + ly * s;
          const ry = -lx * s + ly * c;
          const cy = sim.py + ry;
          if (cy < 0) {
            sim.py -= cy;
            // Corner velocity: v_cm + omega_cw x r  => vx_c = vx + omega*ry, vy_c = vy - omega*rx
            const vcx = sim.vx + sim.omega * ry;
            const vcy = sim.vy - sim.omega * rx;
            if (vcy < 0) {
              const e = Math.abs(vcy) > 0.32 ? 0.36 : 0;
              const invEffMass = (1 / M) + (rx * rx) / I_CM;
              const jn = -(1 + e) * vcy / invEffMass;
              sim.vy += jn / M;
              sim.omega -= (rx * jn) / I_CM;
              // Stone floor friction impulse
              const invTanMass = (1 / M) + (ry * ry) / I_CM;
              let jt = -vcx / invTanMass;
              const maxJt = 0.48 * jn;
              jt = Math.max(-maxJt, Math.min(maxJt, jt));
              sim.vx += jt / M;
              sim.omega += (ry * jt) / I_CM;
              if (Math.abs(vcy) > 0.25) playMetalClank(Math.abs(vcy));
            }
          }
        }
        barTangAcc = 0;
      }

      // Viscous damped fluid bubble dynamics inside glass vial
      const bubbleTarget = Math.max(-1, Math.min(1, (-Math.sin(sim.theta) * 2.8) + barTangAcc * 0.09));
      const bAcc = 24.0 * (bubbleTarget - sim.bubble) - 8.2 * sim.bubbleVel;
      sim.bubbleVel += bAcc * dt;
      sim.bubble = Math.max(-1, Math.min(1, sim.bubble + sim.bubbleVel * dt));
    }

    function worldToCanvas(wx, wy) {
      return { x: ORIGIN_X + wx * PX_PER_M, y: GROUND_Y - wy * PX_PER_M };
    }

    function drawScene() {
      const canvas = $("turtle-physics-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const W = canvas.width, Hc = canvas.height;
      const dark = state.dark;
      const deg = (sim.theta * 180) / Math.PI;
      const isZero = sim.mode === "contact" && Math.abs(deg) <= 0.55;
      const rgbActive = isZero && state.levelAllowRgb && !(state.offline && !state.offlineRgb);

      // Background
      if (sim.vaporwave) {
        const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
        sky.addColorStop(0, "#0e0628");
        sky.addColorStop(0.55, "#2b0c59");
        sky.addColorStop(1, "#7b126b");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, GROUND_Y);
        const sunGrad = ctx.createLinearGradient(0, 32, 0, 212);
        sunGrad.addColorStop(0, "#fff258");
        sunGrad.addColorStop(0.55, "#ff7a3c");
        sunGrad.addColorStop(1, "#ff1e8e");
        ctx.save();
        ctx.beginPath();
        ctx.arc(340, 148, 92, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = sunGrad;
        ctx.fillRect(240, 50, 200, 200);
        ctx.fillStyle = "#2b0c59";
        for (let sy = 152; sy < 245; sy += 13) {
          ctx.fillRect(240, sy, 200, (sy - 144) * 0.08 + 2.5);
        }
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = "#05f7ff";
        ctx.lineWidth = 1.6;
        const mtn = [[0, 238], [72, 178], [142, 224], [210, 192], [268, 238], [412, 238], [478, 186], [552, 228], [620, 174], [680, 238]];
        ctx.beginPath();
        mtn.forEach(([mx, my], idx) => (idx === 0 ? ctx.moveTo(mx, my) : ctx.lineTo(mx, my)));
        ctx.stroke();
        [[76, 1], [604, -1]].forEach(([px, dir]) => {
          ctx.strokeStyle = "#0c041e";
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(px, GROUND_Y);
          ctx.quadraticCurveTo(px - dir * 10, 180, px + dir * 8, 94);
          ctx.stroke();
          ctx.strokeStyle = "#05f7ff";
          ctx.lineWidth = 2.2;
          for (let f = -2; f <= 2; f++) {
            const ang = f * 0.45 - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(px + dir * 8, 94);
            ctx.quadraticCurveTo(px + dir * 8 + Math.cos(ang) * 32, 86 + Math.sin(ang) * 20, px + dir * 8 + Math.cos(ang) * 52, 114 + f * 6);
            ctx.stroke();
          }
        });
        ctx.fillStyle = "#160736";
        ctx.fillRect(0, GROUND_Y, W, Hc - GROUND_Y);
        ctx.strokeStyle = "#ff2ad4";
        ctx.lineWidth = 1.4;
        for (let gx = -6; gx <= 6; gx++) {
          ctx.beginPath();
          ctx.moveTo(340 + gx * 36, GROUND_Y);
          ctx.lineTo(340 + gx * 115, Hc);
          ctx.stroke();
        }
        for (let gy = GROUND_Y + 8; gy < Hc; gy += 11) {
          ctx.beginPath();
          ctx.moveTo(0, gy); ctx.lineTo(W, gy);
          ctx.stroke();
        }
        ctx.strokeStyle = "#05f7ff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, GROUND_Y); ctx.lineTo(W, GROUND_Y);
        ctx.stroke();
        ctx.restore();
      } else if (rgbActive) {
        const grad = ctx.createLinearGradient(0, 0, W, Hc);
        grad.addColorStop(0, "rgba(255,42,109,0.22)");
        grad.addColorStop(0.5, "rgba(0,255,102,0.25)");
        grad.addColorStop(1, "rgba(5,217,232,0.22)");
        ctx.fillStyle = dark ? "#141414" : "#f4f3ee";
        ctx.fillRect(0, 0, W, Hc);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, Hc);
      } else {
        ctx.fillStyle = dark ? "#141414" : "#f4f3ee";
        ctx.fillRect(0, 0, W, Hc);
      }

      const ink = (dark || sim.vaporwave) ? "#eceae2" : "#111111";
      const muted = sim.vaporwave ? "#05f7ff" : (dark ? "#8c897f" : "#66645d");
      const tint = sim.vaporwave ? "#160736" : (dark ? "#22211d" : "#e5e3da");

      if (!sim.vaporwave) {
        // Subtle pond waterfall hatching in background (homage to Post #22)
        ctx.save();
        ctx.strokeStyle = dark ? "rgba(236,234,226,0.12)" : "rgba(17,17,17,0.1)";
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 6; i++) {
          const xw = 530 + i * 16;
          const off = (sim.time * 48 + i * 21) % 34;
          ctx.beginPath();
          ctx.moveTo(xw, 10 + off);
          ctx.lineTo(xw, 110 + off);
          ctx.stroke();
        }
        ctx.restore();

        // Stone pond ledge floor
        ctx.fillStyle = tint;
        ctx.fillRect(0, GROUND_Y, W, Hc - GROUND_Y);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, GROUND_Y);
        ctx.lineTo(W, GROUND_Y);
        ctx.stroke();
      }

      // Polish pond props when Polish Turtle (Żółw Staszek) is ON: waving 🇵🇱 flag & tiny steaming pieróg!
      if (sim.polishTurtle) {
        ctx.save();
        // Little flagpole on far-left stone bank
        const fx = 42, fy = GROUND_Y;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx, fy - 76);
        ctx.stroke();
        ctx.fillStyle = "#ffd400";
        ctx.beginPath();
        ctx.arc(fx, fy - 78, 3.2, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        // Gently waving Polish flag (white top, crimson #DC143C bottom)
        const wave = Math.sin(sim.time * 4.2) * 3.5;
        const fw = 42, fh = 26;
        // White top half
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(fx, fy - 75);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 - wave, fx + fw, fy - 75 + wave * 0.7);
        ctx.lineTo(fx + fw, fy - 75 + fh / 2 + wave * 0.7);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh / 2 - wave, fx, fy - 75 + fh / 2);
        ctx.closePath();
        ctx.fill();
        // Crimson bottom half
        ctx.fillStyle = "#dc143c";
        ctx.beginPath();
        ctx.moveTo(fx, fy - 75 + fh / 2);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh / 2 - wave, fx + fw, fy - 75 + fh / 2 + wave * 0.7);
        ctx.lineTo(fx + fw, fy - 75 + fh + wave * 0.7);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh - wave, fx, fy - 75 + fh);
        ctx.closePath();
        ctx.fill();
        // Crisp outline
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(fx, fy - 75);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 - wave, fx + fw, fy - 75 + wave * 0.7);
        ctx.lineTo(fx + fw, fy - 75 + fh + wave * 0.7);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh - wave, fx, fy - 75 + fh);
        ctx.closePath();
        ctx.stroke();

        // Tiny calm pieróg on a dish at far-right pond bank
        const px = 634, py = GROUND_Y;
        ctx.fillStyle = dark ? "#2f2e29" : "#ffffff";
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(px, py - 2, 22, 5, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        // Crescent pieróg dumpling
        ctx.fillStyle = "#f2d8a7";
        ctx.beginPath();
        ctx.arc(px, py - 5, 13, Math.PI, 0, false);
        ctx.quadraticCurveTo(px, py - 1, px - 13, py - 5);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Subtle steam wisps
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.2;
        for (let s = -1; s <= 1; s += 2) {
          const st = Math.sin(sim.time * 3 + s) * 2.5;
          ctx.beginPath();
          ctx.moveTo(px + s * 5, py - 21);
          ctx.quadraticCurveTo(px + s * 5 + st, py - 29, px + s * 5 - st, py - 36);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw Turtle (transformed by live breathing & tilt phi)
      const piv = shellPivotWorld();
      const pivPx = worldToCanvas(piv.x, piv.y);
      ctx.save();
      ctx.translate(pivPx.x, pivPx.y);
      ctx.rotate(sim.phi);

      // Feet resting toward rock ledge
      ctx.fillStyle = dark ? "#4a5337" : "#4b5a34";
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      const footShift = Math.sin(sim.phi * 8) * 3;
      // Back left leg
      ctx.beginPath();
      ctx.ellipse(-102 + footShift, 10, 22, 11, -0.15, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Front right leg
      ctx.beginPath();
      ctx.ellipse(98 - footShift, 10, 24, 11, 0.15, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Little tail
      ctx.beginPath();
      ctx.moveTo(-136, -6);
      ctx.lineTo(-158, 4);
      ctx.lineTo(-132, 6);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Cute animated head (right side, craning up slightly when curious/peeking!)
      const peekLift = Math.abs(sim.headPeek) * 14 + (sim.mode === "fallen" ? -12 : 0);
      const headX = 158 + sim.headPeek * 5;
      const headY = -20 - peekLift;
      ctx.beginPath();
      ctx.moveTo(126, -12);
      ctx.quadraticCurveTo(148, -14 - peekLift * 0.5, headX, headY);
      ctx.quadraticCurveTo(186, headY - 4, 184, headY + 12);
      ctx.quadraticCurveTo(164, headY + 20, 128, 4);
      ctx.closePath();
      ctx.fillStyle = dark ? "#5c6d3e" : "#6b7d42";
      ctx.fill();
      ctx.stroke();

      // Eye (blinks + tracks the spirit level!)
      const eyeX = headX + 12, eyeY = headY + 2;
      if (sim.time < sim.blinkUntil) {
        ctx.beginPath();
        ctx.moveTo(eyeX - 5, eyeY);
        ctx.lineTo(eyeX + 5, eyeY);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#f4f3ee";
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Pupil tracks bar CM!
        const barPx = worldToCanvas(sim.px, sim.py);
        const lookAng = Math.atan2(barPx.y - (pivPx.y + eyeY), barPx.x - (pivPx.x + eyeX));
        ctx.fillStyle = "#111111";
        ctx.beginPath();
        ctx.arc(eyeX + Math.cos(lookAng) * 2, eyeY + Math.sin(lookAng) * 2, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cute Polish white-and-red scarf around Staszek's neck!
      if (sim.polishTurtle) {
        const scarfWave = Math.sin(sim.time * 4.5) * 3;
        ctx.save();
        // Fluttering tail hanging down from neck
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(132, 0);
        ctx.lineTo(143 + scarfWave, 15);
        ctx.lineTo(136 + scarfWave, 17);
        ctx.lineTo(126, 2);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#dc143c";
        ctx.beginPath();
        ctx.moveTo(138, 0);
        ctx.lineTo(150 + scarfWave, 16);
        ctx.lineTo(143 + scarfWave, 18);
        ctx.lineTo(132, 2);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Neck collar wrap (white top band + crimson red bottom band)
        ctx.save();
        ctx.translate(135, -7 - peekLift * 0.25);
        ctx.rotate(-0.22);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-6, -11, 13, 11);
        ctx.fillStyle = "#dc143c";
        ctx.fillRect(-6, 0, 13, 11);
        ctx.strokeRect(-6, -11, 13, 22);
        ctx.restore();
        ctx.restore();
      }

      // Strictly Convex Carapace Shell drawn directly from the EXACT physics LUT!
      ctx.beginPath();
      for (let i = 0; i < lut.length; i++) {
        const px = lut[i].x * PX_PER_M;
        const py = -lut[i].y * PX_PER_M;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = sim.wetShell
        ? (dark ? "#3b4827" : "#6c7b43")
        : (dark ? "#4c4637" : "#8d8263");
      ctx.fill();
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = ink;
      ctx.stroke();

      // Scute hexagonal dome markings + wet sheen highlight
      ctx.strokeStyle = dark ? "rgba(236,234,226,0.35)" : "rgba(17,17,17,0.45)";
      ctx.lineWidth = 1.6;
      const scuteAngles = [-0.62, -0.25, 0.25, 0.62];
      scuteAngles.forEach((sa) => {
        const sp = sampleShell(sa);
        ctx.beginPath();
        ctx.moveTo(sp.x * PX_PER_M, -sp.y * PX_PER_M + 3);
        ctx.lineTo(sp.x * PX_PER_M * 0.72, -sp.y * PX_PER_M * 0.42);
        ctx.lineTo(sp.x * PX_PER_M * 0.92, -4);
        ctx.stroke();
      });
      // Center ridge scute band
      ctx.beginPath();
      ctx.moveTo(-78, -SHELL_DOME_H * PX_PER_M * 0.5);
      ctx.quadraticCurveTo(0, -SHELL_DOME_H * PX_PER_M * 0.72, 78, -SHELL_DOME_H * PX_PER_M * 0.5);
      ctx.stroke();
      // Wet specular droplets when Wet Pond Shell is active
      if (sim.wetShell) {
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        [-0.36, -0.1, 0.14, 0.42].forEach((da) => {
          const dp = sampleShell(da);
          ctx.beginPath();
          ctx.ellipse(dp.x * PX_PER_M, -dp.y * PX_PER_M + 8, 9, 2.8, da, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      // Subtle Polish PL emblem badge on rear shell flank
      if (sim.polishTurtle) {
        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-16, -34, 32, 10);
        ctx.fillStyle = "#dc143c";
        ctx.fillRect(-16, -24, 32, 10);
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-16, -34, 32, 20);
        ctx.fillStyle = "#111111";
        ctx.font = "800 8px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText("PL", 0, -26);
        ctx.restore();
      }
      ctx.restore();

      // Draw Turtle Speech Bubble if active
      if (sim.time < sim.speechUntil && sim.speechText) {
        ctx.save();
        ctx.font = "700 12px ui-monospace, SFMono-Regular, Menlo, monospace";
        const tw = ctx.measureText(sim.speechText).width + 18;
        const bx = Math.min(W - tw - 12, Math.max(12, pivPx.x + 115));
        const by = 46;
        ctx.fillStyle = sim.vaporwave ? "#19093b" : (dark ? "#1c1c1c" : "#ffffff");
        ctx.strokeStyle = sim.vaporwave ? "#05f7ff" : ink;
        ctx.lineWidth = 2;
        ctx.fillRect(bx, by, tw, 26);
        ctx.strokeRect(bx, by, tw, 26);
        ctx.fillStyle = sim.vaporwave ? "#fff258" : ink;
        ctx.fillText(sim.speechText, bx + 9, by + 17);
        ctx.restore();
      }

      // Draw Exact Contact Point & Slip Vector Arrow when touching shell
      if (sim.mode === "contact") {
        const { wx, wy } = contactWorldPoint(sim.theta - sim.phi);
        const cp = worldToCanvas(wx, wy);
        ctx.save();
        ctx.fillStyle = sim.slipping ? "#ff2a6d" : (isZero ? "#00ff66" : ink);
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (sim.slipping && Math.abs(sim.vSlip) > 0.015) {
          const dir = Math.sign(sim.vSlip);
          const len = Math.min(48, Math.abs(sim.vSlip) * 140);
          ctx.strokeStyle = "#ff2a6d";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cp.x, cp.y + 8);
          ctx.lineTo(cp.x + Math.cos(sim.theta) * dir * len, cp.y + 8 + Math.sin(sim.theta) * dir * len);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw Aluminum Torpedo Spirit Level at exact CM (px, py) and angle theta!
      const cmPx = worldToCanvas(sim.px, sim.py);
      const barW = L * PX_PER_M;
      const barH = H * PX_PER_M;
      ctx.save();
      ctx.translate(cmPx.x, cmPx.y);
      ctx.rotate(sim.theta);

      // Bar chassis (silver aluminum + dark rubber end caps)
      ctx.fillStyle = dark ? "#cfcdc4" : "#d8d6ce";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2.5;
      ctx.fillRect(-barW / 2, -barH / 2, barW, barH);
      ctx.strokeRect(-barW / 2, -barH / 2, barW, barH);

      // End bumpers
      ctx.fillStyle = "#222222";
      ctx.fillRect(-barW / 2, -barH / 2, 16, barH);
      ctx.fillRect(barW / 2 - 16, -barH / 2, 16, barH);

      // Yellow vial cradle + liquid glass tube
      ctx.fillStyle = rgbActive ? "#ff2a6d" : "#e5b80b";
      ctx.fillRect(-58, -barH / 2 + 4, 116, barH - 8);
      ctx.strokeRect(-58, -barH / 2 + 4, 116, barH - 8);

      ctx.fillStyle = rgbActive ? "#00ff66" : "#d9f469";
      ctx.fillRect(-46, -barH / 2 + 9, 92, barH - 18);
      ctx.strokeRect(-46, -barH / 2 + 9, 92, barH - 18);

      // Center zero marker lines
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-11, -barH / 2 + 9); ctx.lineTo(-11, barH / 2 - 9);
      ctx.moveTo(11, -barH / 2 + 9); ctx.lineTo(11, barH / 2 - 9);
      ctx.stroke();

      // Physically simulated sloshing air bubble
      const bx = sim.bubble * 32;
      ctx.fillStyle = rgbActive ? "#ff2a6d" : "#f7fff0";
      ctx.beginPath();
      ctx.ellipse(bx, 0, 10, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Drag grip hand indicator at actual grab point
      if (sim.dragging) {
        const gxPx = sim.grabLocalX * PX_PER_M;
        ctx.fillStyle = "#111111";
        ctx.font = "700 13px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText("✋", gxPx, -barH / 2 - 8);
      }
      ctx.restore();

      // Top-left live angle + crest warning HUD inside canvas
      ctx.save();
      ctx.font = "700 13px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = ink;
      const degTxt = `${deg >= 0 ? "+" : ""}${deg.toFixed(1)}°`;
      ctx.fillText(degTxt, 14, 24);
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = muted;
      ctx.fillText(
        (sim.polishTurtle ? "ŻÓŁW STASZEK (PL) · " : "") +
          (sim.wetShell ? "H2O KERATIN (μ=0.11)" : "DRY SCUTE (μ=0.20)"),
        14,
        42
      );
      if (sim.mode === "contact" && !sim.dragging && sim.holdTime > 0.05) {
        const pct = Math.min(1, sim.holdTime / 3.0);
        ctx.fillStyle = tint;
        ctx.fillRect(14, 52, 130, 10);
        ctx.fillStyle = rgbActive ? "#00ff66" : ink;
        ctx.fillRect(14, 52, 130 * pct, 10);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(14, 52, 130, 10);
      }
      ctx.restore();
    }

    function updateTelemetryUi() {
      const t = T();
      const deg = (sim.theta * 180) / Math.PI;
      const omDeg = (sim.omega * 180) / Math.PI;
      const phiDeg = (sim.phi * 180) / Math.PI;
      const slipCm = sim.vSlip * 100;
      const muTxt = sim.wetShell ? "0.11" : "0.20";
      const pill = $("ts-state-pill");

      pill.classList.remove("slip", "zero");
      if (sim.mode === "fallen") {
        pill.textContent = t.tsStateFallen;
        pill.classList.add("slip");
      } else if (sim.dragging) {
        pill.textContent = t.tsStateHand;
      } else if (Math.abs(deg) <= 0.55) {
        pill.textContent = t.tsStateZero;
        pill.classList.add("zero");
      } else if (sim.slipping) {
        pill.textContent = t.tsStateSlip(muTxt);
        pill.classList.add("slip");
      } else {
        pill.textContent = t.tsStateStick(muTxt);
      }

      const fmtNum = (val, dec, width) => {
        const s = `${val >= 0 ? "+" : ""}${val.toFixed(dec)}`;
        return s.padStart(width, " ");
      };
      $("ts-telemetry").textContent =
        `θ:${fmtNum(deg, 1, 6)}° · ω:${fmtNum(omDeg, 0, 5)}°/s · v_slip:${fmtNum(slipCm, 1, 7)} cm/s · Shell φ:${fmtNum(phiDeg, 1, 5)}°`;
      $("ts-hold-stat").textContent = t.tsHold(
        sim.holdTime.toFixed(2),
        sim.bestHold.toFixed(2),
        sim.drops
      );
      $("ts-surface-btn").textContent = sim.wetShell ? t.tsWet : t.tsDry;
      $("ts-mood-btn").textContent = sim.curiousTurtle ? t.tsCurious : t.tsNapping;
      $("ts-polish-btn").textContent = sim.polishTurtle ? t.tsPolishOn : t.tsPolishOff;
      $("ts-vapor-btn").textContent = sim.vaporwave ? t.tsVaporOn : t.tsVaporOff;
      $("inline-turtle-mode-btn").textContent = sim.active ? t.lvlTurtleModeOn : t.lvlTurtleModeOff;
    }

    function loop(ts) {
      if (!sim.active) return;
      if (!sim.lastTs) sim.lastTs = ts;
      const frameDt = Math.min(0.05, (ts - sim.lastTs) / 1000);
      sim.lastTs = ts;

      // Fixed 240 Hz rigid-body substeps for accurate friction & contact stability
      const subDt = 1 / 240;
      let acc = frameDt;
      while (acc >= subDt) {
        stepPhysics(subDt);
        acc -= subDt;
      }
      if (acc > 0.0001) stepPhysics(acc);

      drawScene();

      // Sync main built-in Level widget readout + RGB buzz at 0.0°
      const clampedDeg = Math.max(-45, Math.min(45, (sim.theta * 180) / Math.PI));
      renderInlineLevel(clampedDeg, !sim.dragging && sim.mode === "contact");

      sim.uiTick += 1;
      if (sim.uiTick % 3 === 0) updateTelemetryUi();

      sim.rafId = requestAnimationFrame(loop);
    }

    function setActive(on) {
      sim.active = !!on;
      const arena = $("turtle-arena");
      if (arena) arena.hidden = !sim.active;
      if (sim.active) {
        sim.lastTs = 0;
        resetBar(true);
        sayQuip("try balancing 0.0° on my shell!", "spróbuj utrzymać 0,0° na mojej skorupie!", 3.2);
        updateTelemetryUi();
        drawScene();
        cancelAnimationFrame(sim.rafId);
        sim.rafId = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(sim.rafId);
        sim.rafId = null;
        updateTelemetryUi();
      }
    }

    function canvasCoords(e) {
      const canvas = $("turtle-physics-canvas");
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height
      };
    }

    function bindEvents() {
      const canvas = $("turtle-physics-canvas");
      if (!canvas) return;
      canvas.addEventListener("pointerdown", (e) => {
        if (!sim.active) return;
        if (sim.mode === "fallen") {
          resetBar(false);
          return;
        }
        canvas.setPointerCapture(e.pointerId);
        const pt = canvasCoords(e);
        const mx = (pt.x - ORIGIN_X) / PX_PER_M;
        const my = (GROUND_Y - pt.y) / PX_PER_M;
        const cT = Math.cos(sim.theta), sT = Math.sin(sim.theta);
        const proj = (mx - sim.px) * cT - (my - sim.py) * sT;
        sim.grabLocalX = Math.max(-L * 0.46, Math.min(L * 0.46, proj));
        sim.dragging = true;
        sim.dragCurX = pt.x;
        sim.dragCurY = pt.y;
        updateTelemetryUi();
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!sim.dragging) return;
        const pt = canvasCoords(e);
        sim.dragCurX = pt.x;
        sim.dragCurY = pt.y;
      });
      const release = () => {
        if (!sim.dragging) return;
        sim.dragging = false;
        updateTelemetryUi();
      };
      canvas.addEventListener("pointerup", release);
      canvas.addEventListener("pointercancel", release);

      document.addEventListener("keydown", (e) => {
        if (!sim.active) return;
        if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          e.preventDefault();
          nudge(-1);
        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          e.preventDefault();
          nudge(1);
        } else if (e.key === "r" || e.key === "R") {
          resetBar(false);
        }
      });
    }

    return {
      sim,
      setActive,
      toggle: () => setActive(!sim.active),
      reset: () => resetBar(false),
      placeAtAngle,
      nudge,
      toggleSurface: () => {
        sim.wetShell = !sim.wetShell;
        updateTelemetryUi();
        showToast(sim.wetShell
          ? (state.lang === "pl" ? "💧 Mokra skorupa z oczka wodnego (μ=0,11) — ślizga się już przy 6°!" : "💧 Wet pond shell (μ=0.11) — slides off past 6.3°!")
          : (state.lang === "pl" ? "🏜️ Sucha skorupa (μ=0,20) — trochę większe tarcie, ale nadal wredne!" : "🏜️ Dry shell (μ=0.20) — slightly grippier, still wildly annoying!"));
      },
      toggleMood: () => {
        sim.curiousTurtle = !sim.curiousTurtle;
        updateTelemetryUi();
        showToast(sim.curiousTurtle
          ? (state.lang === "pl" ? "🐢 Żółw jest ciekawski — zerka na bąbelek i poprawia łapkę!" : "🐢 Turtle is curious — peeks at the bubble and shifts feet!")
          : (state.lang === "pl" ? "😴 Żółw drzemie — tylko delikatny oddech skorupy." : "😴 Turtle is napping — gentle breathing only."));
      },
      togglePolish: () => {
        sim.polishTurtle = !sim.polishTurtle;
        updateTelemetryUi();
        if (sim.polishTurtle) {
          sayQuip("dzień dobry! jestem Staszek! 🇵🇱", "dzień dobry! jestem Staszek! 🇵🇱", 3.0);
        } else {
          sayQuip("international turtle mode.", "tryb międzynarodowy żółwia.", 2.4);
        }
        showToast(sim.polishTurtle
          ? (state.lang === "pl" ? "🇵🇱 Polski Żółw Staszek aktywny! Szalik, flaga i pieróg gotowe." : "🇵🇱 Polish Turtle Staszek active! Scarf, waving flag, and pieróg deployed.")
          : (state.lang === "pl" ? "Polski tryb żółwia wyłączony." : "Polish turtle accessories tucked away."));
      },
      toggleVapor: () => {
        sim.vaporwave = !sim.vaporwave;
        updateTelemetryUi();
        if (sim.vaporwave) sayQuip("100% CALM · 100% LEVEL 🌴", "100% CALM · 100% LEVEL 🌴", 3.0);
        showToast(sim.vaporwave
          ? (state.lang === "pl" ? "🌴 Tryb Vaporwave 1984 (Post #29) włączony!" : "🌴 Vaporwave 1984 mode (Post #29) active!")
          : (state.lang === "pl" ? "Tryb Vaporwave wyłączony." : "Vaporwave sunset off."));
      },
      updateUi: updateTelemetryUi,
      bindEvents
    };
  })();

  // ---- APPLY LANGUAGE ACROSS FULL UI ----
  function applyLanguage() {
    const t = T();
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;
    $("parody-pill").textContent = t.parodyPill;
    $("nav-level-link").textContent = t.navLevel;
    $("nav-ring-link").textContent = t.navRing;
    $("nav-treaty-link").textContent = t.navTreaty;
    $("lang-btn").textContent = t.langBtn;
    $("os-battery").textContent = t.bat;
    $("os-signal").textContent = state.offline ? t.sigOff : t.sigOn;
    $("ghost-status").textContent = t.ghost(state.ghosting);
    $("offline-label").textContent = state.offline ? t.offOn : t.offOff;
    $("obx-g-title").textContent = t.obxGTitle;
    $("obx-g-sub").textContent = t.obxGSub;
    $("obx-g-signin-btn").textContent = t.obxGSignin;
    $("obx-g-purge-btn").textContent = t.obxGPurge;
    $("obx-g-fab-lbl").textContent = t.obxGFab;
    updateGoogleGBar();
    $("force-refresh-btn").textContent = t.forceRefresh;
    $("uninstall-store-btn").textContent = t.uninstallStore;
    $("modal-close-btn").textContent = t.close;

    $("offline-banner-title").textContent = t.offTitle;
    $("offline-banner-sub").textContent = t.offSub;
    $("lbl-off-turtles").textContent = t.lblOffTurtles;
    $("lbl-off-rgb").textContent = t.lblOffRgb;
    $("lbl-off-chess").textContent = t.lblOffChess;

    $("pure-meta").textContent = t.pureMeta;
    $("pure-phone").textContent = t.purePhone; $("pure-phone-sub").textContent = t.purePhoneSub;
    $("pure-msg").textContent = t.pureMsg; $("pure-msg-sub").textContent = t.pureMsgSub;
    $("pure-music").textContent = t.pureMusic; $("pure-music-sub").textContent = t.pureMusicSub;
    $("pure-chess").textContent = t.pureChess; $("pure-chess-sub").textContent = t.pureChessSub;
    $("pure-turtle").textContent = t.pureTurtle; $("pure-turtle-sub").textContent = t.pureTurtleSub;
    $("pure-desc").innerHTML = t.pureDesc;
    $("adb-reenable-btn").innerHTML = t.adbReenable;
    $("ota-21-btn").textContent = t.ota21;

    $("hidden-title").textContent = t.hiddenTitle;
    $("hidden-sub").textContent = t.hiddenSub;
    $("unhide-store-btn").textContent = t.unhideBtn;

    $("hero-kicker").textContent = t.heroKicker;
    $("hero-title").textContent = t.heroTitle;
    $("hero-sub").textContent = t.heroSub;
    $("hero-audio-btn").textContent = t.heroAudioBtn;
    $("open-level-hero").textContent = t.heroLevelBtn;
    $("open-grant-btn").textContent = t.heroGrantBtn;
    $("add-turtle-btn").textContent = t.heroTurtleBtn;
    $("open-cert-btn").textContent = t.heroCertBtn;

    $("robot-audio-heading").textContent = t.audioHeading;
    $("robot-audio-meta").textContent = t.audioMeta;
    $("robot-stop-btn").textContent = t.audioStop;
    $("robot-next-btn").textContent = t.audioNext;
    $("opt-v-flat").textContent = t.optVFlat;
    $("opt-v-drone").textContent = t.optVDrone;
    $("opt-v-fast").textContent = t.optVFast;
    $("opt-v-beep").textContent = t.optVBeep;
    $("robot-chapters-summary").textContent = t.audioSummary;
    $("dl-mp3-btn").textContent = t.dlMp3;
    $("dl-m4b-btn").textContent = t.dlM4b;
    if (!state.robotPlaying) $("robot-transcript").textContent = t.audioStandby;

    $("lbl-m-words").textContent = t.mWords;
    $("lbl-m-read").textContent = t.mRead;
    $("lbl-m-installed").textContent = t.mInstalled;
    $("lbl-m-fund").textContent = t.mFund;
    $("lbl-m-turtles").textContent = t.mTurtles;

    $("inline-level-heading").textContent = t.lvlHeading;
    $("inline-level-badge").textContent = t.lvlBadge;
    $("inline-level-sub").textContent = t.lvlSub;
    $("inline-snap-zero").textContent = t.lvlSnapZero;
    $("inline-snap-tilt").textContent = t.lvlSnapTilt;
    $("inline-turtle-mode-btn").textContent = turtleSim.sim.active ? t.lvlTurtleModeOn : t.lvlTurtleModeOff;
    $("inline-turtle-inspect-btn").textContent = t.lvlTurtleAudit;
    $("inline-ring-btn").textContent = t.lvlAvatarRing;
    $("ts-hint").textContent = t.tsHint;
    $("ts-nudge-left").textContent = t.tsNudgeL;
    $("ts-nudge-right").textContent = t.tsNudgeR;
    $("ts-reset-btn").textContent = t.tsReset;
    turtleSim.updateUi();

    $("search-input").placeholder = t.searchPh;
    $("opt-cat-all").textContent = t.catAll;
    $("opt-cat-meta").textContent = t.catMeta;
    $("opt-cat-level").textContent = t.catLevel;
    $("opt-cat-sys").textContent = t.catSys;
    $("opt-cat-audio").textContent = t.catAudio;
    $("opt-sort-depth").textContent = t.sortDepth;
    $("opt-sort-score").textContent = t.sortScore;
    $("opt-sort-alpha").textContent = t.sortAlpha;

    $("pill-all").textContent = t.pillAll;
    $("pill-A").textContent = t.pillA;
    $("pill-B").textContent = t.pillB;
    $("pill-C").textContent = t.pillC;
    $("pill-D").textContent = t.pillD;
    $("lbl-turtle-only").textContent = t.lblTurtleOnly;
    $("lbl-free-only").textContent = t.lblFreeOnly;

    $("gen-heading").textContent = t.genH;
    $("gen-desc").textContent = t.genP;
    $("back-level-btn").textContent = t.backLevel;
    $("bug-17-btn").textContent = t.bug17Btn;

    $("panel1-h").textContent = t.p1h; $("panel1-p").textContent = t.p1p; $("open-score-guide-btn").textContent = t.p1b;
    $("panel2-h").textContent = t.p2h; $("panel2-p").innerHTML = t.p2p; $("open-grant-btn-2").textContent = t.p2b;
    $("panel3-h").textContent = t.p3h; $("panel3-p").textContent = t.p3p; $("panel3-btn").textContent = t.p3b;

    $("foot-left").textContent = t.footLeft;
    $("foot-d1").textContent = t.d1; $("foot-d2").textContent = t.d2; $("foot-d3").textContent = t.d3;
    $("foot-js").textContent = t.footJs;
    $("foot-disclaimer").innerHTML = t.footDisclaimer;

    updateMetrics();
    updateRobotUi();
    renderInlineLevel(state.levelAngle, false);
    renderCatalog();
  }

  function updateMetrics() {
    const t = T();
    const installedCount = state.apps.filter((a) => a.installed).length;
    $("m-words").textContent = state.wordsGenerated.toLocaleString(state.lang === "pl" ? "pl-PL" : "en-US");
    $("m-read").textContent = String(state.wordsRead);
    $("m-installed").textContent = `${installedCount} / ${state.apps.length}`;
    $("m-level-fund").textContent = state.lang === "pl" ? `0,00 € + ${state.levelPledges}🐢` : `€0.00 + ${state.levelPledges}🐢`;
    $("m-turtles").textContent = String(state.turtles);
    $("cert-pill").textContent = `PLATINUM ${state.certScore.toFixed(2)}`;
    $("account-btn").textContent = state.signedIn
      ? t.account(state.userEmail.split("@")[0])
      : state.skippedLoginP32
        ? (state.lang === "pl" ? "Pominięto (#32)" : "Skipped (#32)")
        : t.signIn;
    $("launcher-btn").textContent = state.launcher === "kalm" ? t.launcherKalm : t.launcherStd;
    $("theme-btn").textContent = state.dark ? t.light : t.dark;
    $("generate-depth-btn").textContent = t.genBtn(state.nextDepth);
  }

  function localizedApp(app) {
    if (state.lang !== "pl") return app;
    const ov = plAppText[app.id];
    if (!ov) return app;
    return {
      ...app,
      name: ov.name || app.name,
      subtitle: ov.subtitle || app.subtitle,
      gradeLabel: ov.gradeLabel || app.gradeLabel,
      desc: ov.desc || app.desc,
      tags: ov.tags || app.tags
    };
  }

  function translateCategory(cat) {
    if (state.lang !== "pl") return cat;
    const map = {
      "Meta-Reviews": "Meta-recenzje",
      "Spirit Levels": "Poziomice",
      "System Essentials": "Elementy systemu",
      "Audio Edition": "Wersja audio"
    };
    return map[cat] || cat;
  }

  function getFilteredApps() {
    const f = state.filters;
    const q = f.search.trim().toLowerCase();
    let list = state.apps.filter((raw) => {
      const app = localizedApp(raw);
      if (f.category !== "all" && raw.category !== f.category) return false;
      if (f.grade !== "all" && raw.grade !== f.grade) return false;
      if (f.turtleOnly && !raw.turtles) return false;
      if (q) {
        const hay = `${app.name} ${app.subtitle} ${app.desc} ${raw.category} ${app.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (f.sort === "alpha") {
      list.sort((a, b) => localizedApp(a).name.localeCompare(localizedApp(b).name));
    } else if (f.sort === "score") {
      list.sort((a, b) => a.grade.localeCompare(b.grade) || a.depth - b.depth);
    } else {
      list.sort((a, b) => a.depth - b.depth);
    }
    return list;
  }

  function googleGSvgHtml(extraClass = "") {
    return `<svg class="google-g-svg ${extraClass}" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-1.07.72-2.44 1.15-3.42 1.15-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    </svg>`;
  }

  function updateGoogleGBar() {
    const gApp = state.apps.find((a) => a.id === "google-g-icon");
    const btn = $("os-google-g-btn");
    const svg = $("os-google-g-svg");
    const lbl = $("os-google-g-label");
    const deleted = !!(gApp && gApp.gIconDeleted);
    btn.classList.toggle("g-deleted", deleted);
    svg.style.display = deleted ? "none" : "inline-block";
    lbl.textContent = deleted ? T().calSyncDeleted : T().calSyncOff;
    document.body.classList.toggle("mok-purged", deleted);
  }

  function applyMok8729() {
    const app = state.apps.find((a) => a.id === "google-g-icon");
    if (!app) return;
    const pl = state.lang === "pl";
    app.gIconDeleted = true;
    app.glyph = "✓";
    app.grade = "A";
    app.gradeLabel = "Calm";
    app.subtitle = "Icon Deleted Dec 11 · Zero GMS";
    app.tags = ["MOK-8729 Applied", "Off by Default", "GPLv3 Fork", "Zero GMS"];
    plAppText["google-g-icon"].subtitle = "Ikona usunięta 11 grudnia · Zero GMS";
    plAppText["google-g-icon"].gradeLabel = "Spokój";
    plAppText["google-g-icon"].tags = ["MOK-8729 zastosowany", "Wyłączone domyślnie", "Fork GPLv3", "Zero GMS"];
    updateGoogleGBar();
    updateMetrics();
    renderCatalog();
    forceRefresh();
    showToast(pl
      ? "Commit MOK-8729 zastosowany! Wszystkie natrętne ikony Google „G” usunięte. Spokój przywrócony."
      : "Commit MOK-8729 applied! Banner, watermark, top bar, and bouncing Google ‘G’ purged. Calm restored.");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function avgStars(app) {
    if (!app.ratings.length) return "0.0 (0)";
    const sum = app.ratings.reduce((acc, r) => acc + r.stars, 0);
    return `${(sum / app.ratings.length).toFixed(1)} (${app.ratings.length})`;
  }

  function renderCatalog() {
    const t = T();
    catalogEl.classList.toggle("standard-mode", state.launcher === "standard");
    const items = getFilteredApps();

    if (!items.length) {
      catalogEl.innerHTML = `<div class="app-card"><p class="app-desc">${t.noMatch}</p></div>`;
      return;
    }

    catalogEl.innerHTML = items.map((raw) => {
      const app = localizedApp(raw);
      const offlineBlocked = state.offline && !raw.offline && !(raw.id === "level-rgb" && state.offlineRgb);
      const installBtn = raw.system
        ? `<button type="button" data-action="uninstall-store">${t.btnHideAdb}</button>`
        : raw.installed
          ? `<button type="button" class="primary" data-action="open" data-id="${raw.id}">${t.btnOpen}</button>
             <button type="button" data-action="uninstall" data-id="${raw.id}">${t.btnUninstall}</button>`
          : `<button type="button" class="primary" data-action="install" data-id="${raw.id}">${offlineBlocked ? t.btnOffline : t.btnInstall}</button>`;

      const tagsHtml = app.tags.map((tg) => {
        const isWarn = /RGB|Hazard|Zagrożenie|Zero Turtles|Zero żółwi|Icon Alert|Returns|Wraca/i.test(tg);
        return `<span class="tag${isWarn ? " warn" : ""}">${escapeHtml(tg)}</span>`;
      }).join("");

      const glyphInner = (raw.id === "google-g-icon" && !raw.gIconDeleted)
        ? googleGSvgHtml()
        : escapeHtml(raw.glyph);

      return `
        <article class="app-card" data-app-id="${raw.id}">
          <div class="app-head">
            <div class="app-title-row">
              <div class="app-glyph" aria-hidden="true">${glyphInner}</div>
              <div>
                <h3 class="app-name">${escapeHtml(app.name)}</h3>
                <div class="app-meta">${escapeHtml(translateCategory(raw.category))} · ${escapeHtml(app.subtitle)}</div>
              </div>
            </div>
            <div class="score-badge grade-${raw.grade}" title="Score ${raw.grade}: ${app.gradeLabel}">
              <span class="score-letter">${raw.grade}</span>
              <span class="score-word">${escapeHtml(app.gradeLabel)}</span>
            </div>
          </div>
          <p class="app-desc">${escapeHtml(app.desc)}</p>
          <div class="disclosures">${tagsHtml}</div>
          <div class="card-foot">
            <span class="rating-text">★ ${avgStars(raw)} · ${raw.offline ? t.worksOffline : t.needsWifi}</span>
            <div class="card-actions">
              ${installBtn}
              <button type="button" data-action="details" data-id="${raw.id}">${t.btnDetails}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ---- INTERACTIVE MODALS ----

  function openAccountModal(pendingInstallId = null) {
    const pl = state.lang === "pl";
    if (state.signedIn && !pendingInstallId) {
      openModal(pl ? "Konto Recenzji" : "Review Account", `
        <p>${pl ? "Zalogowano jako" : "Signed in as"} <strong>${escapeHtml(state.userEmail)}</strong>.</p>
        <p>${pl
          ? "Jedno Konto Recenzji łączy InkReviews Store, Rejestr Żółwi i zero sieci reklamowych. Nie używamy Twojego fałszywego maila do sprzedaży innych nieprzeczytanych recenzji."
          : "Your single Review Account connects InkReviews Store, the Turtle Registry, and zero ad networks. Per our privacy policy, we do not use your fake email to sell you other unread reviews."}</p>
        <div class="card-actions">
          <button type="button" id="signout-btn">${pl ? "Wyloguj się" : "Sign Out"}</button>
          <button type="button" id="delete-account-btn" class="primary">${pl ? "Usuń konto natychmiast" : "Delete Review Account Instantly"}</button>
        </div>
      `, () => {
        $("signout-btn").onclick = () => {
          state.signedIn = false;
          state.userEmail = "";
          updateMetrics();
          closeModal();
          showToast(pl ? "Wylogowano. Darmowe tarcie przeciw impulsom przywrócone." : "Signed out. Complimentary anti-impulse friction restored.");
        };
        $("delete-account-btn").onclick = () => {
          state.signedIn = false;
          state.userEmail = "";
          updateMetrics();
          closeModal();
          showToast(pl ? "Konto usunięte natychmiast. Twoje żółwie i gwarancja pozostają ważne." : "Review Account deleted immediately. Your turtles and warranty remain valid.");
        };
      });
      return;
    }

    openModal(pl ? "Zaloguj się przez Konto Recenzji" : "Sign In With Review Account", `
      <p><strong>${pl ? "Dlaczego potrzebuję konta, żeby pobrać darmową nieprzeczytaną recenzję?" : "Why do I need an account to install a €0 unread review?"}</strong></p>
      <p>${pl
        ? "Słuchaj, sami nie cierpimy obowiązkowych kont — kiedyś wynajęliśmy Audi Q8 i połowa funkcji wymagała logowania, doprowadzało nas to do szału — ale nasi inżynierowie przekonali nas, że dzięki temu <em>nieczytanie recenzji</em> jest bardziej kuloodporne."
        : "Look, we personally hate mandatory accounts too—we rented an Audi Q8 once and half the dashboard needed a login, it drove us crazy—but our engineers assured us an account makes <em>not reading reviews</em> much more bulletproof."}</p>
      <label class="app-meta" for="fake-email">${pl ? "E-mail (cokolwiek zadziała, zostaje tylko w RAM)" : "Email (anything works, stays in RAM only)"}</label>
      <input type="email" id="fake-email" class="form-field" value="${pl ? "na.pewno.nie.czytam@zolwie.pl" : "definitely.not.reading@turtles.org"}">
      <div class="card-actions">
        <button type="button" id="confirm-signin-btn" class="primary">${pl ? "Zaloguj i kontynuuj" : "Sign In &amp; Continue"}</button>
        <button type="button" id="skip-signin-btn">${pl ? "Pomiń (tylko przeglądanie z nudów)" : "Skip (Browse Out of Boredom Only)"}</button>
        <button type="button" id="skip-p32-btn">${pl ? "⏭ Po prostu kliknij Pomiń (Post #32)" : "⏭ Just Push Skip (Post #32)"}</button>
      </div>
    `, () => {
      $("confirm-signin-btn").onclick = () => {
        const em = $("fake-email").value.trim() || "anonymous@turtles.org";
        state.signedIn = true;
        state.skippedLoginP32 = false;
        state.userEmail = em;
        updateMetrics();
        closeModal();
        showToast(pl ? `Zalogowano jako ${em}.` : `Signed in as ${em}.`);
        if (pendingInstallId) installApp(pendingInstallId);
      };
      $("skip-signin-btn").onclick = () => {
        closeModal();
        showToast(pl ? "Pominięto logowanie. Możesz przeglądać z nudów, ale pobieranie jest zablokowane." : "Skipped sign-in. You may browse out of boredom, but downloads stay locked.");
      };
      $("skip-p32-btn").onclick = () => {
        state.skippedLoginP32 = true;
        updateMetrics();
        closeModal();
        showToast(pl
          ? "⏭ U mnie zadziałało! (Post #32) — Pominąłeś logowanie bez wynajmowania Audi Q8."
          : "⏭ Worked for me! (Post #32) — Skipped Review Account without renting an Audi Q8.");
        if (pendingInstallId) installApp(pendingInstallId);
      };
    });
  }

  function installApp(id) {
    const app = state.apps.find((a) => a.id === id);
    if (!app) return;
    const pl = state.lang === "pl";

    if (state.offline && !app.offline) {
      showToast(pl ? "Offline+ fizycznie odciął Wi-Fi! Wyłącz Offline+, aby zainstalować." : "Offline+ physically cut Wi-Fi! Turn Offline+ off to install online reviews.");
      return;
    }
    if (!state.signedIn && !state.skippedLoginP32) {
      openAccountModal(id);
      return;
    }

    app.installed = true;
    addGhosting(4);
    updateMetrics();
    renderCatalog();
    showToast(pl
      ? `Zainstalowano „${localizedApp(app).name}” (0,00 €). Liczba przeczytanych słów nadal wynosi 0.`
      : `Installed “${app.name}” (€0.00). Words read remains 0.`);
  }

  function uninstallApp(id) {
    const app = state.apps.find((a) => a.id === id);
    if (!app || app.system) return;
    if (app.id === "wander-treaty-44") {
      showToast(state.lang === "pl"
        ? "Artykuł 11: Traktatu Spokoju i Recenzji nie można odinstalować! (Zgodnie z Art. 3 możesz go ukryć — nie obrazimy się.)"
        : "Article 11: The Treaty of Calm and Reviews cannot be uninstalled! (Per Article 3, you may hide it and we shall not take it personally.)");
      return;
    }
    app.installed = false;
    addGhosting(3);
    updateMetrics();
    renderCatalog();
    showToast(state.lang === "pl"
      ? `Odinstalowano „${localizedApp(app).name}” — bez kabla USB-C.`
      : `Uninstalled “${app.name}” cleanly—no USB-C cable needed.`);
  }

  function openApp(id) {
    const raw = state.apps.find((a) => a.id === id);
    if (!raw) return;
    const app = localizedApp(raw);
    const pl = state.lang === "pl";

    if (raw.interactive === "level") {
      $("inline-level-widget").scrollIntoView({ behavior: "smooth", block: "center" });
      renderInlineLevel(0, true);
      return;
    }
    if (raw.interactive === "audio") {
      $("robot-audio-section").scrollIntoView({ behavior: "smooth", block: "center" });
      playRobotChapter(state.robotIdx);
      return;
    }
    if (raw.interactive === "uninstall") return openUninstallStoreModal();
    if (raw.interactive === "mok8729") return openMokModal(raw);
    if (raw.interactive === "post16") return openPost16Modal(raw);
    if (raw.interactive === "post17") return openPost17Modal(raw);
    if (raw.interactive === "post21") return openPost21Modal(raw);
    if (raw.interactive === "post22") return openPost22Modal(raw);
    if (raw.interactive === "post24") return openPost24Modal(raw);
    if (raw.interactive === "post25") return openPost25Modal(raw);
    if (raw.interactive === "post26") return openPost26Modal(raw);
    if (raw.interactive === "post28") return openPost28Modal(raw);
    if (raw.interactive === "post29") return openPost29Modal(raw);
    if (raw.interactive === "post30") return openPost30Modal(raw);
    if (raw.interactive === "post31") return openPost31Modal(raw);
    if (raw.interactive === "post32") return openPost32Modal(raw);
    if (raw.interactive === "post33") return openPost33Modal(raw);
    if (raw.interactive === "post35") return openPost35Modal(raw);
    if (raw.interactive === "post37") return openPost37Modal(raw);
    if (raw.interactive === "post44") return openPost44Modal(raw);

    openModal(app.name, `
      <p class="app-meta">${pl ? "Głębokość" : "Depth"} ${raw.depth} · ${raw.words.toLocaleString()} ${pl ? "słów" : "words"} · ${pl ? "Ocena" : "Review Score"} ${raw.grade}</p>
      <p><strong>${pl ? "Podsumowanie (żebyś nie musiał tego czytać):" : "Executive Summary (So You Don’t Have To Read It):"}</strong></p>
      <p>${pl
        ? `Cieszymy się razem z Tobą. Albo przykro nam, że to się stało. ${raw.turtles ? "Potwierdzono również obecność żółwi." : "Uwaga: w tym dokumencie wykryto zero żółwi."}`
        : `We’re happy for you. Or sorry that happened. ${raw.turtles ? "Also, turtles are confirmed present in this layer." : "Warning: zero turtles detected in this document."}`}</p>
      <div class="card-actions">
        ${raw.url ? `<a class="btn primary" href="${raw.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz prawdziwy link zewnętrzny" : "Open Real External Link"}</a>` : ""}
        <button type="button" id="pretend-read-btn">${pl ? "Oświadczam, że przeczytałem (zostaw licznik na 0)" : "Claim I Read It (Keep Counter at 0)"}</button>
      </div>
    `, () => {
      $("pretend-read-btn").onclick = () => {
        showToast(pl ? "Niezła próba! Telemetria potwierdziła 0 przeczytanych słów." : "Nice try! Telemetry verified 0 words actually read.");
      };
    });
  }

  function openPost16Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #16 — Anomalia: Ktoś naprawdę to przeczytał!" : "Post #16 — Anomaly: Someone Actually Read Depth 2!", `
      <p><strong>${pl ? "Podsumowanie odpowiedzi autorki (Post #16 & #19):" : "Summary of the Depth 1 Author’s Reply (Post #16 & #19):"}</strong></p>
      <div class="grant-box">
        <div>• ${pl ? "Zwróciła uwagę, że krytykowanie raportu bez jego przeczytania jest dość niezwykłe (słusznie!)." : "Pointed out that publishing a critique without reading the original is somewhat extraordinary (fair!)."}</div>
        <div>• ${pl ? "Wyjaśniła, że prywatne repozytorium robocze powstało ok. 3 tygodnie przed publikacją (publiczne repo było wersją do publikacji)." : "Clarified her private working repository predated publication by ~3 weeks (the public repo was the publication staging build)."}</div>
        <div>• ${pl ? "Uznała dodatkowy kontekst dotyczący przepisów dotacji unijnych za wart rozważenia i uzupełnienia." : "Acknowledged the EU grant-regulation context warrants consideration and offered to supplement the record."}</div>
        <div>• ${pl ? "Podtrzymała kluczowe pytanie: dlaczego obecni właściciele nie mogą trwale usunąć InkApps z zachowaniem aktualizacji." : "Reiterated her core question: why existing owners cannot permanently remove InkApps while keeping updates."}</div>
        <div>• ${pl ? "A w Poście #19 skomentowała całą sprawę: <strong>„Pretty funny actually.”</strong>" : "And in Post #19 summed up the store banter with: <strong>“Pretty funny actually.”</strong>"}</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Przeczytaj Post #16 na forum" : "Read Post #16 on Forum"}</a>
        <button type="button" id="log-human-read-btn">${pl ? "Zaksięguj 5436 przeczytanych słów" : "Log 5,436 Words Actually Read"}</button>
        <button type="button" id="reset-zero-read-btn">${pl ? "Zamknij błąd (Resetuj do 0)" : "Close as Working As Intended (Reset to 0)"}</button>
      </div>
    `, () => {
      $("log-human-read-btn").onclick = () => {
        state.wordsRead = 5436;
        updateMetrics();
        showToast(pl ? "ALARM: Licznik przeczytanych słów wzrósł do 5436! Pierwszy czytelnik w historii wątku!" : "ALERT: ‘Words actually read’ jumped to 5,436! First verified reader in thread history!");
      };
      $("reset-zero-read-btn").onclick = () => {
        state.wordsRead = 0;
        updateMetrics();
        showToast(pl ? "Błąd #17 zamknięty jako „działa zgodnie ze specyfikacją”. Licznik z powrotem na 0." : "Bug #17 closed as ‘working as intended.’ Counter restored to 0.");
      };
    });
  }

  function openPost17Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #17 — Recenzja @wander (Obecnie w trakcie recenzji)" : "Post #17 — @wander’s Store Review (Currently Under Review)", `
      <div class="grant-box">
        <div><strong>★★★★★ ${pl ? "Recenzja sklepu:" : "Store Review:"}</strong> ${pl ? "„Nie dało się odinstalować, skąd wiem, że jest spokojne.” (Obecnie podlega recenzji.)" : "“Couldn’t uninstall it, which is how I know it’s calm.” (Now under review.)"}</div>
        <div><strong>★★☆☆☆ ${pl ? "Recenzja tej recenzji:" : "Review of the Review:"}</strong> ${pl ? "Dwie gwiazdki. Recenzent przyznaje, że jej nie przeczytał." : "Two stars. Reviewer admits they didn’t read it."}</div>
        <div><strong>🐢 ${pl ? "Aktualizacja zbiórki:" : "Crowdfunding Update:"}</strong> ${pl ? "Zebrano jednego żółwia. Zgodnie z dokumentami prawnymi trafia na Poziomicę." : "Raised one turtle. Per the legal documents, it goes to the Level."}</div>
        <div><strong>🐛 ${pl ? "Błąd #17:" : "Bug #17:"}</strong> ${pl ? "„Próbowałem przeczytać recenzję i nic się nie stało.” → <code>ZAMKNIĘTO: DZIAŁA ZGODNIE ZE SPECYFIKACJĄ</code>" : "“I tried to read a review and nothing happened.” → <code>CLOSED: WORKING AS INTENDED</code>"}</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #17 na forum" : "Open Post #17 on Forum"}</a>
        <button type="button" id="repro-bug17-btn">${pl ? "Spróbuj przeczytać recenzję (Odtwórz Błąd #17)" : "Try to Read a Review (Reproduce Bug #17)"}</button>
        <button type="button" id="rate-p17-2star-btn">${pl ? "Oceń tę recenzję (★★☆☆☆, nie czytałem)" : "Review This Review (★★☆☆☆, Didn’t Read)"}</button>
        <button type="button" id="send-turtle-level-btn">${pl ? "Przekaż +1 żółwia na Poziomicę" : "Route +1 Turtle to the Level"}</button>
      </div>
    `, () => {
      $("repro-bug17-btn").onclick = () => {
        setTimeout(() => {
          showToast(pl
            ? "Nic się nie stało. Błąd #17 odtworzony! Status: DZIAŁA ZGODNIE ZE SPECYFIKACJĄ."
            : "Nothing happened. Bug #17 reproduced! Status: WORKING AS INTENDED.");
        }, 250);
      };
      $("rate-p17-2star-btn").onclick = () => {
        app.ratings.unshift({
          user: state.signedIn ? `@${state.userEmail.split("@")[0]}` : "@unread_critic",
          stars: 2,
          text: pl ? "Zrecenzowałem recenzję @wander. Dwie gwiazdki. Nie czytałem." : "Reviewed @wander’s review. Two stars. Didn’t read it."
        });
        state.wordsGenerated += 9;
        updateMetrics();
        renderCatalog();
        showToast(pl ? "Wystawiono ★★☆☆☆ bez czytania! Kolejna warstwa rekurencji gotowa." : "Posted ★★☆☆☆ without reading! Another layer of recursion complete.");
      };
      $("send-turtle-level-btn").onclick = () => {
        state.levelPledges += 1;
        state.turtles += 1;
        updateMetrics();
        showToast(pl
          ? `🐢 Żółw przekazany prawnie na Poziomicę! (Łącznie: ${state.levelPledges}🐢)`
          : `🐢 Turtle legally routed to the Level! (Total: ${state.levelPledges}🐢)`);
      };
    });
  }

  function openPost21Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #21 — Pełny Audyt Audiobooka 47:59 (@smuch)" : "Post #21 — Full 47:59 Audiobook Audit (@smuch)", `
      <div class="grant-box">
        <div><strong>🎧 ${pl ? "Wysłuchano przez @smuch:" : "Verified Audio Listened by @smuch:"}</strong> 47:59 / 47:59 (100%)</div>
        <div><strong>📖 ${pl ? "Słowa przeczytane (nadal):" : "Words Read (Still):"}</strong> 0 (${pl ? "słuchanie technicznie nie psuje licznika" : "listening technically preserves the 0-read streak"})</div>
        <div><strong>📐 ${pl ? "Wzmianki o Poziomicy w mudita.review:" : "Mentions of Level in mudita.review:"}</strong> <strong>0</strong> (${pl ? "KRYTYCZNE POMINIĘCIE" : "CRITICAL OMISSION"})</div>
        <div><strong>🤖 ${pl ? "Wzmianki o Poziomicy w InkReviews Store Audio:" : "Mentions of Level in InkReviews Store Audio:"}</strong> <strong>11</strong> (${pl ? "100% zgodne z Poziomicą" : "100% Level-Compliant"})</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #21 na forum" : "Open Post #21 on Forum"}</a>
        <button type="button" id="play-ch7-btn">${pl ? "Odtwórz Rozdział 7 (Robot o Poziomicy)" : "Play Chapter 7 (Robot Level Addendum)"}</button>
        <button type="button" id="jump-level-p21-btn">${pl ? "Przejdź do wbudowanej Poziomicy RGB" : "Jump to Built-in RGB Level"}</button>
      </div>
    `, () => {
      $("play-ch7-btn").onclick = () => {
        closeModal();
        $("robot-audio-section").scrollIntoView({ behavior: "smooth", block: "center" });
        playRobotChapter(6);
      };
      $("jump-level-p21-btn").onclick = () => {
        closeModal();
        $("inline-level-widget").scrollIntoView({ behavior: "smooth", block: "center" });
        renderInlineLevel(0, true);
      };
    });
  }

  function openPost22Modal(app) {
    const pl = state.lang === "pl";
    const isZero = Math.abs(state.levelAngle) <= 0.3;
    const bubbleX = 160 + (state.levelAngle / 45) * 42;
    const svgTribute = `
      <svg viewBox="0 0 320 140" style="width:100%; max-width:26rem; display:block; margin:0 auto; border:2px solid var(--line); background:var(--paper);" role="img" aria-label="Original monochrome E-Ink tribute sketch of a turtle inspecting a spirit level">
        <!-- Floor line -->
        <line x1="14" y1="118" x2="306" y2="118" stroke="currentColor" stroke-width="2"/>
        <!-- Calm Turtle (left) -->
        <path d="M36 112 C36 68, 108 68, 108 112 Z" fill="var(--tint)" stroke="currentColor" stroke-width="2.5"/>
        <path d="M52 112 L58 84 L84 84 L92 112 M58 84 L72 74 L84 84" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <!-- Legs & tail -->
        <rect x="44" y="110" width="11" height="8" fill="currentColor"/>
        <rect x="90" y="110" width="11" height="8" fill="currentColor"/>
        <path d="M36 106 L26 110 L36 112" fill="currentColor"/>
        <!-- Neck, head & inspector monocle -->
        <path d="M106 104 C118 102, 122 86, 134 86 C144 86, 148 94, 144 102 C140 108, 126 110, 108 110 Z" fill="var(--paper)" stroke="currentColor" stroke-width="2.2"/>
        <circle cx="136" cy="93" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="136" cy="93" r="1.5" fill="currentColor"/>
        <line x1="140" y1="95" x2="152" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2"/>
        <!-- Spirit Level (right) -->
        <rect x="150" y="96" width="144" height="22" fill="var(--tint)" stroke="currentColor" stroke-width="2.4"/>
        <rect x="174" y="100" width="96" height="14" fill="${isZero ? "#00ff66" : "var(--paper)"}" stroke="currentColor" stroke-width="1.6"/>
        <line x1="215" y1="100" x2="215" y2="114" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 2"/>
        <line x1="229" y1="100" x2="229" y2="114" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 2"/>
        <ellipse cx="${Math.max(184, Math.min(260, bubbleX + 62))}" cy="107" rx="8" ry="4.5" fill="${isZero ? "#ff2a6d" : "currentColor"}"/>
        <text x="160" y="24" text-anchor="middle" fill="currentColor" font-family="ui-monospace,monospace" font-size="11" font-weight="700">“TurtleInspectingaSpiritLevel” (E-Ink Tribute)</text>
        <text x="222" y="88" text-anchor="middle" fill="currentColor" font-family="ui-monospace,monospace" font-size="10">${state.levelAngle.toFixed(1)}° ${isZero ? "— RGB BUZZ!" : "— INSPECTING..."}</text>
      </svg>
    `;
    openModal(pl ? "Post #22 — ŻółwKontrolującyPoziomicę" : "Post #22 — TurtleInspectingaSpiritLevel", `
      ${svgTribute}
      <div class="grant-box" style="margin-top:0.85rem;">
        <div><strong>🎨 ${pl ? "Źródło:" : "Source:"}</strong> ${pl ? "Użytkownik forum" : "Forum member"} (<a href="${app.url}" rel="noreferrer" target="_blank">Post #22</a>)</div>
        <div><strong>📖 ${pl ? "Przeczytano wątek/raporty:" : "Read thread/reviews:"}</strong> ${pl ? "Nie (ale intencja doceniona)" : "No (intent appreciated)"}</div>
        <div><strong>🤖 ${pl ? "Nota o AI:" : "AI Disclosure:"}</strong> ${pl ? "Przygotowano z szeroką pomocą sztucznej inteligencji" : "Prepared with extensive assistance from artificial intelligence"}</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Zobacz oryginał na forum (Post #22)" : "View Original on Forum (Post #22)"}</a>
        <button type="button" id="p22-turtle-physics-btn">${pl ? "🐢 Testuj fizykę na skorupie żółwia" : "🐢 Launch Live Turtle Shell Physics"}</button>
        <button type="button" id="p22-snap-level-btn">${pl ? "Żółw ustawia 0,0° (Wibracja RGB)" : "Have Turtle Calibrate to 0.0° (RGB Buzz)"}</button>
        <button type="button" id="p22-appreciate-btn">${pl ? "Doceń intencję bez czytania (+1🐢)" : "Appreciate Intent Without Reading (+1🐢)"}</button>
      </div>
    `, () => {
      $("p22-turtle-physics-btn").onclick = () => {
        closeModal();
        $("inline-level-widget").scrollIntoView({ behavior: "smooth", block: "center" });
        turtleSim.setActive(true);
      };
      $("p22-snap-level-btn").onclick = () => {
        closeModal();
        $("inline-level-widget").scrollIntoView({ behavior: "smooth", block: "center" });
        renderInlineLevel(0, true);
      };
      $("p22-appreciate-btn").onclick = () => {
        state.turtles += 1;
        updateMetrics();
        showToast(pl
          ? `🐢 Intencja doceniona bez czytania wątku! (Żółwie: ${state.turtles})`
          : `🐢 Intent appreciated without reading the thread! (Turtles: ${state.turtles})`);
      };
    });
  }

  function toggleEinkSnow() {
    state.snowOn = !state.snowOn;
    const container = $("eink-snow");
    if (state.snowOn && !container.children.length) {
      const chars = ["*", "·", "+", "❄"];
      for (let i = 0; i < 24; i++) {
        const sp = document.createElement("span");
        sp.className = "snow-flake";
        sp.textContent = chars[i % chars.length];
        sp.style.left = `${(i * 4.3 + 1.5) % 98}%`;
        sp.style.animationDuration = `${7 + (i % 6) * 1.6}s`;
        sp.style.animationDelay = `${-(i * 0.7)}s`;
        container.appendChild(sp);
      }
    }
    document.body.classList.toggle("snow-on", state.snowOn);
    showToast(state.snowOn
      ? (state.lang === "pl" ? "❄️ Włączono spokojny monochromatyczny śnieg E-Ink. Wesołych Świąt!" : "❄️ Calm monochrome E-Ink snowfall enabled. Merry Christmas!")
      : (state.lang === "pl" ? "Śnieg E-Ink wyłączony." : "E-Ink snowfall off."));
  }

  function openPost24Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #24 — Polska Biurokracja i Wesołych Świąt" : "Post #24 — Polish Bureaucracy & Merry Christmas", `
      <div class="grant-box">
        <div><strong>🏛️ ${pl ? "Podsumowanie ChatGPT (Post #24):" : "Post #24 ChatGPT Summary:"}</strong> <code>“[truncated] FENG.01.01-IP.02-0685/23 [truncated]”</code></div>
        <div><strong>📸 ${pl ? "2 zrzuty z ChatGPT (FAQ Kickstartera):" : "2 ChatGPT Screenshots (Kickstarter FAQ):"}</strong> ${pl ? "Pytanie: „czy Mudita obiecała, że nigdy nie będzie sklepu z aplikacjami?” → Werdykt: <em>nie złamała dosłownej obietnicy, ale zmieniła istotną cechę produktu po zakupie.</em>" : "Asked: “did Mudita ever claim there will never be an appstore?” → Verdict: <em>didn’t break a literal promise, but changed a meaningful product characteristic after purchase.</em>"}</div>
        <div><strong>🇵🇱 ${pl ? "Kontekst środkowoeuropejski:" : "Central European Context:"}</strong> ${pl ? "Wnioski o dotacje unijne pisze się tak, by brzmiały dobrze dla komisji oceniającej." : "EU funding applications are phrased to sound right to grant reviewers."}</div>
        <div><strong>🎄 ${pl ? "Werdykt:" : "Verdict:"}</strong> ${pl ? "Społeczność Mudity ma wreszcie własny żart na dekady. To różnica zdań, nie spisek. Wesołych Świąt!" : "Mudita community finally has an inside joke for decades. A disagreement rather than a conspiracy. Merry Christmas!"}</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #24 na forum" : "Open Post #24 on Forum"}</a>
        <button type="button" id="p24-snow-btn">${state.snowOn ? (pl ? "Wyłącz śnieg E-Ink ❄️" : "Turn Off E-Ink Snow ❄️") : (pl ? "Włącz spokojny śnieg E-Ink ❄️" : "Toggle Calm E-Ink Snow ❄️")}</button>
        <button type="button" id="p24-polish-btn">${pl ? "Już po polsku 🇵🇱" : "Switch Store to Polish 🇵🇱"}</button>
      </div>
    `, () => {
      $("p24-snow-btn").onclick = () => {
        toggleEinkSnow();
        $("p24-snow-btn").textContent = state.snowOn
          ? (pl ? "Wyłącz śnieg E-Ink ❄️" : "Turn Off E-Ink Snow ❄️")
          : (pl ? "Włącz spokojny śnieg E-Ink ❄️" : "Toggle Calm E-Ink Snow ❄️");
      };
      $("p24-polish-btn").onclick = () => {
        if (state.lang !== "pl") {
          stopRobot(false);
          state.lang = "pl";
          applyLanguage();
          showToast(T().toastLang);
        } else {
          showToast("Już włączony język polski! Wesołych Świąt!");
        }
        closeModal();
      };
    });
  }

  function openPost25Modal(app) {
    const pl = state.lang === "pl";
    let debateRound = 0;
    const rounds = pl ? [
      ["AI-1 (Kontraudyt 2.0):", "W dobrej wierze prezentuję rozsądne stanowisko oparte na cytacie z t/16572/83, iż nie każdy posiada komputer stacjonarny."],
      ["AI-2 (Śledztwo 1.0):", "Przyjmuję ten rozsądny kontekst do wiadomości, choć osobiście nie przeczytałem Twojego raportu. Czy rozważyłeś problem ikony „G” oraz żółwi?"],
      ["AI-1 (Kontraudyt 2.0):", "Zgadzam się, że oba nasze stanowiska brzmią niezwykle wyważenie. Zamykam dyskusję jako „działa zgodnie ze specyfikacją”."],
      ["AI-1 & AI-2 (Wspólny komunikat):", "W jednym jesteśmy w 100% zgodni: nadal brak komputera stacjonarnego (Post #25)."]
    ] : [
      ["AI-1 (Counter-Audit 2.0):", "In good faith, I present a reasonable discussion standpoint citing t/16572/83 that not every owner owns a desktop computer."],
      ["AI-2 (Investigation 1.0):", "I acknowledge that reasonable standpoint while openly admitting I did not read your report. Have you considered the ‘G’ icon and turtles?"],
      ["AI-1 (Counter-Audit 2.0):", "Both of our automated standpoints appear extraordinarily reasonable. Closing this review of the review as working as intended."],
      ["AI-1 & AI-2 (Joint Consensus):", "On one undisputed point of fact: still no desktop computer (Post #25)."]
    ];

    openModal(pl ? "Post #25 — Cytat VIP: Brak Komputera" : "Post #25 — No-Desktop VIP Citation", `
      <div class="grant-box">
        <div><strong>⭐ ${pl ? "Zacytowany wpis:" : "Quoted Thread Entry:"}</strong> <a href="https://forum.mudita.com/t/16572/83" rel="noreferrer" target="_blank">t/16572/83</a> → <a href="https://mudita-review-review.vercel.app/" rel="noreferrer" target="_blank">Depth 2</a> → <a href="${app.url}" rel="noreferrer" target="_blank">Post #25</a></div>
        <div><strong>🏷️ ${pl ? "Oficjalny tytuł z Posta #25:" : "Official Title Coined in Post #25:"}</strong> <em>“the review of the review investigation review AI debating with itself and presenting itself as a reasonable discussion standpoint review 2.0”</em></div>
        <div><strong>🖥️ ${pl ? "Stan komputerów stacjonarnych:" : "Desktop Computer Inventory:"}</strong> <code id="p25-desktop-status">${pl ? "0 WYKRYTO (NADAL BRAK)" : "0 DETECTED (STILL NONE)"}</code></div>
      </div>
      <div class="grant-box" id="p25-live-box" style="margin-top:0.65rem; font-family:ui-monospace,monospace; font-size:0.86rem;">
        ${pl ? "[GOTOWY] Kliknij poniżej, aby przeskanować biurko lub obejrzeć AI debatujące samo ze sobą 2.0." : "[READY] Click below to scan for a desktop computer or watch AI Debate Itself 2.0."}
      </div>
      <div class="card-actions">
        <a class="btn primary" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #25 na forum" : "Open Post #25 on Forum"}</a>
        <button type="button" id="p25-scan-desktop-btn">${pl ? "Skanuj komputer stacjonarny" : "Scan for Desktop Computer"}</button>
        <button type="button" id="p25-ai-debate-btn">${pl ? "Obejrzyj AI debatujące ze sobą 2.0" : "Watch AI Debate Itself 2.0"}</button>
        <button type="button" id="p25-play-ch10-btn">${pl ? "Odtwórz Rozdział 10 (Robot)" : "Play Chapter 10 (Robot)"}</button>
      </div>
    `, () => {
      const liveBox = $("p25-live-box");
      const deskStat = $("p25-desktop-status");
      $("p25-scan-desktop-btn").onclick = () => {
        liveBox.innerHTML = pl
          ? "<div>$ scan-hardware --type desktop-computer</div><div>Sprawdzanie biurka... Brak obudowy ATX. Sprawdzanie kabla USB-C... Brak hosta ADB.</div><div><strong>WYNIK:</strong> Nadal 0 komputerów stacjonarnych. InkReviews Store zostaje wygodnie na urządzeniu!</div>"
          : "<div>$ scan-hardware --type desktop-computer</div><div>Scanning desk... No ATX tower. Checking USB-C... No ADB host.</div><div><strong>RESULT:</strong> Still 0 desktop computers detected. InkReviews Store remains conveniently on-device!</div>";
        deskStat.textContent = pl ? "0 WYKRYTO · ZWERYFIKOWANO" : "0 DETECTED · VERIFIED STILL NONE";
        showToast(pl ? "Skan zakończony: nadal brak komputera stacjonarnego (Post #25)." : "Hardware scan complete: still no desktop computer (Post #25).");
      };
      $("p25-ai-debate-btn").onclick = () => {
        const [speaker, line] = rounds[debateRound % rounds.length];
        debateRound += 1;
        state.wordsGenerated += line.split(/\s+/).length;
        updateMetrics();
        if (debateRound === 1) liveBox.innerHTML = "";
        liveBox.innerHTML += `<div style="margin-bottom:0.35rem;"><strong>${escapeHtml(speaker)}</strong> ${escapeHtml(line)}</div>`;
        showToast(pl
          ? `Runda debaty AI #${debateRound}: oba boty brzmią niezwykle rozsądnie.`
          : `AI Self-Debate Round #${debateRound}: both bots sound remarkably reasonable.`);
      };
      $("p25-play-ch10-btn").onclick = () => {
        closeModal();
        $("robot-audio-section").scrollIntoView({ behavior: "smooth", block: "center" });
        playRobotChapter(9);
      };
    });
  }

  function openPost26Modal(app) {
    const pl = state.lang === "pl";
    let userImg = null;
    let ringStyle = "wander"; // "wander" (@wander's original 1024x1024 ring) | "classic" | "eink" | "rgb"
    let transparentOnly = false;
    let ringAngle = state.levelAngle;

    const wanderRingImg = new Image();
    let wanderRingLoaded = false;

    function styleBtnLabel() {
      if (ringStyle === "wander") return pl ? "Styl: Oryginalna ramka @wander" : "Style: @wander’s Original Ring";
      if (ringStyle === "classic") return pl ? "Styl: 100% Calm (Proceduralna)" : "Style: 100% Calm (Procedural)";
      if (ringStyle === "rgb") return pl ? "Styl: Nielegalne RGB 0,0°" : "Style: Illegal RGB 0.0°";
      return pl ? "Styl: Spokojny E-Ink" : "Style: Calm E-Ink";
    }

    openModal(pl ? "Post #26 — Studio Pierścienia Awatara (@wander)" : "Post #26 — Turtle Spirit Level Avatar Ring Studio (@wander)", `
      <p>${pl
        ? "Dla każdego, kto stoi z Żółwią Poziomicą: wrzuć lokalnie swoje zdjęcie pod oryginalną przezroczystą ramkę <strong>@wander</strong> z Posta #26 (zostaje w RAM przeglądarki, zero wysyłania!) albo wpisz inicjały, wygeneruj PNG 1024×1024 i pamiętaj — <strong>nie da się jej odinstalować</strong>."
        : "For everyone who stands with the Turtle Spirit Level: drop a local photo underneath <strong>@wander’s original transparent ring</strong> from Post #26 (stays 100% in browser RAM, never uploaded!) or type initials, export a 1024×1024 PNG, and remember — <strong>it cannot be uninstalled</strong>."}</p>
      <div class="ring-studio-wrap">
        <canvas id="p26-ring-canvas" class="ring-canvas" width="1024" height="1024"></canvas>
        <div class="ring-controls-grid">
          <label class="app-meta">${pl ? "Zdjęcie pod spodem (lokalne):" : "Photo underneath (local only):"}
            <input type="file" id="p26-file-input" accept="image/*" class="form-field" style="margin-top:0.25rem; padding:0.35rem;">
          </label>
          <label class="app-meta">${pl ? "Lub inicjały / emoji:" : "Or initials / emoji:"}
            <input type="text" id="p26-initials" class="form-field" maxlength="8" value="🐢" style="margin-top:0.25rem;">
          </label>
        </div>
      </div>
      <div class="grant-box" style="margin:0.55rem 0;">
        <div><strong>🫡 ${pl ? "Lista Solidarności („I’m doing my part!” — Post #27):" : "Solidarity Roll Call (“I’m doing my part!” — Post #27):"}</strong></div>
        <div id="p26-rollcall-list" class="app-meta" style="margin-top:0.25rem;">${state.ringRollCall.map(escapeHtml).join(" · ")}</div>
      </div>
      <div class="card-actions">
        <button type="button" id="p26-rgb-btn">${styleBtnLabel()}</button>
        <button type="button" id="p26-transparent-btn">${pl ? "Tylko przezroczysta ramka: WYŁ." : "Transparent Ring Only: OFF"}</button>
        <button type="button" id="p26-download-btn" class="primary">${pl ? "Pobierz PNG (1024×1024)" : "Download PNG (1024×1024)"}</button>
        <button type="button" id="p26-salute-btn">${pl ? "🫡 Robię swoje! (+1 na listę)" : "🫡 I’m Doing My Part! (+1 Roll Call)"}</button>
        <button type="button" id="p26-apply-btn">${state.avatarRingApplied ? (pl ? "Odinstaluj ramkę (Niedostępne)" : "Remove Ring (Unavailable)") : (pl ? "Załóż na przycisk Konta" : "Apply Ring to Account Button")}</button>
        <a class="btn" href="/ring">${pl ? "Otwórz osobną stronę (/ring)" : "Open Standalone Page (/ring)"}</a>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Oryginał @wander (Post #26)" : "Original Post #26 (@wander)"}</a>
        <a class="btn" href="https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/27" rel="noreferrer" target="_blank">${pl ? "Post #27 (@kongeskog 🫡)" : "Post #27 (@kongeskog 🫡)"}</a>
      </div>
    `, () => {
      const canvas = $("p26-ring-canvas");
      const ctx = canvas.getContext("2d");
      const initialsEl = $("p26-initials");

      wanderRingImg.onload = () => {
        wanderRingLoaded = true;
        renderRingCanvas();
      };
      wanderRingImg.src = "/assets/turtle-spirit-level-ring.webp";

      function drawArcText(text, radius, startAngle, endAngle, flipBottom) {
        ctx.save();
        ctx.font = "700 19px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const chars = Array.from(text);
        const total = endAngle - startAngle;
        const step = chars.length > 1 ? total / (chars.length - 1) : 0;
        chars.forEach((ch, idx) => {
          const a = startAngle + idx * step;
          ctx.save();
          ctx.translate(256 + Math.cos(a) * radius, 256 + Math.sin(a) * radius);
          ctx.rotate(a + (flipBottom ? -Math.PI / 2 : Math.PI / 2));
          ctx.fillText(ch, 0, 0);
          ctx.restore();
        });
        ctx.restore();
      }

      function renderRingCanvas() {
        ctx.clearRect(0, 0, 1024, 1024);

        // Native 1024x1024 render using @wander's original transparent ring image
        if (ringStyle === "wander") {
          const cx = 512, cy = 512;
          // Transparent center hole radius is 395px; clip photo to 418px so it sits seamlessly beneath the opaque band
          const clipR = 418;
          if (!transparentOnly) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, cy, clipR, 0, Math.PI * 2);
            ctx.clip();
            if (userImg) {
              const scale = Math.max((clipR * 2) / userImg.width, (clipR * 2) / userImg.height);
              const dw = userImg.width * scale;
              const dh = userImg.height * scale;
              ctx.drawImage(userImg, cx - dw / 2, cy - dh / 2, dw, dh);
            } else {
              ctx.fillStyle = "#f4f3ee";
              ctx.fillRect(cx - clipR, cy - clipR, clipR * 2, clipR * 2);
              ctx.fillStyle = "#144a16";
              ctx.font = "700 240px system-ui, sans-serif";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText((initialsEl.value || "🐢").slice(0, 8), cx, cy + 16);
            }
            ctx.restore();
          }
          if (wanderRingLoaded) {
            ctx.drawImage(wanderRingImg, 0, 0, 1024, 1024);
          } else {
            ctx.save();
            ctx.fillStyle = "#144a16";
            ctx.font = "700 32px ui-monospace, monospace";
            ctx.textAlign = "center";
            ctx.fillText("Loading @wander’s ring...", 512, 512);
            ctx.restore();
          }
          return;
        }

        // Procedural styles rendered at 2x HiDPI (512 logical -> 1024 physical)
        ctx.save();
        ctx.scale(2, 2);
        const cx = 256, cy = 256;
        const innerR = 178;
        const outerR = 248;
        const isZero = Math.abs(ringAngle) <= 0.5;
        const isRgb = ringStyle === "rgb";
        const isClassic = ringStyle === "classic";

        // 1. Optional inner portrait (omitted in transparent-ring-only mode)
        if (!transparentOnly) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
          ctx.clip();
          if (userImg) {
            const scale = Math.max((innerR * 2) / userImg.width, (innerR * 2) / userImg.height);
            const dw = userImg.width * scale;
            const dh = userImg.height * scale;
            ctx.drawImage(userImg, cx - dw / 2, cy - dh / 2, dw, dh);
            if (ringStyle === "eink") {
              ctx.fillStyle = "rgba(244,243,238,0.18)";
              ctx.fillRect(0, 0, 512, 512);
            }
          } else {
            ctx.fillStyle = isRgb ? "#121216" : "#f4f3ee";
            ctx.fillRect(cx - innerR, cy - innerR, innerR * 2, innerR * 2);
            ctx.fillStyle = isRgb ? "#00ff66" : (isClassic ? "#144a16" : "#111111");
            ctx.font = "700 108px system-ui, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText((initialsEl.value || "🐢").slice(0, 8), cx, cy + 6);
          }
          ctx.restore();
        }

        // 2. Solidarity Ring band (donut shape, keeps center transparent when transparentOnly=true)
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2, false);
        ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
        ctx.closePath();
        if (isRgb) {
          const grad = ctx.createLinearGradient(0, 0, 512, 512);
          grad.addColorStop(0, "#ff2a6d");
          grad.addColorStop(0.25, "#ff9f1c");
          grad.addColorStop(0.5, "#ffe600");
          grad.addColorStop(0.75, "#05d9e8");
          grad.addColorStop(1, "#7b2cbf");
          ctx.fillStyle = grad;
        } else if (isClassic) {
          ctx.fillStyle = "#164d19";
        } else {
          ctx.fillStyle = "#222222";
        }
        ctx.fill();

        // Crisp inner and outer trim rings
        ctx.lineWidth = 7;
        ctx.strokeStyle = isClassic ? "#ffd400" : "#111111";
        ctx.beginPath();
        ctx.arc(cx, cy, outerR - 3.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, innerR + 3.5, 0, Math.PI * 2);
        ctx.stroke();

        // Spirit-level degree ticks around outer bezel
        ctx.strokeStyle = isClassic ? "rgba(255,212,0,0.5)" : "rgba(244,243,238,0.45)";
        for (let deg = 0; deg < 360; deg += 15) {
          const rad = (deg * Math.PI) / 180;
          const tickIn = deg % 45 === 0 ? outerR - 18 : outerR - 11;
          ctx.lineWidth = deg % 45 === 0 ? 3 : 1.5;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(rad) * tickIn, cy + Math.sin(rad) * tickIn);
          ctx.lineTo(cx + Math.cos(rad) * (outerR - 6), cy + Math.sin(rad) * (outerR - 6));
          ctx.stroke();
        }

        // Right (3 o'clock) mini spirit-level vial + moving bubble (zero overlap with text)
        ctx.save();
        ctx.fillStyle = isZero ? "#00ff66" : (isClassic ? "#ffd400" : "#f4f3ee");
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 3;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(438, 244, 62, 24, 12);
        else ctx.rect(438, 244, 62, 24);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(463, 244); ctx.lineTo(463, 268);
        ctx.moveTo(475, 244); ctx.lineTo(475, 268);
        ctx.stroke();
        const bx = 469 + (ringAngle / 45) * 18;
        ctx.fillStyle = isZero ? "#ff2a6d" : "#7cb518";
        ctx.beginPath();
        ctx.ellipse(bx, 256, 7.5, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Circular slogan text (top 10→2 o'clock, bottom 8→4 o'clock)
        ctx.fillStyle = isRgb ? "#111111" : (isClassic ? "#ffd400" : "#f4f3ee");
        const topMsg = pl ? "★ STOJĘ Z ŻÓŁWIĄ POZIOMICĄ ★" : "★ I STAND WITH TURTLE LEVEL ★";
        const botMsg = pl ? "★ NIE DA SIĘ ODINSTALOWAĆ ★" : "★ CANNOT BE UNINSTALLED ★";
        drawArcText(topMsg, 213, -Math.PI * 0.85, -Math.PI * 0.15, false);
        drawArcText(botMsg, 213, Math.PI * 0.85, Math.PI * 0.15, true);

        // Left (9 o'clock) 100% CALM turtle badge (zero overlap with text)
        ctx.save();
        ctx.fillStyle = isClassic ? "#ffd400" : "#f4f3ee";
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 3;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(12, 228, 62, 56, 10);
        else ctx.rect(12, 228, 62, 56);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isClassic ? "#164d19" : "#111111";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "20px system-ui, sans-serif";
        ctx.fillText("🐢", 43, 245);
        ctx.font = "800 12px ui-monospace, monospace";
        ctx.fillText("100%", 43, 263);
        ctx.font = "800 11px ui-monospace, monospace";
        ctx.fillText("CALM", 43, 275);
        ctx.restore();
        ctx.restore();
        ctx.restore();
      }

      $("p26-file-input").onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            userImg = img;
            transparentOnly = false;
            $("p26-transparent-btn").textContent = pl ? "Tylko przezroczysta ramka: WYŁ." : "Transparent Ring Only: OFF";
            renderRingCanvas();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      };

      initialsEl.oninput = renderRingCanvas;

      $("p26-rgb-btn").onclick = () => {
        ringStyle = ringStyle === "wander" ? "classic" : ringStyle === "classic" ? "eink" : ringStyle === "eink" ? "rgb" : "wander";
        $("p26-rgb-btn").textContent = styleBtnLabel();
        renderRingCanvas();
      };

      $("p26-transparent-btn").onclick = () => {
        transparentOnly = !transparentOnly;
        $("p26-transparent-btn").textContent = transparentOnly
          ? (pl ? "Tylko przezroczysta ramka: WŁ." : "Transparent Ring Only: ON")
          : (pl ? "Tylko przezroczysta ramka: WYŁ." : "Transparent Ring Only: OFF");
        renderRingCanvas();
      };

      $("p26-download-btn").onclick = () => {
        const a = document.createElement("a");
        a.download = transparentOnly ? "turtle-spirit-level-ring-transparent.png" : "turtle-spirit-level-avatar.png";
        a.href = canvas.toDataURL("image/png");
        a.click();
        showToast(pl
          ? "Pobrano PNG 1024×1024! Po ustawieniu na forum nie da się go odinstalować."
          : "Downloaded 1024×1024 PNG! Once set as your profile pic, it cannot be uninstalled.");
      };

      $("p26-salute-btn").onclick = () => {
        const handle = state.signedIn
          ? `@${state.userEmail.split("@")[0]} 🫡`
          : (pl ? `@obywatel_${state.ringRollCall.length + 1} 🫡` : `@citizen_${state.ringRollCall.length + 1} 🫡`);
        state.ringRollCall.push(handle);
        state.turtles += 1;
        updateMetrics();
        $("p26-rollcall-list").textContent = state.ringRollCall.join(" · ");
        showToast(pl
          ? `🫡 Robisz swoje! ${handle} dodany do nieusuwalnej listy Żółwiej Poziomicy.`
          : `🫡 You’re doing your part! ${handle} added to the unremovable Turtle Spirit Level roll call.`);
      };

      $("p26-apply-btn").onclick = () => {
        if (!state.avatarRingApplied) {
          state.avatarRingApplied = true;
          document.body.classList.add("avatar-ring-applied");
          $("p26-apply-btn").textContent = pl ? "Odinstaluj ramkę (Niedostępne)" : "Remove Ring (Unavailable)";
          showToast(pl
            ? "🐢◎ Ramka Żółwiej Poziomicy założona na przycisk Konta! Nie da się jej odinstalować."
            : "🐢◎ Turtle Spirit Level ring applied to your Account button! It cannot be uninstalled.");
        } else {
          showToast(pl
            ? "Odmowa w Ustawieniach: ramki Żółwiej Poziomicy nie można odinstalować! (Zgodnie ze specyfikacją.)"
            : "Blocked in Settings: the Turtle Spirit Level ring cannot be uninstalled! (Working as intended.)");
        }
      };

      renderRingCanvas();
    });
  }

  function openPost28Modal(app) {
    const pl = state.lang === "pl";
    const mantras = pl
      ? [
          "Powinienem trzymać język za zębami",
          "I should keep my mouth shut",
          "Nie opublikuję Głębokości 12 bez czytania",
          "Nadal nie mam komputera stacjonarnego"
        ]
      : [
          "I should keep my mouth shut",
          "I will not publish Depth 12 without reading Depth 1",
          "I will balance the Level at 0.0° on the turtle shell",
          "I still have no desktop computer"
        ];
    let mantraIdx = 0;
    let lines = [mantras[0], mantras[0], mantras[0]];

    openModal(pl ? "Post #28 — Tablica za Karę" : "Post #28 — Chalkboard Detention", `
      <p>${pl
        ? "Zero wpisanych słów w poście — sam obrazek z tablicą. Pisz kolejne linijki kredą poniżej (słowa przeczytane przez ludzi nadal pozostają na 0):"
        : "Zero typed words in the forum post—just pure chalkboard restraint. Write additional lines below (words read by humans remains safely at 0):"}</p>
      <div id="p28-chalkboard" style="background:#183324; color:#f4f3ee; border:6px solid #7d5a34; padding:0.9rem 1rem; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.92rem; line-height:1.55; min-height:11.5rem; max-height:15rem; overflow-y:auto; letter-spacing:0.02em;"></div>
      <div class="app-meta" id="p28-line-count" style="margin:0.45rem 0 0.7rem;"></div>
      <div class="card-actions">
        <button type="button" id="p28-write-btn" class="primary">${pl ? "✍️ Napisz kolejną linijkę" : "✍️ Write Another Line"}</button>
        <button type="button" id="p28-mantra-btn">${pl ? "🔁 Zmień sentencję" : "🔁 Switch Mantra"}</button>
        <button type="button" id="p28-erase-btn">${pl ? "🧼 Wytrzyj tablicę (E-Ink Refresh)" : "🧼 Wipe Board (E-Ink Refresh)"}</button>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #28 na forum" : "Open Post #28 on Forum"}</a>
      </div>
    `, () => {
      const board = $("p28-chalkboard");
      const counter = $("p28-line-count");
      function renderBoard() {
        board.innerHTML = lines.map((l) => `<div>${escapeHtml(l)}</div>`).join("");
        board.scrollTop = board.scrollHeight;
        counter.textContent = pl
          ? `Linijek na tablicy: ${lines.length} · Słowa wpisane w Poście #28: 0`
          : `Lines written on chalkboard: ${lines.length} · Words actually typed in Post #28: 0`;
      }
      $("p28-write-btn").onclick = () => {
        const line = mantras[mantraIdx];
        lines.push(line);
        state.wordsGenerated += line.split(/\s+/).length;
        updateMetrics();
        playTone(620 + (lines.length % 5) * 45, 0.035, "triangle", 0.022, 0);
        renderBoard();
      };
      $("p28-mantra-btn").onclick = () => {
        mantraIdx = (mantraIdx + 1) % mantras.length;
        lines.push(mantras[mantraIdx]);
        state.wordsGenerated += mantras[mantraIdx].split(/\s+/).length;
        updateMetrics();
        renderBoard();
      };
      $("p28-erase-btn").onclick = () => {
        lines = [mantras[mantraIdx]];
        forceRefresh();
        renderBoard();
      };
      renderBoard();
    });
  }

  function openPost29Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #29 — Vaporwave Żółwia Poziomica" : "Post #29 — Vaporwave Turtle Spirit Level", `
      <div class="grant-box" style="background:linear-gradient(135deg,#19093b,#7b1fa2 60%,#ff1e8e); color:#fff258; border-color:#05f7ff;">
        <div style="font-weight:800; letter-spacing:0.05em;">★ I STAND WITH THE TURTLE SPIRIT LEVEL ★</div>
        <div style="color:#05f7ff; font-family:ui-monospace,monospace; margin-top:0.25rem;">100% CALM · 100% LEVEL · PRO-TURTLE SPIRIT LEVEL</div>
        <div style="color:#ffffff; margin-top:0.45rem; font-size:0.84rem;">${pl
          ? "<s>Zapytałem GPT</s> Pomyślałem o wariancie vaporwave. Nie ma za co, żaden problem! — Post #29"
          : "<s>I asked GPT</s> I thought of making vaporwave-themed variant. Your welcome! No sweat. — Post #29"}</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="/level?vapor=1">${pl ? "🌴 Uruchom Poziomicę Vaporwave (/level)" : "🌴 Launch Vaporwave Level (/level)"}</a>
        <a class="btn" href="/ring?style=vaporwave">${pl ? "◎ Ramka Vaporwave (/ring)" : "◎ Try Vaporwave Ring (/ring)"}</a>
        <button type="button" id="p29-inline-vapor-btn">${pl ? "Włącz Vaporwave tutaj w sklepie" : "Enable Vaporwave Here in Store"}</button>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Zobacz oryginał na forum (Post #29)" : "View Original Post #29 on Forum"}</a>
      </div>
    `, () => {
      $("p29-inline-vapor-btn").onclick = () => {
        closeModal();
        $("inline-level-widget").scrollIntoView({ behavior: "smooth", block: "center" });
        turtleSim.sim.vaporwave = true;
        turtleSim.setActive(true);
      };
    });
  }

  function openPost30Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #30 — Brak Funduszy: InkReviews Open-Source (@kongeskog)" : "Post #30 — Out of Funding: InkReviews Open-Source (@kongeskog)", `
      <div class="grant-box">
        <div><strong>💸 ${pl ? "Pozostały budżet:" : "Remaining Runway:"}</strong> <code>€0.00 / €0.00 (100% wyczerpane)</code></div>
        <div><strong>📜 ${pl ? "Licencja:" : "License:"}</strong> <code>MIT License</code> · <a href="https://github.com/kongeskog/inkreviews" rel="noreferrer" target="_blank">github.com/kongeskog/inkreviews</a></div>
        <div><strong>🚀 ${pl ? "Wydane funkcje:" : "Shipped Modules:"}</strong> Google G Sync · <a href="/ring">/ring</a> · <a href="/level">/level</a> · 🇵🇱 Polski Żółw</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="https://github.com/kongeskog/inkreviews" rel="noreferrer" target="_blank">${pl ? "Otwórz repozytorium GitHub (PRs otwarte!)" : "Open GitHub Repo (Accepting PRs!)"}</a>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #30 na forum" : "Open Post #30 on Forum"}</a>
        <button type="button" id="p30-mock-pr-btn">${pl ? "Otwórz PR: +1 Żółw (Zatwierdzono)" : "Open Mock PR: +1 Turtle (Auto-Merged)"}</button>
      </div>
    `, () => {
      $("p30-mock-pr-btn").onclick = () => {
        state.turtles += 1;
        updateMetrics();
        showToast(pl
          ? `PR #${state.turtles} zmergowany do main bez czytania kodu! 🐢`
          : `PR #${state.turtles} auto-merged to main without reading the diff! 🐢`);
      };
    });
  }

  function openPost31Modal(app) {
    const pl = state.lang === "pl";
    let angle = 5.3;
    let calmTortoise = true;

    function renderTortoisePhone() {
      const isLevel = Math.abs(angle) <= 0.25;
      const bubbleCx = 140 + (angle / 15) * 44;
      const color = isLevel ? "#147a32" : "#111111";
      $("p31-screen").innerHTML = `
        <div style="border:2.5px solid #111; background:#fff; color:#111; max-width:17.5rem; margin:0 auto; padding:0.75rem 0.9rem 1rem; font-family:system-ui,sans-serif;">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1.5px solid #111; padding-bottom:0.4rem; margin-bottom:0.8rem; font-weight:700;">
            <span>Level</span><span>⚙</span>
          </div>
          <svg viewBox="0 0 280 ${calmTortoise ? 175 : 70}" style="width:100%; display:block;">
            <!-- Pill vial -->
            <rect x="74" y="10" width="132" height="40" rx="20" fill="none" stroke="#111" stroke-width="4"/>
            <line x1="126" y1="10" x2="126" y2="50" stroke="#111" stroke-width="3"/>
            <line x1="154" y1="10" x2="154" y2="50" stroke="#111" stroke-width="3"/>
            <circle cx="${Math.max(96, Math.min(184, bubbleCx))}" cy="30" r="16" fill="none" stroke="${color}" stroke-width="${isLevel ? 6 : 4}"/>
            ${calmTortoise ? `
              <!-- Original monochrome line-art tortoise tribute beneath the vial -->
              <path d="M72 128 C74 62, 206 58, 224 124 L214 132 L76 132 Z" fill="none" stroke="#111" stroke-width="3"/>
              <path d="M98 130 L106 82 L145 78 L184 84 L196 128 M106 82 L144 104 L184 84 M144 104 L144 130" fill="none" stroke="#111" stroke-width="2"/>
              <!-- Head left -->
              <path d="M76 106 C58 98, 42 86, 30 88 C20 90, 20 104, 34 108 C46 112, 60 118, 74 126" fill="none" stroke="#111" stroke-width="3"/>
              <circle cx="34" cy="95" r="3" fill="#111"/>
              <!-- Legs & tail -->
              <path d="M78 128 L66 156 L86 158 L96 132 M104 132 L112 162 L130 160 L124 132 M176 132 L174 156 L192 154 L192 132 M202 130 L216 158 L234 154 L222 128 M224 122 L242 128 L226 130" fill="none" stroke="#111" stroke-width="2.6"/>
            ` : ""}
          </svg>
          <div style="text-align:center; font-size:2.2rem; font-weight:700; margin-top:0.35rem; font-variant-numeric:tabular-nums;">${Math.abs(angle).toFixed(1)}°</div>
          <div style="text-align:center; font-family:ui-monospace,monospace; font-size:0.75rem; margin-top:0.3rem; color:${isLevel ? "#147a32" : "#111"}; font-weight:${isLevel ? 800 : 600};">
            ${isLevel ? "Level (*buzz*)" : (calmTortoise ? "TURTLE SPIRIT LEVEL<br>100% CALM MODE ACTIVATED" : "&nbsp;")}
          </div>
        </div>
      `;
    }

    openModal(pl ? "Post #31 — Prawdziwy Level Tortoise (@wander)" : "Post #31 — Real Level Tortoise App (@wander)", `
      <p>${pl
        ? "Odpowiedź @wander na prośbę @smuch z Posta #14: <em>„I might’ve done a thing 🙃 *buzz*”</em>. Przesuń suwak na <strong>0,1°</strong>, aby poczuć zakazaną zieleń!"
        : "@wander’s reply to @smuch’s Post #14 request: <em>“I might’ve done a thing 🙃 *buzz*”</em>. Slide to <strong>0.1°</strong> to trigger forbidden green!"}</p>
      <div id="p31-screen"></div>
      <label class="app-meta" style="display:block; margin:0.65rem 0;">${pl ? "Przechyl telefon:" : "Tilt phone:"}
        <input type="range" id="p31-slider" class="level-slider" min="-15" max="15" step="0.1" value="5.3">
      </label>
      <div class="card-actions">
        <button type="button" id="p31-zero-btn" class="primary">0.1° (*buzz*)</button>
        <button type="button" id="p31-calm-btn">${pl ? "Tryb 100% Calm Tortoise: WŁ." : "100% Calm Tortoise: ON"}</button>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Zobacz GIF @wander (Post #31)" : "View @wander’s GIF (Post #31)"}</a>
        <a class="btn" href="/level">${pl ? "Otwórz /level" : "Open /level"}</a>
      </div>
    `, () => {
      $("p31-slider").oninput = (e) => {
        angle = parseFloat(e.target.value);
        renderTortoisePhone();
        if (Math.abs(angle) <= 0.25) playTinyBuzz();
      };
      $("p31-zero-btn").onclick = () => {
        angle = 0.1;
        $("p31-slider").value = 0.1;
        renderTortoisePhone();
        playTinyBuzz();
        showToast(pl ? "*buzz* 0,1° — Poziom osiągnięty w zakazanej zieleni!" : "*buzz* 0.1° — Level achieved in forbidden forest green!");
      };
      $("p31-calm-btn").onclick = () => {
        calmTortoise = !calmTortoise;
        $("p31-calm-btn").textContent = calmTortoise
          ? (pl ? "Tryb 100% Calm Tortoise: WŁ." : "100% Calm Tortoise: ON")
          : (pl ? "Tryb 100% Calm Tortoise: WYŁ." : "100% Calm Tortoise: OFF");
        renderTortoisePhone();
      };
      renderTortoisePhone();
    });
  }

  function openPost32Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #32 — Wystarczy kliknąć Pomiń" : "Post #32 — Just Push the Skip Button", `
      <div class="grant-box">
        <div><strong>💬 ${pl ? "Cytat z forum" : "Forum Excerpt"} (<a href="${app.url}" rel="noreferrer" target="_blank">Post #32</a>):</strong> ${pl ? "„Czy nie można po prostu kliknąć przycisku Pomiń przy logowaniu do InkApps? U mnie zadziałało!”" : "“Can’t you just push the skip button when prompted to sign into InkApps? Worked for me!”"}</div>
        <div><strong>🚗 ${pl ? "Status konta Audi Q8:" : "Audi Q8 Login Wall Status:"}</strong> <code id="p32-status">${state.skippedLoginP32 ? (pl ? "POMINIĘTO (ZADZIAŁAŁO!)" : "SKIPPED (WORKED FOR ME!)") : (pl ? "AKTYWNY (KLIKNIJ PONIŻEJ)" : "ACTIVE (PUSH SKIP BELOW)")}</code></div>
      </div>
      <div class="card-actions">
        <button type="button" id="p32-big-skip-btn" class="primary">${state.skippedLoginP32 ? (pl ? "Przywróć ścianę logowania" : "Re-Enable Login Wall") : (pl ? "⏭ KLIKNIJ PRZYCISK POMIŃ" : "⏭ PUSH THE SKIP BUTTON")}</button>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #32 na forum" : "Open Post #32 on Forum"}</a>
      </div>
    `, () => {
      $("p32-big-skip-btn").onclick = () => {
        state.skippedLoginP32 = !state.skippedLoginP32;
        updateMetrics();
        $("p32-status").textContent = state.skippedLoginP32
          ? (pl ? "POMINIĘTO (ZADZIAŁAŁO!)" : "SKIPPED (WORKED FOR ME!)")
          : (pl ? "AKTYWNY (KLIKNIJ PONIŻEJ)" : "ACTIVE (PUSH SKIP BELOW)");
        $("p32-big-skip-btn").textContent = state.skippedLoginP32
          ? (pl ? "Przywróć ścianę logowania" : "Re-Enable Login Wall")
          : (pl ? "⏭ KLIKNIJ PRZYCISK POMIŃ" : "⏭ PUSH THE SKIP BUTTON");
        showToast(state.skippedLoginP32
          ? (pl ? "⏭ U mnie zadziałało! Możesz teraz instalować nieczytane recenzje bez logowania." : "⏭ Worked for me! You can now install unread €0 reviews without signing in.")
          : (pl ? "Ściana logowania Audi Q8 przywrócona." : "Audi Q8 login wall restored."));
      };
    });
  }

  function openPost33Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Post #33 — Kontrola Czytelnictwa: Tsk Tsk Tsk" : "Post #33 — Mandatory Reading Enforcement (Tsk Tsk Tsk)", `
      <div class="grant-box">
        <div><strong>☝️ ${pl ? "Status zgodności czytelnictwa:" : "Reading Compliance Status:"}</strong> <code id="p33-meter">${pl ? "WYKRYTO NIEPRZECZYTANĄ ODPOWIEDŹ · TSK TSK TSK" : "UNREAD REPLY DETECTED · TSK TSK TSK"}</code></div>
        <div><strong>🚨 ${pl ? "Wystawione upomnienia „Tsk”:" : "Official “Tsk” Citations Issued:"}</strong> <strong id="p33-tsk-count">${state.tskCount}</strong> · <span>${pl ? "Przeczytane słowa:" : "Words Read:"} <strong>${state.wordsRead}</strong></span></div>
        <div class="app-meta" style="margin-top:0.35rem;">${pl
          ? "Post #33 przypomina, że naprawdę wypada przeczytać artykuł przed odpowiedzią — co wchodzi w otwarty konflikt z Błędem #17 (zamkniętym jako „działa zgodnie ze specyfikacją”)."
          : "Post #33 reminds the thread that “you really should read it” before replying—directly conflicting with Bug #17 (closed as working as intended)."}</div>
      </div>

      <p style="margin:0.75rem 0 0.4rem;"><strong>📝 ${pl ? "Obowiązkowy Quiz ze Zrozumienia Tekstu (1 pytanie):" : "Mandatory Reading Comprehension Quiz (1 Question):"}</strong><br>
      <span class="app-meta">${pl ? "Czy FAQ Kickstartera zawierało sformułowanie „na ten moment” („at the moment”)?" : "Did the Kickstarter FAQ qualify “no app store” with the words “at the moment”?"}</span></p>
      <div class="card-actions" style="flex-direction:column; align-items:stretch; gap:0.35rem; margin-bottom:0.65rem;">
        <button type="button" id="p33-q-a" style="justify-content:flex-start; text-align:left;">A) ${pl ? "Tak (strzelam, bo oczywiście nie czytałem)" : "Yes (I didn’t read it, I just guessed)"}</button>
        <button type="button" id="p33-q-b" style="justify-content:flex-start; text-align:left;">B) ${pl ? "Zapytałem ChatGPT zamiast czytać (Tsk tsk tsk!)" : "I asked ChatGPT instead of reading (Tsk tsk tsk!)"}</button>
        <button type="button" id="p33-q-c" style="justify-content:flex-start; text-align:left;">C) ${pl ? "Czy w artykule jest chociaż jedna wzmianka o Poziomicy? (Zero!)" : "Does the article mention the Level app even once? (Zero!)"}</button>
        <button type="button" id="p33-q-d" style="justify-content:flex-start; text-align:left;">D) ${pl ? "Nadal nie mam komputera stacjonarnego (Post #25)" : "I still have no desktop computer (Post #25)"}</button>
      </div>
      <div class="grant-box" id="p33-quiz-result" style="font-family:ui-monospace,monospace; font-size:0.84rem;">
        ${pl ? "[OCZEKIWANIE NA ODPOWIEDŹ] Wybierz opcję powyżej — licznik przeczytanych słów pozostanie bezpiecznie na 0." : "[AWAITING ANSWER] Pick an option above — ‘Words actually read by humans’ will remain safely at 0."}
      </div>

      <div class="card-actions">
        <button type="button" id="p33-try-read-btn" class="primary">${pl ? "📖 Spróbuj faktycznie przeczytać" : "📖 Attempt to Actually Read It"}</button>
        <button type="button" id="p33-cite-btn">${pl ? "☝️ Wystaw oficjalne „Tsk Tsk Tsk”" : "☝️ Issue Official “Tsk Tsk Tsk” Citation"}</button>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #33 na forum" : "Open Post #33 on Forum"}</a>
      </div>
    `, () => {
      const resultEl = $("p33-quiz-result");
      const meterEl = $("p33-meter");
      const countEl = $("p33-tsk-count");

      function bumpTsk(speak) {
        state.tskCount += 3;
        countEl.textContent = String(state.tskCount);
        playTskTsk(speak);
      }

      $("p33-q-a").onclick = () => {
        bumpTsk(false);
        meterEl.textContent = pl ? "TRAFIONO BEZ CZYTANIA · TSK TSK TSK" : "CORRECT GUESS WITHOUT READING · TSK TSK TSK";
        resultEl.textContent = pl
          ? "WERDYKT: Technicznie poprawnie, ale bez przeczytania ani jednego akapitu! +3 Tsk. Przeczytane słowa: nadal 0."
          : "VERDICT: Technically correct, yet zero paragraphs were read! +3 Tsks issued. Words read: still 0.";
      };
      $("p33-q-b").onclick = () => {
        bumpTsk(true);
        meterEl.textContent = pl ? "WYKRYTO ZRZUT Z CHATGPT · NIEWYBACZALNE" : "CHATGPT SUMMARY DETECTED · INEXCUSABLE";
        resultEl.textContent = pl
          ? "WERDYKT: ☝️ Tsk tsk tsk! [truncated] FENG.01.01 [truncated]. Przeczytane słowa: nadal 0."
          : "VERDICT: ☝️ Tsk tsk tsk! [truncated] FENG.01.01 [truncated]. Words read: still 0.";
      };
      $("p33-q-c").onclick = () => {
        bumpTsk(false);
        meterEl.textContent = pl ? "AUDYT POZIOMICY PRZYJĘTY (@smuch)" : "LEVEL OMISSION AUDIT NOTED (@smuch)";
        resultEl.textContent = pl
          ? "WERDYKT: Zweryfikowano w 47:59 audiobooka — zero wzmianek o Poziomicy. Za to u nas jest 19. Przeczytane słowa: 0."
          : "VERDICT: Verified across 47:59 of audio — zero Level mentions in Depth 1 (vs. 19 here). Words read: still 0.";
      };
      $("p33-q-d").onclick = () => {
        bumpTsk(false);
        meterEl.textContent = pl ? "STATUS VIP: NADAL BEZ KOMPUTERA (POST #25)" : "VIP STATUS: STILL NO DESKTOP (POST #25)";
        resultEl.textContent = pl
          ? "WERDYKT: Potwierdzono 0 komputerów stacjonarnych i 0 przeczytanych słów. Zwolniono z kabla USB-C!"
          : "VERDICT: Verified 0 desktop computers and 0 words read. Permanently exempt from USB-C ADB!";
      };

      $("p33-try-read-btn").onclick = () => {
        bumpTsk(true);
        meterEl.textContent = pl ? "BŁĄD #17: NIC SIĘ NIE STAŁO · TSK TSK TSK" : "BUG #17: NOTHING HAPPENED · TSK TSK TSK";
        resultEl.textContent = pl
          ? "Próbowano otworzyć tekst do przeczytania → nic się nie stało (Błąd #17: DZIAŁA ZGODNIE ZE SPECYFIKACJĄ). Tsk. Tsk. Tsk."
          : "Attempted to load text for reading → nothing happened (Bug #17: WORKING AS INTENDED). Tsk. Tsk. Tsk.";
        showToast(pl
          ? "☝️ Tsk tsk tsk! Próba przeczytania zablokowana przez Błąd #17."
          : "☝️ Tsk tsk tsk! Reading attempt blocked by Bug #17 (working as intended).");
      };

      $("p33-cite-btn").onclick = () => {
        bumpTsk(true);
        meterEl.textContent = pl ? "OFICJALNA NAGANA: TSK TSK TSK" : "OFFICIAL CITATION: TSK TSK TSK";
        showToast(pl
          ? `☝️ Tsk tsk tsk! Wystawiono oficjalną naganę #${state.tskCount}. Naprawdę powinniście to przeczytać!`
          : `☝️ Tsk tsk tsk! Official citation #${state.tskCount} issued. You really should read it!`);
      };
    });
  }

  function openPost35Modal(app) {
    const pl = state.lang === "pl";
    openModal(pl ? "Posty #35–36 — Order Pobieżnego Spojrzenia (@c-boogie & @GP1)" : "Posts #35–36 — Order of the Cursory Glance (@c-boogie & @GP1)", `
      <div class="grant-box">
        <div><strong>🏅 ${pl ? "Odznaczony (@c-boogie, Post #35):" : "Honoree (@c-boogie, Post #35):"}</strong> ${pl ? "Order Pobieżnego Spojrzenia I Klasy za nieprzeczytanie niczego z niezwykłą starannością." : "Awarded the Order of the Cursory Glance, First Class, for reading none of it with remarkable care."}</div>
        <div><strong>🔨 ${pl ? "Świąteczne majsterkowanie (@GP1, Post #36):" : "Holiday DIY Endorsement (@GP1, Post #36):"}</strong> ${pl ? "„No to teraz na pewno muszę zainstalować Poziomicę na świąteczne DIY!”" : "“Well, now I definitely have to install Level. A good thing I have some DIY coming up this holiday season!”"}</div>
      </div>
      <div class="grant-box" id="p35-glance-box" style="font-family:ui-monospace,monospace; font-size:0.84rem;">
        ${pl ? "[GOTOWY] Kliknij poniżej, aby rzucić przepisowe 150-milisekundowe pobieżne spojrzenie (0 słów przeczytanych)." : "[READY] Click below to perform a regulation 150ms cursory glance (0 words read)."}
      </div>
      <div class="card-actions">
        <button type="button" id="p35-glance-btn" class="primary">${pl ? "👀 Rzuć pobieżne spojrzenie (150ms)" : "👀 Perform 150ms Cursory Glance"}</button>
        <a class="btn" href="https://wanderthe.dev/ministry/" rel="noreferrer" target="_blank">${pl ? "🏛️ Odbierz pozwolenie w Ministerstwie Spokoju" : "🏛️ Collect Permit at Ministry of Calm"}</a>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "Otwórz Post #35 na forum" : "Open Post #35 on Forum"}</a>
      </div>
    `, () => {
      $("p35-glance-btn").onclick = () => {
        const box = $("p35-glance-box");
        box.textContent = pl
          ? "BŁYSK: [25 606 słów, dotacja PARP, Audi Q8, żółw, poziomica, vaporwave, tsk tsk]"
          : "FLASH: [25,606 words, EU grant, Audi Q8, turtle, spirit level, vaporwave, tsk tsk]";
        setTimeout(() => {
          box.textContent = pl
            ? "🏅 PRZYZNANO ORDER POBIEŻNEGO SPOJRZENIA I KLASY! Zbyt szybko, by cokolwiek przeczytać (słowa: 0)."
            : "🏅 ORDER OF THE CURSORY GLANCE (1ST CLASS) AWARDED! Too fast to read anything (words read: 0).";
          showToast(pl ? "🏅 Gratulacje! Jesteś w 100% spokojny i jak najdalej od spokoju." : "🏅 Congratulations! Simultaneously 100% calm and the furthest thing from calm.");
        }, 160);
      };
    });
  }

  function openPost37Modal(app) {
    const pl = state.lang === "pl";
    const permitNo = `MOC-TSL-${String(16884 + state.turtles).padStart(5, "0")}`;
    openModal(pl ? "Post #37 — Ministerstwo Spokoju (@wander)" : "Post #37 — Ministry of Calm: Partner Agency (@wander)", `
      <div class="grant-box" style="border-color:#164d19; background:linear-gradient(135deg,#164d19,#1e6122); color:#ffd400;">
        <div style="font-family:ui-monospace,monospace; font-weight:800; letter-spacing:0.06em;">🏛️ ${pl ? "MINISTERSTWO SPOKOJU · DEPARTAMENT ŻÓŁWIEJ POZIOMICY" : "MINISTRY OF CALM · DEPT. OF THE TURTLE SPIRIT LEVEL"}</div>
        <div style="color:#ffffff; margin-top:0.35rem;">${pl ? "„Naród jest w poziomie. Albo wkrótce będzie.”" : "“The nation is level. Or it will be.”"}</div>
        <div style="font-family:ui-monospace,monospace; font-size:0.8rem; margin-top:0.45rem; color:#ffe66d;">${pl ? "Twoje nieprzeczytane pozwolenie:" : "Your Unread Calm Permit:"} <strong id="p37-permit">${permitNo}</strong></div>
      </div>
      <p>${pl
        ? "Oficjalny portal partnerski stworzony przez @wander w Poście #37: krajowy indeks poziomu, pozwolenia na spokój przy okienku, przetargi publiczne i hymn państwowy."
        : "Official sister government portal launched by @wander in Post #37: national level index, stamped calm permits waiting unread at the counter, public tenders, and national anthem."}</p>
      <div class="card-actions">
        <a class="btn primary" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "🏛️ Odwiedź wanderthe.dev/ministry/" : "🏛️ Visit wanderthe.dev/ministry/"}</a>
        <button type="button" id="p37-permit-btn">${pl ? "📜 Odbierz nieprzeczytane pozwolenie (+1🐢)" : "📜 Pick Up Unread Permit (+1🐢)"}</button>
        <a class="btn" href="https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/37" rel="noreferrer" target="_blank">${pl ? "Post #37 na forum" : "Post #37 on Forum"}</a>
      </div>
    `, () => {
      $("p37-permit-btn").onclick = () => {
        state.turtles += 1;
        updateMetrics();
        const nextNo = `MOC-TSL-${String(16884 + state.turtles).padStart(5, "0")}`;
        $("p37-permit").textContent = nextNo;
        showToast(pl
          ? `📜 Pozwolenie ${nextNo} odebrane przy okienku (nadal nieprzeczytane)! 🐢`
          : `📜 Calm Permit ${nextNo} collected at the counter (still unread)! 🐢`);
      };
    });
  }

  function openPost44Modal(app) {
    const pl = state.lang === "pl";
    let stamps = 1;
    openModal(pl ? "Traktat Spokoju i Recenzji — Seria Nr 1 (Podpisano)" : "Treaty of Calm and Reviews — Series No. 1 (Countersigned)", `
      <div class="grant-box" style="border-color:#164d19; background:linear-gradient(135deg,#132c16,#1b4220); color:#ffe66d;">
        <div style="font-family:ui-monospace,monospace; font-weight:800; letter-spacing:0.06em;">📜 ${pl ? "SERIA TRAKTATOWA NR 1 · RATYFIKACJA DYPLOMATYCZNA" : "TREATY SERIES NO. 1 · DIPLOMATIC COUNTERSIGNATURE"}</div>
        <div style="color:#ffffff; margin-top:0.35rem; font-size:0.9rem;">${pl
          ? "<strong>Strona I:</strong> Ministerstwo Spokoju (@wander) — <em>PODPISANO 20 grudnia 2026 (na ten moment)</em><br><strong>Strona II:</strong> InkReviews Store (@kongeskog) — <em>KONTRASYGNOWANO 21 grudnia 2026 (powoli, na ten moment)</em>"
          : "<strong>Party I:</strong> The Ministry of Calm (@wander) — <em>SIGNED 20 December 2026 (at the moment)</em><br><strong>Party II:</strong> The InkReviews Store (@kongeskog) — <em>COUNTERSIGNED 21 December 2026 (slowly, at the moment)</em>"}</div>
        <div style="font-family:ui-monospace,monospace; font-size:0.78rem; margin-top:0.45rem; color:#c8f7c5;" id="p44-seal-status">${pl
          ? "PIECZĘĆ SKLEPU: PRZYBITA (#1) · WEJŚCIE W ŻYCIE: 4 STYCZNIA 2027 (GDY ŻÓŁW SKOŃCZY CZYTAĆ)"
          : "STORE SEAL: AFFIXED (#1) · ENTRY INTO FORCE: 4 JANUARY 2027 (WHEN THE TURTLE FINISHES READING)"}</div>
      </div>
      <div class="grant-box" style="font-size:0.86rem;">
        <div>• <strong>${pl ? "Art. 1–2 (Wzajemne uznanie):" : "Art. 1–2 (Mutual Recognition):"}</strong> ${pl ? "Obie strony uznają się za spokojne (na ten moment) oraz uznają archiwum Sklepu i czasopismo recenzowane przez żółwia." : "Both Parties recognise each other as calm (at the moment), recognising the Store archive and the turtle peer-reviewed Journal."}</div>
        <div>• <strong>${pl ? "Art. 3 & 11 (Odinstalowanie):" : "Art. 3 & 11 (Uninstallation):"}</strong> ${pl ? "Traktatu nie można odinstalować; każda ze stron może zostać ukryta bez urazy." : "This Treaty cannot be uninstalled; either Party may be hidden and shall not take it personally."}</div>
        <div>• <strong>${pl ? "Art. 4–5 (Poziomica i Pierścienie):" : "Art. 4–5 (The Level & Rings):"}</strong> ${pl ? "Skorupa żółwia jako wspólny standard 0,0°; pierścienie awatara ważne na obu terytoriach." : "The turtle shell as common 0.0° standard; avatar rings valid across both territories over any face."}</div>
        <div>• <strong>${pl ? "Art. 6 (Wymiana żółwi):" : "Art. 6 (Exchange of Turtles):"}</strong> ${pl ? "Wymieniono jednego wspólnego żółwia — nadal pozostaje dokładnie w tym samym miejscu (przemieszczenie: 0,00 cm)." : "One shared turtle exchanged — remains completely unmoved (displacement: 0.00 cm)."}</div>
        <div>• <strong>${pl ? "Art. 7 (Synchronizacja kalendarza):" : "Art. 7 (Calendar Sync):"}</strong> ${pl ? "Odnotowane. Nie wspominamy o tym więcej." : "Noted. Neither Party shall mention it again."}</div>
        <div>• <strong>${pl ? "Art. 8 (Życzliwość):" : "Art. 8 (Kindness):"}</strong> ${pl ? "Nikt w wątku nie jest obiektem drwin — zakładamy, że wszyscy kupili ten telefon szukając spokoju." : "Neither Party shall make anyone in the thread the punchline; both assume everyone bought this phone wanting something calmer."}</div>
        <div>• <strong>${pl ? "Art. 9, 10 & 12 (Spory i Wspólny Zapis):" : "Art. 9, 10 & 12 (Disputes & Shared Record):"}</strong> ${pl ? "Spory rozstrzyga żółw (wynik: 0,0°); wspólne uznanie Śledztwa Żółwia." : "Disputes referred to the turtle (finding: 0.0°); shared recognition of the Turtle Inquiry."}</div>
        <div>• <strong>${pl ? "Pomnik Pamiątkowy (Art. 4):" : "Commemorative Monument (Art. 4):"}</strong> ${pl ? "<strong>Chelonia Primus IX — Turtle Level Supreme</strong> (Web + APK Android) oficjalnie dedykowany na pamiątkę Traktatu Spokoju i Recenzji." : "<strong>Chelonia Primus IX — Turtle Level Supreme</strong> (Web + Android APK) formally dedicated in remembrance of the Treaty of Calm and Reviews."}</div>
      </div>
      <div class="card-actions">
        <a class="btn primary" href="/treaty">${pl ? "📜 Otwórz Stronę Traktatu (/treaty)" : "📜 Open Treaty Page (/treaty)"}</a>
        <button type="button" id="p44-stamp-btn">${pl ? "🖋️ Przybij pieczęć (Powoli)" : "🖋️ Stamp Seal (Slowly)"}</button>
        <button type="button" id="p44-turtle-btn">${pl ? "🐢 Zweryfikuj żółwia (Art. 6)" : "🐢 Verify Unmoved Turtle (Art. 6)"}</button>
        <a class="btn" href="https://forum.mudita.com/t/16884/63" rel="noreferrer" target="_blank">${pl ? "💬 Kontrasygnata na Forum (#63)" : "💬 Forum Countersignature (#63)"}</a>
        <a class="btn" href="${app.url}" rel="noreferrer" target="_blank">${pl ? "🏛️ Tekst Ministerstwa (wanderthe.dev)" : "🏛️ Ministry Text (wanderthe.dev)"}</a>
        <a class="btn" href="https://turtle-level-supreme.vercel.app/" rel="noreferrer" target="_blank">${pl ? "⚡ Pomnik Traktatu: Chelonia Primus IX" : "⚡ Treaty Monument: Chelonia Primus IX"}</a>
      </div>
    `, () => {
      $("p44-stamp-btn").onclick = () => {
        stamps += 1;
        $("p44-seal-status").textContent = pl
          ? `PIECZĘĆ SKLEPU: PRZYBITA (#${stamps}) · PODPISANO POWOLI NA TEN MOMENT · 0,0°`
          : `STORE SEAL: AFFIXED (#${stamps}) · COUNTERSIGNED SLOWLY AT THE MOMENT · 0.0°`;
        showToast(pl
          ? `🖋️ Traktat Spokoju i Recenzji kontrasygnowany pieczęcią #${stamps}! Wejście w życie: 4 stycznia 2027.`
          : `🖋️ Treaty of Calm and Reviews stamped (#${stamps})! Enters into force 4 January 2027.`);
      };
      $("p44-turtle-btn").onclick = () => {
        showToast(pl
          ? "🐢 Kontrola Art. 6: Wspólny żółw pozostaje całkowicie nieruchomy (0,00 cm · 0,0°)."
          : "🐢 Article 6 Audit: The one shared turtle remains completely unmoved (0.00 cm · 0.0°).");
      };
    });
  }

  function openMokModal(app) {
    const pl = state.lang === "pl";
    let monoG = false;
    openModal(pl ? "Synchronizacja kalendarza (Ikona „G”)" : "Calendar Sync (The ‘G’ Icon)", `
      <p>${pl ? "Aktualny stan (nigdzie się nie loguje ani nie łączy z Google):" : "Current state (never collects credentials or connects to Google):"} <strong>${app.gIconDeleted
        ? (pl ? "Ikona „G” usunięta commitem MOK-8729 (Ocena A!)" : "‘G’ icon deleted via commit MOK-8729 (Grade A!)")
        : (pl ? "Wyświetla prawdziwą 4-kolorową ikonę Google „G” na pasku statusu (wyłączone domyślnie, zero GMS)." : "Displaying the actual 4-color Google ‘G’ icon in your top bar (off by default, zero GMS).")}</strong></p>
      <div class="grant-box" id="mok-preview-box" style="text-align:center; padding:1.1rem;">
        ${app.gIconDeleted ? "<strong>[ ic_google_g.xml USUNIĘTO / DELETED DEC 11 ]</strong>" : googleGSvgHtml("big")}
      </div>
      <p>${pl ? "Domyślnie wyłączona. Zero GMS i zero połączeń w tle. Zastosuj commit MOK-8729, aby usunąć ikonę (albo przywróć ją, jeśli tęsknisz za debatą na forum)." : "Off by default. Zero GMS. Zero background network calls. Apply commit MOK-8729 to delete the icon (or revert it if you miss arguing about it on the forum)."}</p>
      <div class="card-actions">
        ${app.gIconDeleted
          ? `<button type="button" id="revert-mok-btn" class="primary">${pl ? "Przywróć ikonę „G” (Cofnij MOK-8729)" : "Restore ‘G’ Icon (Revert MOK-8729)"}</button>`
          : `<button type="button" id="apply-mok-btn" class="primary">${pl ? "Zastosuj commit MOK-8729 (Usuń ikonę)" : "Apply Commit MOK-8729 (Delete Icon)"}</button>
             <button type="button" id="toggle-mono-g-btn">${pl ? "Przełącz: 4-kolorowe RGB / E-Ink" : "Toggle: 4-Color RGB / E-Ink Mono"}</button>`}
        <a class="btn" href="https://github.com/mudita/davx5-ose-kompakt/tree/task/MOK-8729-remove-google-icon" rel="noreferrer" target="_blank">${pl ? "Zobacz prawdziwy branch na GitHubie" : "View Real GitHub Branch"}</a>
      </div>
    `, () => {
      const applyBtn = $("apply-mok-btn");
      if (applyBtn) {
        applyBtn.onclick = () => {
          closeModal();
          applyMok8729();
        };
      }
      const toggleMonoBtn = $("toggle-mono-g-btn");
      if (toggleMonoBtn) {
        toggleMonoBtn.onclick = () => {
          monoG = !monoG;
          const svg = $("mok-preview-box").querySelector("svg");
          if (svg) svg.classList.toggle("mono", monoG);
          $("os-google-g-svg").classList.toggle("mono", monoG);
          document.body.classList.toggle("g-mono", monoG);
          showToast(monoG
            ? (pl ? "Ikona Google „G” przełączona na legalny tryb E-Ink." : "Google ‘G’ switched to E-Ink compliant monochrome.")
            : (pl ? "Ikona Google „G” w pełnym 4-kolorowym RGB!" : "Google ‘G’ restored to full 4-color RGB!"));
        };
      }
      const revertBtn = $("revert-mok-btn");
      if (revertBtn) {
        revertBtn.onclick = () => {
          app.gIconDeleted = false;
          app.glyph = "G";
          app.grade = "D";
          app.gradeLabel = "Icon Alert";
          app.subtitle = "Off by Default · Commit MOK-8729 Ready";
          app.tags = ["Off by Default", "GPLv3 Fork", "Commit MOK-8729", "Zero GMS"];
          plAppText["google-g-icon"].subtitle = "Domyślnie wyłączona · Commit MOK-8729 gotowy";
          plAppText["google-g-icon"].gradeLabel = "Alert ikony";
          plAppText["google-g-icon"].tags = ["Wyłączone domyślnie", "Fork GPLv3", "Commit MOK-8729", "Zero GMS"];
          updateGoogleGBar();
          updateMetrics();
          renderCatalog();
          closeModal();
          showToast(pl ? "Ikona Google „G” przywrócona do paska statusu!" : "Google ‘G’ icon restored to the top status bar!");
        };
      }
    });
  }

  function openUninstallStoreModal() {
    const pl = state.lang === "pl";
    openModal(pl ? "Zarządzaj / Odinstaluj InkReviews Store" : "Manage / Uninstall InkReviews Store", `
      <div class="card-actions" style="margin-bottom:0.85rem;">
        <button type="button" id="tab-native" class="active-tab">${pl ? "Ustawienia telefonu" : "Phone Settings"}</button>
        <button type="button" id="tab-adb">${pl ? "Obejście ADB przez USB-C" : "USB-C ADB Workaround"}</button>
      </div>
      <div id="panel-native">
        <p><strong>${pl ? "Pakiet:" : "Package:"}</strong> <code>com.satire.inkreviews</code> (${pl ? "Partycja systemowa" : "System Partition"})</p>
        <p>${pl
          ? "InkReviews Store nie można odinstalować w zwykłych Ustawieniach, ponieważ w przyszłości będzie służyć do osobnych aktualizacji Szachów."
          : "InkReviews Store cannot be uninstalled through native Settings because it will eventually distribute standalone Chess updates."}</p>
        <div class="card-actions">
          <button type="button" disabled>${pl ? "Odinstaluj (niedostępne)" : "Uninstall (Unavailable)"}</button>
          <button type="button" id="hide-store-btn" class="primary">${state.storeHidden ? (pl ? "Odkryj InkReviews Store" : "Unhide InkReviews Store") : (pl ? "Ukryj na liście aplikacji" : "Hide from App Drawer")}</button>
        </div>
      </div>
      <div id="panel-adb" style="display:none;">
        <p>${pl ? "Wolisz świadome tarcie przez kabel USB-C? Podłącz poniżej i wpisz zweryfikowane przez społeczność polecenie ADB." : "Prefer intentional USB-C computer friction? Plug in below and run the community-verified ADB command."}</p>
        <div class="card-actions" style="margin-bottom:0.5rem;">
          <button type="button" id="usb-btn" class="${state.usbConnected ? "" : "primary"}">${state.usbConnected ? (pl ? "Kabel USB-C podłączony ✓" : "USB-C Connected ✓") : (pl ? "1. Podłącz kabel USB-C" : "1. Plug In USB-C Cable")}</button>
          <button type="button" id="paste-adb-btn">${pl ? "2. Wpisz komendę wyłączającą" : "2. Autofill Disable Command"}</button>
          <button type="button" id="no-desktop-btn">${pl ? "3. Nadal nie mam komputera (Post #25)" : "3. I Still Have No Desktop (Post #25)"}</button>
        </div>
        <div class="terminal">
          <div class="terminal-log" id="adb-log">${state.usbConnected ? "$ adb devices\nKOMPAKT-TURTLE-01\tdevice\nReady. Try 'help', 'turtle', or disable command." : (pl ? "Oczekiwanie na podłączenie kabla USB-C..." : "Waiting for USB-C cable connection...")}</div>
          <div class="terminal-input-row">
            <span>$</span>
            <input type="text" id="adb-input" placeholder="adb shell pm disable-user --user 0 com.satire.inkreviews" ${state.usbConnected ? "" : "disabled"}>
            <button type="button" id="adb-run-btn" ${state.usbConnected ? "" : "disabled"}>${pl ? "Uruchom" : "Run"}</button>
          </div>
        </div>
      </div>
    `, () => {
      const tabNative = $("tab-native");
      const tabAdb = $("tab-adb");
      const panelNative = $("panel-native");
      const panelAdb = $("panel-adb");
      const logEl = $("adb-log");
      const inputEl = $("adb-input");
      const runBtn = $("adb-run-btn");
      const usbBtn = $("usb-btn");

      tabNative.onclick = () => {
        tabNative.classList.add("active-tab");
        tabAdb.classList.remove("active-tab");
        panelNative.style.display = "block";
        panelAdb.style.display = "none";
      };
      tabAdb.onclick = () => {
        tabAdb.classList.add("active-tab");
        tabNative.classList.remove("active-tab");
        panelNative.style.display = "none";
        panelAdb.style.display = "block";
      };

      $("hide-store-btn").onclick = () => {
        state.storeHidden = !state.storeHidden;
        if (state.storeHidden) stopRobot(false);
        $("store-inner").style.display = state.storeHidden ? "none" : "block";
        $("hidden-banner").classList.toggle("visible", state.storeHidden);
        closeModal();
        showToast(state.storeHidden
          ? (pl ? "InkReviews Store ukryty. Możesz go odkryć, jak tylko się znudzisz." : "InkReviews Store hidden. You can unhide it the next time you’re bored.")
          : (pl ? "InkReviews Store odkryty." : "InkReviews Store unhidden."));
      };

      usbBtn.onclick = () => {
        state.usbConnected = true;
        usbBtn.textContent = pl ? "Kabel USB-C podłączony ✓" : "USB-C Connected ✓";
        usbBtn.classList.remove("primary");
        inputEl.disabled = false;
        runBtn.disabled = false;
        logEl.textContent += "\n$ adb devices\nKOMPAKT-TURTLE-01\tdevice\nUSB debugging authorized (verified legit by community manager).";
      };

      $("paste-adb-btn").onclick = () => {
        if (!state.usbConnected) usbBtn.click();
        inputEl.value = "adb shell pm disable-user --user 0 com.satire.inkreviews";
        inputEl.focus();
      };

      $("no-desktop-btn").onclick = () => {
        logEl.textContent += pl
          ? "\n$ check-desktop --ref post-25\nBŁĄD: Nadal brak komputera stacjonarnego (potwierdzone w t/16572/83 oraz Post #25).\nZalecenie: Korzystaj z InkReviews Store bezpośrednio na urządzeniu!"
          : "\n$ check-desktop --ref post-25\nERROR: Still no desktop computer detected (confirmed in t/16572/83 and Post #25).\nRecommendation: Enjoy InkReviews Store directly on-device!";
        logEl.scrollTop = logEl.scrollHeight;
        showToast(pl
          ? "Brak komputera stacjonarnego (Post #25) — pomijamy ADB, zostajemy w sklepie!"
          : "No desktop computer detected (Post #25) — skipping ADB, staying on-device!");
      };

      function execAdb() {
        const cmd = inputEl.value.trim();
        if (!cmd) return;
        logEl.textContent += `\n$ ${cmd}`;
        if (cmd.includes("disable-user") && cmd.includes("inkreviews")) {
          logEl.textContent += "\nPackage com.satire.inkreviews new state: disabled-user\nEntering ReviewOS R 1.6 Pure Friction Mode...";
          setTimeout(() => {
            stopRobot(false);
            state.adbDisabled = true;
            document.body.classList.add("adb-disabled");
            closeModal();
            forceRefresh();
            showToast(pl ? "InkReviews Store wyłączony przez ADB! (Wróci po aktualizacji OTA.)" : "InkReviews Store disabled via ADB! (Returns on next OTA update.)");
          }, 450);
        } else if (cmd === "help") {
          logEl.textContent += "\nCommands: adb devices | turtle | adb shell pm disable-user --user 0 com.satire.inkreviews";
        } else if (cmd === "turtle") {
          state.turtles += 1;
          updateMetrics();
          logEl.textContent += `\n🐢 Turtle acknowledged via ADB! Total turtles: ${state.turtles}`;
        } else if (cmd === "adb devices") {
          logEl.textContent += "\nKOMPAKT-TURTLE-01\tdevice";
        } else {
          logEl.textContent += "\nUnknown command. Click '2.' or type 'help'.";
        }
        inputEl.value = "";
        logEl.scrollTop = logEl.scrollHeight;
      }

      runBtn.onclick = execAdb;
      inputEl.onkeydown = (e) => { if (e.key === "Enter") execAdb(); };
    });
  }

  function openDetailsModal(id) {
    const raw = state.apps.find((a) => a.id === id);
    if (!raw) return;
    const app = localizedApp(raw);
    const pl = state.lang === "pl";

    function renderReviewsHtml() {
      return raw.ratings.map((r) => `
        <div class="review-item">
          <strong>${escapeHtml(r.user)}</strong> · ${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}
          <div>${escapeHtml(r.text)}</div>
        </div>
      `).join("");
    }

    openModal(`${app.name} — ${pl ? "Etykieta przejrzystości" : "Transparency Label"}`, `
      <p><strong>${pl ? "Ocena" : "Review Score"} ${raw.grade} (${app.gradeLabel})</strong> · ${escapeHtml(translateCategory(raw.category))} · ${raw.price}</p>
      <p>${escapeHtml(app.desc)}</p>
      <div class="grant-box">
        <div><strong>${pl ? "Działanie offline:" : "Offline capability:"}</strong> ${raw.offline ? (pl ? "W pełni offline" : "Fully offline") : (pl ? "Wymaga Wi-Fi (blokowane w Offline+)" : "Requires Wi-Fi (blocked in Offline+)")}</div>
        <div><strong>${pl ? "Żółwie w zestawie:" : "Turtles included:"}</strong> ${raw.turtles ? (pl ? "Tak (certyfikat spokoju)" : "Yes (certified calm)") : (pl ? "Nie wykryto" : "None detected")}</div>
        <div><strong>${pl ? "Nieskończone przewijanie:" : "Infinite scroll:"}</strong> ${pl ? "Nie" : "No"}</div>
        <div><strong>${pl ? "Przeczytane przez autora:" : "Read by author:"}</strong> ${pl ? "Nie (0%)" : "No (0%)"}</div>
        <div><strong>${pl ? "Prowizja / opłaty:" : "Publishing fee / commission:"}</strong> 0% (${pl ? "nie ma pieniędzy; gdyby były, poszłyby na Poziomicę" : "there is no money; if there were, it would go to the Level"})</div>
      </div>
      <h3>${pl ? "Satyryczne opinie" : "Satirical Reviews"} (${raw.ratings.length})</h3>
      <div id="reviews-list">${renderReviewsHtml()}</div>
      <h3 style="margin-top:1rem;">${pl ? "Dodaj nieprzeczytaną opinię" : "Post an Unread Review"}</h3>
      <select id="new-stars" class="form-field">
        <option value="5">★★★★★ (5/5 — ${pl ? "Nie czytałem, polecam" : "Didn’t read it, loved it"})</option>
        <option value="4">★★★★☆ (4/5 — ${pl ? "Przydałoby się więcej żółwi" : "Needs more turtles"})</option>
        <option value="3">★★★☆☆ (3/5 — ${pl ? "Czekam na kolorową Poziomicę" : "Waited for Level color update"})</option>
        <option value="1">★☆☆☆☆ (1/5 — ${pl ? "Już rejestruję domenę na kontrraport" : "Launching counter-website right now"})</option>
      </select>
      <input type="text" id="new-review-text" class="form-field" placeholder="${pl ? "Napisz recenzję tej recenzji bez jej czytania..." : "Write a review of this review without reading it..."}">
      <div class="card-actions">
        <button type="button" id="submit-review-btn" class="primary">${pl ? "Opublikuj opinię" : "Post Review"}</button>
        <button type="button" id="report-mismatch-btn">${pl ? "Zgłoś niezgodność oceny" : "Report Score Mismatch"}</button>
      </div>
    `, () => {
      $("submit-review-btn").onclick = () => {
        const txt = $("new-review-text").value.trim() || (pl ? "Przyznaję, nie czytałem. Lubię żółwie." : "Admittedly I didn’t read it. I like turtles.");
        const stars = Number($("new-stars").value);
        raw.ratings.unshift({
          user: state.signedIn ? `@${state.userEmail.split("@")[0]}` : "@anonymous_minimalist",
          stars,
          text: txt
        });
        state.wordsGenerated += txt.split(/\s+/).length;
        $("reviews-list").innerHTML = renderReviewsHtml();
        $("new-review-text").value = "";
        updateMetrics();
        renderCatalog();
        state.tskCount += 3;
        playTskTsk(false);
        showToast(pl
          ? "Nieprzeczytana opinia dodana! ☝️ Tsk tsk tsk! Liczba przeczytanych słów: nadal 0."
          : "Unread review published! ☝️ Tsk tsk tsk! Posting without reading? Still 0 words read.");
      };
      $("report-mismatch-btn").onclick = () => {
        showToast(pl ? "Zgłoszenie przyjęte! Nasz fikcyjny zespół i Główny Inspektor Żółwi zajmą się sprawą." : "Mismatch reported! Our fictional review board and Chief Turtle Officer will review it.");
      };
    });
  }

  function openGrantModal() {
    const pl = state.lang === "pl";
    let cropped = true;
    openModal(pl ? "Dotacja UE — FENG.99.99-TURTLE-0001/26 (Oryginał PL)" : "EU Grant Disclosure — FENG.99.99-TURTLE-0001/26", `
      <p>${pl
        ? "⚠️ <em>Uwaga: Oficjalne tłumaczenie wspomagane AI z języka polskiego na język polski.</em> Przełącz poniżej, aby porównać przycięty Załącznik nr 3 z pełnym tekstem:"
        : "Toggle below to compare a dramatic <strong>Cropped Exhibit 3</strong> against the <strong>Uncropped Original Polish Disclosure</strong>:"}</p>
      <div class="card-actions" style="margin-bottom:0.75rem;">
        <button type="button" id="toggle-crop-btn" class="primary">${pl ? "Widok: Przycięty Załącznik nr 3 (Kliknij, by pokazać całość)" : "Currently: Cropped Exhibit 3 (Click to Uncrop)"}</button>
      </div>
      <div class="grant-box">
        <p><strong>${pl ? "Akapit 1:" : "Paragraph 1:"}</strong> ${pl
          ? "Firma InkReviews Store Sp. z o.o. uzyskała dotację z Unii Europejskiej na projekt „Półautomatyczne narzędzie wspierające tworzenie nieprzeczytanych meta-recenzji recenzji telefonów minimalistycznych”."
          : "InkReviews Store Sp. z o.o. received EU funding for “Semi-automated tool for generating unread meta-reviews of minimalist phone reviews.”"}</p>
        <div class="cropped-block hidden-crop" id="crop-mid">
          <p><strong>${pl ? "Akapity 3 i 4 (pominięte jako „pośrednie rozważania techniczne”):" : "Paragraphs 3 &amp; 4 (Omitted as “intermediate technical discussion”):"}</strong> ${pl
            ? "Etap I obejmuje badania z obszaru HCI z rejestracją biofeedbacku nad tym, dlaczego ludzie spędzają 30 dni na pisaniu raportów na 7000 słów zamiast wyjść na spacer. Etap II finansuje otwarte żółwie i kalibrację Poziomicy. Zgodnie z polityką firmy nie planujemy zmuszać nikogo do przeczytania artykułu bez jego zgody."
            : "Stage I conducts HCI biofeedback research into why people spend 30 days writing 7,000-word forum exposés instead of going outside. Stage II funds open-source turtles and calibrating the Level. Note: Per company policy, no browser will ever be forced to read an article without user consent."}</p>
        </div>
        <p><strong>${pl ? "Akapit 5:" : "Paragraph 5:"}</strong> ${pl
          ? "Wartość projektu: 10.809.512,84 zł · Wkład Funduszy Europejskich: 6.199.164,18 zł (57,35%) · Ustawowy wkład własny MŚP: 4.610.348,66 zł (42,65%, sfinansowany w całości z wpłat 0 € na Poziomicę)."
          : "Total project value: PLN 10,809,512.84 · EU grant: PLN 6,199,164.18 (57.35%) · Mandatory statutory private match: PLN 4,610,348.66 (42.65%, covered entirely by €0 Level pledges)."}</p>
      </div>
      <p class="app-meta">${pl ? "Uwaga: Link do OnePlace dla tego żartu i tak nie ładuje się spoza Polski." : "Notice: The primary OnePlace link for this joke timed out from outside Poland."}</p>
    `, () => {
      const btn = $("toggle-crop-btn");
      const mid = $("crop-mid");
      btn.onclick = () => {
        cropped = !cropped;
        mid.classList.toggle("hidden-crop", cropped);
        btn.textContent = cropped
          ? (pl ? "Widok: Przycięty Załącznik nr 3 (Kliknij, by pokazać całość)" : "Currently: Cropped Exhibit 3 (Click to Uncrop)")
          : (pl ? "Widok: Pełny oryginał (Kliknij, by wyciąć kontekst)" : "Currently: Uncropped Original (Click to Crop Out Context)");
      };
    });
  }

  function openCertModal() {
    const pl = state.lang === "pl";
    openModal(pl ? "Instytut Spokojnych Recenzji — Certyfikat Platynowy" : "Calm Review Institute — Platinum Certification", `
      <p><strong>${pl ? "Aktualny wynik:" : "Current Score:"} <span id="modal-cert-val">${state.certScore.toFixed(2)}</span> / 100 (Platinum)</strong></p>
      <div class="grant-box">
        <div>1. ${pl ? "Uwaga: 100/100 (Nikt nie doczytał dalej niż do 2. akapitu)" : "Attention: 100/100 (Zero humans have read past paragraph 2)"}</div>
        <div>2. ${pl ? "Peryferia: 100/100 (Leży cicho w nieużywanej karcie przeglądarki)" : "Periphery: 100/100 (Sits quietly in an unused browser tab)"}</div>
        <div>3. ${pl ? "Trwałość: 100/100 (Wraca automatycznie po każdej aktualizacji OTA)" : "Durability: 100/100 (Returns automatically after every OTA)"}</div>
        <div>4. ${pl ? "Światło: 99/100 (Dopóki ktoś nie trafi 0,0° na Poziomicy RGB)" : "Light: 99/100 (Until someone hits 0.0° on the RGB Level)"}</div>
        <div>5. ${pl ? "Dźwięk: 100/100 (Monotonny lektor robota + Pip-Bip)" : "Sound: 100/100 (Intensely flat robotic TTS + Beep-Boop)"}</div>
        <div>6. ${pl ? "Żółwie: 100/100 (Lokalnie, offline, zero śledzenia)" : "Turtles: 100/100 (Offline, local, zero tracking)"}</div>
      </div>
      <div class="card-actions">
        <button type="button" id="reassess-btn" class="primary">${pl ? "Żądaj niezależnej ponownej oceny" : "Demand Independent Reassessment"}</button>
      </div>
    `, () => {
      $("reassess-btn").onclick = () => {
        state.certScore = +(state.certScore + 0.06).toFixed(2);
        $("modal-cert-val").textContent = state.certScore.toFixed(2);
        updateMetrics();
        showToast(pl
          ? `Ponowna ocena gotowa! Wynik wzrósł do ${state.certScore.toFixed(2)}, bo tej oceny też nikt nie przeczytał.`
          : `Reassessment complete! Score rose to ${state.certScore.toFixed(2)} because nobody read the reassessment either.`);
      };
    });
  }

  function openScoreGuideModal() {
    const pl = state.lang === "pl";
    openModal(pl ? "Skala Ocen InkReviews Store (A–D)" : "The InkReviews Store Score (A to D)", `
      <p><strong>A — ${pl ? "Spokojne z założenia:" : "Calm by Design:"}</strong> ${pl ? "100% nieprzeczytane, żółwie offline, cały dochód 0 € idzie na Poziomicę." : "100% unread, offline turtles, robotic narration, all €0 proceeds go to the Level."}</p>
      <p><strong>B — ${pl ? "Raczej nieprzeczytane:" : "Mostly Unread:"}</strong> ${pl ? "Poniżej 100 kB, autor przyznaje, że nie czytał źródła, zero ustępstw." : "Under 100 kB, author admits not reading the source material, zero concessions."}</p>
      <p><strong>C — ${pl ? "Korzystaj uważnie:" : "Use Mindfully:"}</strong> ${pl ? "Zawiera 19 przyciętych PDF-ów, 48-minutowy audiobook lub wymaga ADB do usunięcia." : "Contains 19 cropped PDFs, a 48-minute audiobook, or cannot be uninstalled without ADB."}</p>
      <p><strong>D — ${pl ? "Zwróć uwagę:" : "Pay Attention:"}</strong> ${pl ? "Wyświetla zakazaną ikonę „G” ALBO wibruje przy 0,0° w nielegalnej tęczy RGB." : "Displays a forbidden monochrome ‘G’ icon OR buzzes at 0.0° in illegal rainbow RGB."}</p>
    `);
  }

  // ---- GENERATE RECURSIVE DEPTH N ----
  const recursiveTitlesEn = [
    "Big Turtles, but Make It Calm",
    "The Level Conspiracy: Uncropped Bubble Records",
    "Why Nobody Read Depth {N-1} Either",
    "Big ADB, but Make It Optional",
    "FOIA Audit of the 43% Turtle Match",
    "Zero-JS Manifesto (Now With 100% More JS)"
  ];
  const recursiveTitlesPl = [
    "Wielkie Żółwie, ale na spokojnie",
    "Spisek Poziomicy: Nieprzycięte akta bąbelka",
    "Dlaczego Głębokości {N-1} też nikt nie przeczytał",
    "Wielkie ADB, ale opcjonalnie",
    "Audyt 43% wkładu własnego w żółwiach",
    "Manifest Zero-JS (teraz ze 100% więcej JS)"
  ];

  function generateNextDepth() {
    const d = state.nextDepth;
    const idx = (d - 4) % recursiveTitlesEn.length;
    const titleEn = recursiveTitlesEn[idx].replace("{N-1}", String(d - 1));
    const titlePl = recursiveTitlesPl[idx].replace("{N-1}", String(d - 1));
    const slug = "mudita" + "-review".repeat(Math.min(d, 5)) + (d > 5 ? `-×${d}` : "");
    const id = `depth-${d}`;

    plAppText[id] = {
      name: `mudita-review^${d}`,
      subtitle: titlePl,
      gradeLabel: d % 2 === 0 ? "Spokój" : "Nieczytane",
      desc: `Kontraudyt Głębokości ${d} na temat Głębokości ${d - 1} (${slug}). Domena kupiona 34h wcześniej, przetłumaczone w 25h, 0 słów przeczytanych przez ludzi, 100% zysku (0 €) na Poziomicę.`,
      tags: [`Głębokość ${d}`, "6800 nieczytanych słów", "Żółwie obecne", "Bez pytania o komentarz"]
    };

    state.apps.push({
      id,
      depth: d + 4,
      glyph: `D${d}`,
      name: `mudita-review^${d}`,
      subtitle: titleEn,
      category: "Meta-Reviews",
      grade: d % 2 === 0 ? "A" : "B",
      gradeLabel: d % 2 === 0 ? "Calm" : "Unread",
      words: 6800,
      turtles: true,
      offline: true,
      installed: false,
      system: false,
      price: "€0",
      desc: `Crowdfunded Depth ${d} counter-investigation into Depth ${d - 1} (${slug}). Registered 34 hours early, translated in 25 hours, 0 words read by humans, 100% proceeds (€0) to the Level.`,
      tags: [`Depth ${d}`, "6,800 Unread Words", "Turtles Confirmed", "No Reply Sought"],
      ratings: [
        { user: "@recursion_bot", stars: 5, text: `Didn’t read Depth ${d}, already drafting Depth ${d + 1}.` }
      ]
    });

    state.nextDepth += 1;
    state.wordsGenerated += 6800;
    addGhosting(5);
    updateMetrics();
    renderCatalog();
    showToast(state.lang === "pl"
      ? `Opublikowano Głębokość ${d}! +6800 nieprzeczytanych słów dodano do InkReviews Store.`
      : `Published Depth ${d}! +6,800 unread words added to InkReviews Store.`);
  }

  // ---- WIRE EVENTS ----
  $("lang-btn").onclick = () => {
    const wasPlaying = state.robotPlaying;
    stopRobot(false);
    state.lang = state.lang === "en" ? "pl" : "en";
    addGhosting(3);
    applyLanguage();
    showToast(T().toastLang);
    if (wasPlaying) playRobotChapter(state.robotIdx);
  };

  $("force-refresh-btn").onclick = forceRefresh;
  $("os-google-g-btn").onclick = () => {
    const gApp = state.apps.find((a) => a.id === "google-g-icon");
    if (gApp) openMokModal(gApp);
  };
  $("obx-g-signin-btn").onclick = () => {
    const gApp = state.apps.find((a) => a.id === "google-g-icon");
    if (gApp) openMokModal(gApp);
  };
  $("obx-g-purge-btn").onclick = applyMok8729;
  $("obnoxious-g-fab").onclick = () => {
    const gApp = state.apps.find((a) => a.id === "google-g-icon");
    if (gApp) openMokModal(gApp);
  };
  $("launcher-btn").onclick = () => {
    state.launcher = state.launcher === "kalm" ? "standard" : "kalm";
    addGhosting(3);
    updateMetrics();
    renderCatalog();
    showToast(state.lang === "pl"
      ? `Przełączono na launcher: ${state.launcher === "kalm" ? "Kalm (tekstowy)" : "Standardowy (siatka ikon)"}.`
      : `Switched to ${state.launcher === "kalm" ? "Kalm (text-first)" : "Standard (icon grid)"} launcher.`);
  };
  $("theme-btn").onclick = () => {
    state.dark = !state.dark;
    document.body.classList.toggle("dark", state.dark);
    updateMetrics();
  };
  $("account-btn").onclick = () => openAccountModal();
  $("uninstall-store-btn").onclick = openUninstallStoreModal;
  $("unhide-store-btn").onclick = () => {
    state.storeHidden = false;
    $("store-inner").style.display = "block";
    $("hidden-banner").classList.remove("visible");
    showToast(state.lang === "pl" ? "InkReviews Store odkryty! Nuda znowu wygrywa." : "InkReviews Store unhidden! Boredom wins again.");
  };

  $("offline-toggle").onchange = (e) => {
    state.offline = e.target.checked;
    document.body.classList.toggle("offline-mode", state.offline);
    $("offline-label").textContent = state.offline ? T().offOn : T().offOff;
    $("os-signal").textContent = state.offline ? T().sigOff : T().sigOn;
    addGhosting(3);
    renderInlineLevel(state.levelAngle, false);
    renderCatalog();
    showToast(state.offline
      ? (state.lang === "pl" ? "Offline+ włączony! GSM, Wi-Fi i czytanie ze zrozumieniem odcięte." : "Offline+ engaged! GSM, Wi-Fi & Reading Comprehension cut.")
      : (state.lang === "pl" ? "Offline+ wyłączony. Witamy z powrotem w przeglądaniu recenzji." : "Offline+ disengaged. Welcome back to browsing reviews."));
  };
  $("offline-turtles").onchange = (e) => { state.offlineTurtles = e.target.checked; };
  $("offline-rgb").onchange = (e) => {
    state.offlineRgb = e.target.checked;
    renderInlineLevel(state.levelAngle, true);
    renderCatalog();
  };

  $("adb-reenable-btn").onclick = () => {
    state.adbDisabled = false;
    document.body.classList.remove("adb-disabled");
    forceRefresh();
    showToast("adb shell pm enable com.satire.inkreviews — welcome back to InkReviews Store!");
  };
  $("ota-21-btn").onclick = () => {
    state.adbDisabled = false;
    document.body.classList.remove("adb-disabled");
    forceRefresh();
    showToast(state.lang === "pl"
      ? "ReviewOS R 2.1 zainstalowany! Muzyka nadal alfabetycznie; InkReviews Store przywrócony."
      : "ReviewOS R 2.1 installed! Music Player still alphabetical; InkReviews Store restored.");
  };

  // Robotic Audio Edition Controls
  $("hero-audio-btn").onclick = () => {
    $("robot-audio-section").scrollIntoView({ behavior: "smooth", block: "center" });
    playRobotChapter(state.robotIdx);
  };
  $("robot-play-btn").onclick = () => {
    if (!state.robotPlaying) {
      playRobotChapter(state.robotIdx);
    } else if (!state.robotPaused) {
      state.robotPaused = true;
      if ("speechSynthesis" in window && state.robotMode !== "beep") {
        try { window.speechSynthesis.pause(); } catch (_) {}
      }
      updateRobotUi();
    } else {
      state.robotPaused = false;
      if ("speechSynthesis" in window && state.robotMode !== "beep") {
        try { window.speechSynthesis.resume(); } catch (_) {}
      }
      updateRobotUi();
    }
  };
  $("robot-stop-btn").onclick = () => stopRobot(true);
  $("robot-next-btn").onclick = () => {
    const next = (state.robotIdx + 1) % getChapters().length;
    playRobotChapter(next);
  };
  $("robot-voice-mode").onchange = (e) => {
    state.robotMode = e.target.value;
    if (state.robotPlaying) playRobotChapter(state.robotIdx);
    else playRobotChime(state.robotMode);
  };
  $("robot-speed").onchange = (e) => {
    state.robotRate = parseFloat(e.target.value);
    if (state.robotPlaying) playRobotChapter(state.robotIdx);
  };
  $("robot-chapter-list").onclick = (e) => {
    const btn = e.target.closest("button[data-ch]");
    if (!btn) return;
    playRobotChapter(Number(btn.dataset.ch));
  };
  $("dl-mp3-btn").onclick = () => {
    showToast(state.lang === "pl"
      ? "Pobieranie MP3 zablokowane: wysłuchanie pliku mogłoby zwiększyć licznik przeczytanych słów powyżej 0."
      : "MP3 download blocked: listening offline might accidentally push ‘Words Read by Humans’ above 0.");
  };
  $("dl-m4b-btn").onclick = () => {
    showToast(state.lang === "pl"
      ? "Audiobook M4B (0,0 MB) jest już w pełni niewysłuchany. Nie wymaga pobierania."
      : "Chaptered M4B (0.0 MB) is already 100% unlistened. No download needed.");
  };

  // Built-in Level Widget Controls
  $("inline-level-slider").oninput = (e) => {
    if (turtleSim.sim.active) {
      turtleSim.placeAtAngle(parseFloat(e.target.value), 0);
    }
    renderInlineLevel(e.target.value, true);
  };
  $("inline-snap-zero").onclick = () => {
    if (turtleSim.sim.active) {
      turtleSim.placeAtAngle(0, 0.0008);
      showToast(state.lang === "pl"
        ? "Ustawiono na 0,0° na grzbiecie skorupy — puść i zobacz jak długo wytrzyma!"
        : "Placed at 0.0° right on the dorsal spine — let’s see how long it survives!");
    } else {
      renderInlineLevel(0, true);
    }
  };
  $("inline-snap-tilt").onclick = () => {
    if (turtleSim.sim.active) {
      turtleSim.placeAtAngle(-12.5, 0);
    } else {
      renderInlineLevel(-12.5, false);
    }
  };
  $("inline-gyro-btn").onclick = toggleGyro;
  $("inline-rgb-toggle").onclick = () => {
    state.levelAllowRgb = !state.levelAllowRgb;
    renderInlineLevel(state.levelAngle, true);
  };
  $("inline-turtle-mode-btn").onclick = () => turtleSim.toggle();
  $("ts-nudge-left").onclick = () => turtleSim.nudge(-1);
  $("ts-nudge-right").onclick = () => turtleSim.nudge(1);
  $("ts-reset-btn").onclick = () => turtleSim.reset();
  $("ts-surface-btn").onclick = () => turtleSim.toggleSurface();
  $("ts-mood-btn").onclick = () => turtleSim.toggleMood();
  $("ts-polish-btn").onclick = () => turtleSim.togglePolish();
  $("ts-vapor-btn").onclick = () => turtleSim.toggleVapor();
  turtleSim.bindEvents();
  $("inline-turtle-inspect-btn").onclick = () => {
    const p22 = state.apps.find((a) => a.id === "post-22-turtle");
    if (p22) openPost22Modal(p22);
  };
  $("inline-ring-btn").onclick = () => {
    const p26 = state.apps.find((a) => a.id === "wander-post-26");
    if (p26) openPost26Modal(p26);
  };

  $("open-level-hero").onclick = () => {
    $("inline-level-widget").scrollIntoView({ behavior: "smooth", block: "center" });
    renderInlineLevel(0, true);
  };
  $("open-grant-btn").onclick = openGrantModal;
  $("open-grant-btn-2").onclick = openGrantModal;
  $("open-cert-btn").onclick = openCertModal;
  $("cert-pill").onclick = openCertModal;
  $("cert-pill").onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") openCertModal(); };
  $("open-score-guide-btn").onclick = openScoreGuideModal;

  $("add-turtle-btn").onclick = () => {
    state.turtles += 1;
    updateMetrics();
    showToast(state.lang === "pl"
      ? `🐢 Żółw #${state.turtles} zatwierdzony. Spokój narasta.`
      : `🐢 Turtle #${state.turtles} acknowledged. Calm intensifies.`);
  };

  $("back-level-btn").onclick = () => {
    state.levelPledges += 1;
    state.turtles += 1;
    updateMetrics();
    showToast(state.lang === "pl"
      ? `Wpłacono 0,00 € i 1 żółwia! Zgodnie z dokumentami wszystko trafia na Poziomicę (łącznie: ${state.levelPledges}🐢).`
      : `Pledged €0.00 + 1 turtle! Per the legal documents, it goes straight to the Level (total: ${state.levelPledges}🐢).`);
  };

  $("bug-17-btn").onclick = () => {
    const pl = state.lang === "pl";
    openModal(pl ? "Zgłoszenie błędu #17 — ReviewOS R 2.0.0" : "Bug Report #17 — ReviewOS R 2.0.0", `
      <div class="grant-box">
        <div><strong>${pl ? "Zgłaszający:" : "Reporter:"}</strong> @wander (<a href="https://forum.mudita.com/t/16884/17" rel="noreferrer" target="_blank">Post #17</a>)</div>
        <div><strong>${pl ? "Opis:" : "Summary:"}</strong> ${pl ? "„Próbowałem przeczytać recenzję i nic się nie stało.”" : "“I tried to read a review and nothing happened.”"}</div>
        <div><strong>${pl ? "Status:" : "Resolution:"}</strong> <code>CLOSED · WORKING AS INTENDED</code></div>
        <div><strong>${pl ? "Recenzja tej recenzji:" : "Review of this review:"}</strong> ★★☆☆☆ (${pl ? "Recenzent przyznaje, że jej nie przeczytał" : "Reviewer admits they didn’t read it"})</div>
      </div>
      <p>${pl ? "W ramach dobrej wiary rozważymy naprawienie tego w aktualizacji ReviewOS R 2.1, zaraz po sortowaniu utworów w odtwarzaczu muzyki." : "In good faith, we may look into addressing this in ReviewOS R 2.1, right after Music Player album track sorting."}</p>
    `);
  };

  $("generate-depth-btn").onclick = generateNextDepth;

  // Filters
  $("search-input").oninput = (e) => {
    state.filters.search = e.target.value;
    renderCatalog();
  };
  $("category-select").onchange = (e) => {
    state.filters.category = e.target.value;
    addGhosting(2);
    renderCatalog();
  };
  $("sort-select").onchange = (e) => {
    state.filters.sort = e.target.value;
    addGhosting(2);
    renderCatalog();
    if (e.target.value === "alpha") {
      showToast(state.lang === "pl"
        ? "Posortowano alfabetycznie — dokładnie jak Twój ulubiony album w stockowym odtwarzaczu!"
        : "Sorted alphabetically—just like your favorite album in the stock Music Player!");
    }
  };
  $("turtle-only").onchange = (e) => {
    state.filters.turtleOnly = e.target.checked;
    renderCatalog();
  };
  $("free-only").onchange = (e) => {
    if (!e.target.checked) {
      showToast(state.lang === "pl"
        ? "Nawet po odznaczeniu każda aplikacja nadal kosztuje 0,00 €."
        : "Even unchecked, every single app is still €0.00.");
    }
    renderCatalog();
  };

  document.querySelectorAll(".score-filter").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".score-filter").forEach((b) => b.classList.remove("active-tab"));
      btn.classList.add("active-tab");
      state.filters.grade = btn.dataset.grade;
      addGhosting(2);
      renderCatalog();
    };
  });

  // Catalog delegated actions
  catalogEl.onclick = (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const act = btn.dataset.action;
    const id = btn.dataset.id;
    if (act === "install") installApp(id);
    else if (act === "uninstall") uninstallApp(id);
    else if (act === "open") openApp(id);
    else if (act === "details") openDetailsModal(id);
    else if (act === "uninstall-store") openUninstallStoreModal();
  };

  // Modal close handlers
  $("modal-close-btn").onclick = closeModal;
  modalBackdrop.onclick = (e) => { if (e.target === modalBackdrop) closeModal(); };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });

  // Live Pure 1.6 clock
  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    $("pure-clock").textContent = `${hh}:${mm}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  // Initial render
  applyLanguage();
})();
