/* Standalone Treaty of Calm and Reviews Ratification Page (/treaty) */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const i18n = {
    en: {
      pageTitle: "Treaty of Calm and Reviews — InkReviews Store | ReviewOS R 2.0.0",
      parodyPill: "Unofficial parody · not affiliated with Mudita or Google",
      navStore: "← Store",
      navLevel: "🐢 Spirit Level",
      navRing: "◎ Avatar Ring",
      navTreaty: "📜 Treaty",
      langBtn: "PL · Polski",
      dark: "Dark Mode",
      light: "Light Mode",
      forceRefresh: "Force Refresh",
      badge: "TREATY NO. 1 · SIGNED",
      crestLeft: "Treaty Series No. 1 · Instrument of Ratification",
      crestRight: "Countersigned 21 December 2026",
      heading: "Treaty of Calm and Reviews",
      sub: "between the Ministry of Calm (@wander) and the InkReviews Store (@kongeskog)",
      statusHtml: "<strong>Status:</strong> Signed by both Parties. Signed by the <a href=\"https://wanderthe.dev/ministry/treaty/\" rel=\"noreferrer\" target=\"_blank\">Ministry of Calm</a> on 20 December 2026 (<a href=\"https://forum.mudita.com/t/16884/44\" rel=\"noreferrer\" target=\"_blank\">#44</a>); countersigned by the <strong>InkReviews Store</strong> on 21 December 2026, slowly, at the moment (<a href=\"https://forum.mudita.com/t/16884/63\" rel=\"noreferrer\" target=\"_blank\">Post #63</a> · <a href=\"https://github.com/wanderwildwood/wanderwildwood.github.io/pull/1\" rel=\"noreferrer\" target=\"_blank\">PR #1</a>). Enters into force on <strong>4 January 2027</strong> once the turtle finishes reading (Article 10).",
      sigsH: "Signatures & Seals",
      p1Name: "The Ministry of Calm",
      p1Date: "Signed 20 December 2026 (@wander · Post #44)",
      p1Note: "Original diplomatic text archived at <a href=\"https://wanderthe.dev/ministry/treaty/\" rel=\"noreferrer\" target=\"_blank\">wanderthe.dev/ministry/treaty/</a>.",
      p2Name: "The InkReviews Store",
      p2Date: "Countersigned 21 December 2026 (@kongeskog · Post #63)",
      p2Note: "Sealed slowly on ReviewOS R 2.0.0 · <a href=\"https://forum.mudita.com/t/16884/63\" rel=\"noreferrer\" target=\"_blank\">Countersigned in Post #63</a> · <a href=\"https://github.com/wanderwildwood/wanderwildwood.github.io/pull/1\" rel=\"noreferrer\" target=\"_blank\">PR #1</a> · Shared turtle displacement: <code>0.00 cm</code>.",
      stampMain: "SIGNED",
      stampSub: "AT THE MOMENT",
      restampBtn: "🖋️ Stamp Ink Seal Again (Slowly)",
      verifyTurtleBtn: "🐢 Verify Shared Turtle (Art. 6)",
      hideBtn: "Hide Treaty (Art. 3)",
      unhideBtn: "Unhide Treaty of Calm and Reviews",
      hiddenMsg: "Treaty Series No. 1 is currently hidden (Article 3). Neither Party takes it personally.",
      uninstallBtn: "Uninstall Treaty (Art. 11)",
      linkMinistry: "🏛️ Original Ministry Text",
      linkPost63: "💬 Forum Countersignature (#63)",
      linkPr1: "PR #1 on GitHub",
      figCap: "Figure 1. Ratification progress. Four steps complete; waiting only for the turtle to finish reading on 4 January 2027.",
      monumentH: "🏛️ Dedicated in Remembrance — Article 4 Commemorative Monument",
      monumentDesc: "To commemorate the signing of Treaty Series No. 1 and honour the common <code>0.0°</code> turtle-shell standard (Article 4), the InkReviews Store formally dedicates <strong>CHELONIA PRIMUS IX — Turtle Level Supreme</strong>: an absurdly over-engineered <code>0.01°</code> dual-axis spirit level featuring 8 WebGL realms, Einstein spacetime curvature, Newton optical prism dispersion, a locked 128 BPM sub-bass symphony, and a 76 KB native Android IMU APK.",
      monLive: "⚡ Launch Chelonia Primus IX (Web Demo)",
      monEncore: "★ Instant Pantheon Finale",
      monRepo: "GitHub & Android APK",
      monCal: "🐢 Store Calibration Office (/level)",
      articlesH: "The Twelve Ratified Articles",
      articlesHtml: `
        <li><strong>Article 1 · Mutual recognition</strong>Each Party recognises the other as calm, at the moment.</li>
        <li><strong>Article 2 · Reviews</strong>The Ministry recognises InkReviews Store as the national archive; the Store recognises the Journal of Calm Studies as peer reviewed, by a turtle.</li>
        <li><strong>Article 3 · Uninstallation</strong>Neither Party shall be uninstalled by the other. Each may be hidden, and shall not take it personally.</li>
        <li><strong>Article 4 · The level</strong>The turtle shell is the common standard of level (<a href="/level">/level</a>, Level 0.1.46, &amp; <a href="https://turtle-level-supreme.vercel.app/" rel="noreferrer" target="_blank">Chelonia Primus IX</a>). A reading of 0.0° is accepted without further inquiry.</li>
        <li><strong>Article 5 · Rings</strong>Rings issued by either Party, including those made at <a href="/ring">/ring</a>, are valid in both territories over any face.</li>
        <li><strong>Article 6 · Exchange of turtles</strong>Each Party exchanges one turtle. As there is only one turtle, it is the same turtle, and it shall not be moved.</li>
        <li><strong>Article 7 · Calendar sync</strong>Noted and retired in full. Neither Party shall mention it again.</li>
        <li><strong>Article 8 · Kindness</strong>Neither Party shall make anyone in the thread the punchline. Both assume everyone bought this phone wanting something calmer.</li>
        <li><strong>Article 9 · Disputes</strong>Referred to the turtle, reading one exhibit a day. Its findings shall be 0.0°.</li>
        <li><strong>Article 10 · Entry into force</strong>Enters into force when the second Party signs, or when the turtle finishes reading (4 January 2027), whichever is slower.</li>
        <li><strong>Article 11 · Duration</strong>This Treaty cannot be uninstalled.</li>
        <li><strong>Article 12 · A shared record</strong>Both Parties recognise the <a href="https://wanderthe.dev/ministry/inquiry/" rel="noreferrer" target="_blank">Turtle Inquiry</a> as a shared record held in common.</li>
      `,
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · Treaty Series No. 1 (Countersigned 21 December 2026) · MIT-licensed",
      footStore: "Store",
      footLevel: "Spirit Level",
      footRing: "Avatar Ring",
      footDisclaimer: "<strong>Disclaimer:</strong> A parody treaty between two parody institutions. InkReviews Store, ReviewOS R 2.0.0, and the Ministry of Calm do not exist. Not affiliated with Mudita Sp. z o.o., Google, any government, any crowdfunding platform, or anyone in the forum thread. Nothing on this page sends or stores your data anywhere—everything runs 100% locally in your browser.",
      toastRefresh: "E-Ink Force Refresh complete. Ghosting cleared.",
      toastStamp: (n) => `🖋️ Diplomatic ink seal affixed (#${n}, slowly, at the moment). 0.0°.`,
      toastTurtle: "🐢 Article 6 Audit: The one shared turtle remains completely unmoved (0.00 cm · 0.0°).",
      toastUninstall: "Article 11: This Treaty cannot be uninstalled! (Per Article 3, you may hide it and we shall not take it personally.)",
      toastHidden: "Treaty hidden per Article 3. Neither Party takes it personally."
    },
    pl: {
      pageTitle: "Traktat Spokoju i Recenzji — InkReviews Store | ReviewOS R 2.0.0",
      parodyPill: "Nieoficjalna parodia · bez powiązań z Mudita ani Google",
      navStore: "← Sklep",
      navLevel: "🐢 Poziomica",
      navRing: "◎ Ramka Awatara",
      navTreaty: "📜 Traktat",
      langBtn: "EN · English",
      dark: "Tryb ciemny",
      light: "Tryb jasny",
      forceRefresh: "Wymuś odświeżenie",
      badge: "TRAKTAT NR 1 · PODPISANO",
      crestLeft: "Seria Traktatowa Nr 1 · Dokument Ratyfikacyjny",
      crestRight: "Kontrasygnowano 21 grudnia 2026",
      heading: "Traktat Spokoju i Recenzji",
      sub: "pomiędzy Ministerstwem Spokoju (@wander) a InkReviews Store (@kongeskog)",
      statusHtml: "<strong>Status:</strong> Podpisany przez obie Strony. Podpisany przez <a href=\"https://wanderthe.dev/ministry/treaty/\" rel=\"noreferrer\" target=\"_blank\">Ministerstwo Spokoju</a> 20 grudnia 2026 (<a href=\"https://forum.mudita.com/t/16884/44\" rel=\"noreferrer\" target=\"_blank\">#44</a>); kontrasygnowany przez <strong>InkReviews Store</strong> 21 grudnia 2026, powoli, na ten moment (<a href=\"https://forum.mudita.com/t/16884/63\" rel=\"noreferrer\" target=\"_blank\">Post #63</a> · <a href=\"https://github.com/wanderwildwood/wanderwildwood.github.io/pull/1\" rel=\"noreferrer\" target=\"_blank\">PR #1</a>). Wejście w życie: <strong>4 stycznia 2027</strong>, gdy żółw skończy czytać (Artykuł 10).",
      sigsH: "Podpisy i Pieczęcie",
      p1Name: "Ministerstwo Spokoju",
      p1Date: "Podpisano 20 grudnia 2026 (@wander · Post #44)",
      p1Note: "Oryginalny tekst dyplomatyczny: <a href=\"https://wanderthe.dev/ministry/treaty/\" rel=\"noreferrer\" target=\"_blank\">wanderthe.dev/ministry/treaty/</a>.",
      p2Name: "InkReviews Store",
      p2Date: "Kontrasygnowano 21 grudnia 2026 (@kongeskog · Post #63)",
      p2Note: "Opieczętowane powoli w ReviewOS R 2.0.0 · <a href=\"https://forum.mudita.com/t/16884/63\" rel=\"noreferrer\" target=\"_blank\">Kontrasygnata w Poście #63</a> · <a href=\"https://github.com/wanderwildwood/wanderwildwood.github.io/pull/1\" rel=\"noreferrer\" target=\"_blank\">PR #1</a> · Przemieszczenie żółwia: <code>0,00 cm</code>.",
      stampMain: "PODPISANO",
      stampSub: "NA TEN MOMENT",
      restampBtn: "🖋️ Przybij pieczęć ponownie (Powoli)",
      verifyTurtleBtn: "🐢 Zweryfikuj żółwia (Art. 6)",
      hideBtn: "Ukryj Traktat (Art. 3)",
      unhideBtn: "Odkryj Traktat Spokoju i Recenzji",
      hiddenMsg: "Seria Traktatowa Nr 1 jest obecnie ukryta (Artykuł 3). Żadna ze Stron nie bierze tego do siebie.",
      uninstallBtn: "Odinstaluj Traktat (Art. 11)",
      linkMinistry: "🏛️ Oryginał w Ministerstwie",
      linkPost63: "💬 Kontrasygnata na Forum (#63)",
      linkPr1: "PR #1 na GitHubie",
      figCap: "Rysunek 1. Postęp ratyfikacji. Cztery etapy zakończone; czekamy już tylko, aż żółw skończy czytać 4 stycznia 2027.",
      monumentH: "🏛️ Dedykowane na Pamiątkę — Pomnik Pamiątkowy Artykułu 4",
      monumentDesc: "Dla upamiętnienia podpisania Traktatu Nr 1 oraz wspólnego standardu skorupy żółwia <code>0,0°</code> (Artykuł 4), InkReviews Store oficjalnie dedykuje <strong>CHELONIA PRIMUS IX — Turtle Level Supreme</strong>: absurdalnie przeinżynierowaną dwuosiową poziomicę <code>0,01°</code> z 8 światami WebGL, krzywizną czasoprzestrzeni Einsteina, pryzmatem Newtona, symfonią sub-basową 128 BPM i natywną aplikacją Android APK (76 KB).",
      monLive: "⚡ Uruchom Chelonia Primus IX (Web)",
      monEncore: "★ Natychmiastowy Finał Panteonu",
      monRepo: "GitHub i Android APK",
      monCal: "🐢 Biuro Kalibracji Sklepu (/level)",
      articlesH: "Dwanaście Ratyfikowanych Artykułów",
      articlesHtml: `
        <li><strong>Artykuł 1 · Wzajemne uznanie</strong>Każda ze Stron uznaje drugą za spokojną, na ten moment.</li>
        <li><strong>Artykuł 2 · Recenzje</strong>Ministerstwo uznaje InkReviews Store za archiwum narodowe; Sklep uznaje Journal of Calm Studies za recenzowany przez żółwia.</li>
        <li><strong>Artykuł 3 · Odinstalowanie</strong>Żadna ze Stron nie odinstaluje drugiej. Każda może zostać ukryta i nie weźmie tego do siebie.</li>
        <li><strong>Artykuł 4 · Poziomica</strong>Skorupa żółwia jest wspólnym standardem poziomu (<a href="/level">/level</a>, Level 0.1.46 oraz <a href="https://turtle-level-supreme.vercel.app/" rel="noreferrer" target="_blank">Chelonia Primus IX</a>). Odczyt 0,0° jest przyjmowany bez dalszych pytań.</li>
        <li><strong>Artykuł 5 · Pierścienie</strong>Pierścienie wydane przez obie Strony, w tym z <a href="/ring">/ring</a>, są ważne na obu terytoriach.</li>
        <li><strong>Artykuł 6 · Wymiana żółwi</strong>Każda Strona wymienia jednego żółwia. Ponieważ jest tylko jeden żółw, jest to ten sam żółw i nie wolno go ruszać.</li>
        <li><strong>Artykuł 7 · Synchronizacja kalendarza</strong>Odnotowane i zamknięte. Żadna Strona nie wspomni o tym ponownie.</li>
        <li><strong>Artykuł 8 · Życzliwość</strong>Nikt w wątku nie będzie obiektem drwin. Obie Strony zakładają, że wszyscy kupili ten telefon szukając spokoju.</li>
        <li><strong>Artykuł 9 · Spory</strong>Rozstrzygane przez żółwia czytającego po jednym załączniku dziennie. Werdykt: 0,0°.</li>
        <li><strong>Artykuł 10 · Wejście w życie</strong>Wchodzi w życie po podpisaniu przez drugą Stronę lub po zakończeniu lektury przez żółwia (4 stycznia 2027), zależnie od tego, co nastąpi wolniej.</li>
        <li><strong>Artykuł 11 · Czas trwania</strong>Tego Traktatu nie można odinstalować.</li>
        <li><strong>Artykuł 12 · Wspólny zapis</strong>Obie Strony uznają <a href="https://wanderthe.dev/ministry/inquiry/" rel="noreferrer" target="_blank">Śledztwo Żółwia</a> za wspólny zapis faktów.</li>
      `,
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · Seria Traktatowa Nr 1 (Podpisano 21 grudnia 2026) · Licencja MIT",
      footStore: "Sklep",
      footLevel: "Poziomica",
      footRing: "Ramka Awatara",
      footDisclaimer: "<strong>Zastrzeżenie:</strong> To jest parodia traktatu pomiędzy dwiema fikcyjnymi instytucjami. InkReviews Store, ReviewOS R 2.0.0 i Ministerstwo Spokoju nie istnieją. Strona nie jest powiązana z Mudita Sp. z o.o., Google, żadnym rządem, platformą crowdfundingową ani osobami z wątku na forum. Żadne dane nie są nigdzie wysyłane — wszystko działa w 100% lokalnie w Twojej przeglądarce.",
      toastRefresh: "Pełne odświeżenie E-Ink zakończone. Duchy ekranu usunięte.",
      toastStamp: (n) => `🖋️ Pieczęć dyplomatyczna przybita (#${n}, powoli, na ten moment). 0,0°.`,
      toastTurtle: "🐢 Kontrola Art. 6: Wspólny żółw pozostaje całkowicie nieruchomy (0,00 cm · 0,0°).",
      toastUninstall: "Artykuł 11: Tego Traktatu nie można odinstalować! (Zgodnie z Art. 3 możesz go ukryć — nie weźmiemy tego do siebie.)",
      toastHidden: "Traktat ukryty zgodnie z Artykułem 3. Żadna Strona nie bierze tego do siebie."
    }
  };

  const state = { lang: "en", dark: false, ghosting: 0, stampCount: 1 };
  const T = () => i18n[state.lang];
  let toastTimer = null;

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
  }

  function addGhosting(n) {
    state.ghosting = Math.min(28, state.ghosting + n);
    document.documentElement.style.setProperty("--ghost", (state.ghosting / 420).toFixed(4));
    $("ghost-status").textContent = state.lang === "pl" ? `DUCHY E-INK: ${state.ghosting}%` : `GHOSTING: ${state.ghosting}%`;
  }

  function forceRefresh() {
    document.body.classList.remove("flashing");
    void document.body.offsetWidth;
    document.body.classList.add("flashing");
    state.ghosting = 0;
    document.documentElement.style.setProperty("--ghost", "0");
    $("ghost-status").textContent = state.lang === "pl" ? "DUCHY E-INK: 0%" : "GHOSTING: 0%";
    showToast(T().toastRefresh);
    setTimeout(() => document.body.classList.remove("flashing"), 380);
  }

  function applyLanguage() {
    const t = T();
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;
    $("parody-pill").textContent = t.parodyPill;
    $("nav-store-link").textContent = t.navStore;
    $("nav-level-link").textContent = t.navLevel;
    $("nav-ring-link").textContent = t.navRing;
    $("nav-treaty-link").textContent = t.navTreaty;
    $("lang-btn").textContent = t.langBtn;
    $("theme-btn").textContent = state.dark ? t.light : t.dark;
    $("force-refresh-btn").textContent = t.forceRefresh;
    $("treaty-badge-pill").textContent = t.badge;
    $("crest-left").textContent = t.crestLeft;
    $("crest-right").textContent = t.crestRight;
    $("treaty-heading").textContent = t.heading;
    $("treaty-sub").textContent = t.sub;
    $("treaty-status-box").innerHTML = t.statusHtml;
    $("sigs-heading").textContent = t.sigsH;
    $("sig-p1-name").textContent = t.p1Name;
    $("sig-p1-date").textContent = t.p1Date;
    $("sig-p1-note").innerHTML = t.p1Note;
    $("sig-p2-name").textContent = t.p2Name;
    $("sig-p2-date").textContent = t.p2Date;
    $("sig-p2-note").innerHTML = t.p2Note;
    $("stamp-ministry").innerHTML = `${t.stampMain}<small>${t.stampSub}</small>`;
    $("stamp-store").innerHTML = `${t.stampMain}<small>${t.stampSub}</small>`;
    $("restamp-btn").textContent = t.restampBtn;
    $("verify-turtle-btn").textContent = t.verifyTurtleBtn;
    $("hide-treaty-btn").textContent = t.hideBtn;
    $("unhide-treaty-btn").textContent = t.unhideBtn;
    $("hidden-msg").textContent = t.hiddenMsg;
    $("uninstall-treaty-btn").textContent = t.uninstallBtn;
    $("link-ministry-treaty").textContent = t.linkMinistry;
    $("link-post63").textContent = t.linkPost63;
    $("link-pr1").textContent = t.linkPr1;
    $("fig-caption").textContent = t.figCap;
    $("monument-heading").textContent = t.monumentH;
    $("monument-desc").innerHTML = t.monumentDesc;
    $("monument-live-btn").textContent = t.monLive;
    $("monument-encore-btn").textContent = t.monEncore;
    $("monument-repo-btn").textContent = t.monRepo;
    $("monument-cal-btn").textContent = t.monCal;
    $("articles-heading").textContent = t.articlesH;
    $("articles-list").innerHTML = t.articlesHtml;
    $("foot-left").textContent = t.footLeft;
    $("foot-store").textContent = t.footStore;
    $("foot-level").textContent = t.footLevel;
    $("foot-ring").textContent = t.footRing;
    $("foot-disclaimer").innerHTML = t.footDisclaimer;
    $("ghost-status").textContent = state.lang === "pl" ? `DUCHY E-INK: ${state.ghosting}%` : `GHOSTING: ${state.ghosting}%`;
  }

  $("restamp-btn").onclick = () => {
    state.stampCount += 1;
    const st = $("stamp-store");
    st.classList.add("thump");
    setTimeout(() => st.classList.remove("thump"), 200);
    addGhosting(2);
    showToast(T().toastStamp(state.stampCount));
  };

  $("verify-turtle-btn").onclick = () => showToast(T().toastTurtle);
  $("uninstall-treaty-btn").onclick = () => showToast(T().toastUninstall);

  $("hide-treaty-btn").onclick = () => {
    $("treaty-article").style.display = "none";
    $("treaty-hidden-banner").classList.add("visible");
    showToast(T().toastHidden);
  };
  $("unhide-treaty-btn").onclick = () => {
    $("treaty-article").style.display = "block";
    $("treaty-hidden-banner").classList.remove("visible");
  };

  $("lang-btn").onclick = () => {
    state.lang = state.lang === "en" ? "pl" : "en";
    addGhosting(2);
    applyLanguage();
  };
  $("theme-btn").onclick = () => {
    state.dark = !state.dark;
    document.body.classList.toggle("dark", state.dark);
    $("theme-btn").textContent = state.dark ? T().light : T().dark;
  };
  $("force-refresh-btn").onclick = forceRefresh;

  applyLanguage();
})();
