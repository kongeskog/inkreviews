/* Standalone Turtle Spirit Level Avatar Ring Studio (/ring) */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const i18n = {
    en: {
      pageTitle: "Avatar Ring Studio — InkReviews Store | ReviewOS R 2.0.0",
      parodyPill: "Unofficial parody · not affiliated with Mudita or Google",
      navStore: "← Store",
      navLevel: "🐢 Spirit Level",
      navRing: "◎ Avatar Ring",
      navTreaty: "📜 Treaty",
      langBtn: "PL · Polski",
      dark: "Dark Mode",
      light: "Light Mode",
      forceRefresh: "Force Refresh",
      badge: "100% CALM · UNREMOVABLE",
      kicker: "Mudita Forum Topic 16884 · Post #26 (@wander) & Post #27 (@kongeskog 🫡)",
      heading: "Turtle Spirit Level Avatar Ring Studio",
      sub: "For everyone who stands with the Turtle Spirit Level: drop a local photo underneath <strong>@wander’s original 1024×1024 transparent ring</strong> (stays 100% in your browser RAM—never uploaded!), frame it, export a crisp PNG, and remember: <strong>it cannot be uninstalled.</strong>",
      dropHint: "Click canvas or drag & drop a photo anywhere on the ring",
      lblPhoto: "Photo underneath (local only):",
      lblInitials: "Or initials / emoji:",
      lblZoom: "Zoom:",
      lblPanX: "Shift X:",
      lblPanY: "Shift Y:",
      downloadBtn: "Download PNG (1024×1024)",
      styleWander: "Style: @wander’s Original Ring",
      styleClassic: "Style: 100% Calm (Procedural)",
      styleVapor: "Style: Vaporwave 1984 (#29 🌴)",
      styleEink: "Style: Calm E-Ink",
      styleRgb: "Style: Illegal RGB 0.0°",
      transOn: "Transparent Ring Only: ON",
      transOff: "Transparent Ring Only: OFF",
      resetPhoto: "Reset Photo Framing",
      removeBtn: "Uninstall Ring",
      rollTitle: "🫡 Solidarity Roll Call (“I’m doing my part!” — Post #27):",
      saluteBtn: "🫡 I’m Doing My Part! (+1 Roll Call)",
      linkP26: "Original Post #26 (@wander)",
      linkP27: "Post #27 (@kongeskog 🫡)",
      linkP29: "Post #29 (Vaporwave 🌴)",
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · Original ring artwork by @wander (Post #26) · MIT-licensed code",
      footStore: "Back to InkReviews Store",
      footLevel: "Spirit Level",
      footDisclaimer: "<strong>Disclaimer:</strong> A parody. InkReviews Store and ReviewOS R 2.0.0 do not exist. Not affiliated with Mudita Sp. z o.o., Google, any government, any crowdfunding platform, or anyone in the forum thread. Nothing on this page sends or stores your photos or data anywhere—everything runs 100% locally in your browser.",
      toastDownload: "Downloaded 1024×1024 PNG! Once set as your profile pic, it cannot be uninstalled.",
      toastRemove: "Blocked in Settings: the Turtle Spirit Level ring cannot be uninstalled! (Working as intended.)",
      toastRefresh: "E-Ink Force Refresh complete. Ghosting cleared.",
      toastSalute: (h) => `🫡 You’re doing your part! ${h} added to the unremovable roll call.`
    },
    pl: {
      pageTitle: "Studio Pierścienia Awatara — InkReviews Store | ReviewOS R 2.0.0",
      parodyPill: "Nieoficjalna parodia · bez powiązań z Mudita ani Google",
      navStore: "← Sklep",
      navLevel: "🐢 Poziomica",
      navRing: "◎ Ramka Awatara",
      navTreaty: "📜 Traktat",
      langBtn: "EN · English",
      dark: "Tryb ciemny",
      light: "Tryb jasny",
      forceRefresh: "Wymuś odświeżenie",
      badge: "100% SPOKÓJ · NIEUSUWALNA",
      kicker: "Forum Mudita Wątek 16884 · Post #26 (@wander) i Post #27 (@kongeskog 🫡)",
      heading: "Studio Pierścienia Awatara: Żółwia Poziomica",
      sub: "Dla każdego, kto stoi murem za Żółwią Poziomicą: wrzuć lokalnie swoje zdjęcie pod <strong>oryginalną przezroczystą ramkę @wander 1024×1024</strong> (zostaje w RAM przeglądarki — zero wysyłania!), wykadruj, pobierz PNG i pamiętaj: <strong>nie da się jej odinstalować.</strong>",
      dropHint: "Kliknij podgląd albo przeciągnij i upuść zdjęcie prosto na ramkę",
      lblPhoto: "Zdjęcie pod spodem (lokalne):",
      lblInitials: "Lub inicjały / emoji:",
      lblZoom: "Powiększenie:",
      lblPanX: "Przesuń X:",
      lblPanY: "Przesuń Y:",
      downloadBtn: "Pobierz PNG (1024×1024)",
      styleWander: "Styl: Oryginalna ramka @wander",
      styleClassic: "Styl: 100% Calm (Proceduralna)",
      styleVapor: "Styl: Vaporwave 1984 (#29 🌴)",
      styleEink: "Styl: Spokojny E-Ink",
      styleRgb: "Styl: Nielegalne RGB 0,0°",
      transOn: "Tylko przezroczysta ramka: WŁ.",
      transOff: "Tylko przezroczysta ramka: WYŁ.",
      resetPhoto: "Resetuj kadrowanie",
      removeBtn: "Odinstaluj ramkę",
      rollTitle: "🫡 Lista Solidarności („I’m doing my part!” — Post #27):",
      saluteBtn: "🫡 Robię swoje! (+1 na listę)",
      linkP26: "Oryginał Post #26 (@wander)",
      linkP27: "Post #27 (@kongeskog 🫡)",
      linkP29: "Post #29 (Vaporwave 🌴)",
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · Oryginalna ramka @wander (Post #26) · Kod na licencji MIT",
      footStore: "Wróć do InkReviews Store",
      footLevel: "Poziomica",
      footDisclaimer: "<strong>Zastrzeżenie:</strong> To jest parodia. InkReviews Store i ReviewOS R 2.0.0 nie istnieją. Strona nie jest powiązana z Mudita Sp. z o.o., Google, żadnym rządem, platformą crowdfundingową ani osobami z wątku na forum. Żadne zdjęcia ani dane nie są nigdzie wysyłane — wszystko działa w 100% lokalnie w Twojej przeglądarce.",
      toastDownload: "Pobrano PNG 1024×1024! Po ustawieniu na forum nie da się go odinstalować.",
      toastRemove: "Odmowa w Ustawieniach: ramki Żółwiej Poziomicy nie można odinstalować! (Zgodnie ze specyfikacją.)",
      toastRefresh: "Pełne odświeżenie E-Ink zakończone. Duchy ekranu usunięte.",
      toastSalute: (h) => `🫡 Robisz swoje! ${h} dodany do nieusuwalnej listy Żółwiej Poziomicy.`
    }
  };

  const state = {
    lang: "en",
    dark: false,
    ghosting: 0,
    ringStyle: new URLSearchParams(window.location.search).get("style") === "vaporwave" ? "vaporwave" : "wander", // "wander" | "vaporwave" | "classic" | "eink" | "rgb"
    transparentOnly: false,
    userImg: null,
    zoom: 1.0,
    panX: 0,
    panY: 0,
    rollCall: ["@wander (Post #26)", "@kongeskog 🫡 (Post #27)"]
  };

  const canvas = $("ring-canvas");
  const ctx = canvas.getContext("2d");
  const toastEl = $("toast");
  const wanderRingImg = new Image();
  let wanderRingLoaded = false;
  let toastTimer = null;

  const T = () => i18n[state.lang];

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3600);
  }

  function addGhosting(amount = 2) {
    state.ghosting = Math.min(28, state.ghosting + amount);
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

  function styleBtnLabel() {
    const t = T();
    if (state.ringStyle === "wander") return t.styleWander;
    if (state.ringStyle === "classic") return t.styleClassic;
    if (state.ringStyle === "vaporwave") return t.styleVapor;
    if (state.ringStyle === "rgb") return t.styleRgb;
    return t.styleEink;
  }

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

  function drawUserPhotoInside(cx, cy, clipR, einkWash) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, clipR, 0, Math.PI * 2);
    ctx.clip();
    if (state.userImg) {
      const baseScale = Math.max((clipR * 2) / state.userImg.width, (clipR * 2) / state.userImg.height);
      const scale = baseScale * state.zoom;
      const dw = state.userImg.width * scale;
      const dh = state.userImg.height * scale;
      const ox = (state.panX / 100) * (clipR * 2);
      const oy = (state.panY / 100) * (clipR * 2);
      ctx.drawImage(state.userImg, cx - dw / 2 + ox, cy - dh / 2 + oy, dw, dh);
      if (einkWash) {
        ctx.fillStyle = "rgba(244,243,238,0.18)";
        ctx.fillRect(0, 0, cx * 2, cy * 2);
      }
    } else {
      const isRgb = state.ringStyle === "rgb";
      ctx.fillStyle = isRgb ? "#121216" : "#f4f3ee";
      ctx.fillRect(cx - clipR, cy - clipR, clipR * 2, clipR * 2);
      ctx.fillStyle = isRgb ? "#00ff66" : (state.ringStyle === "eink" ? "#111111" : "#144a16");
      const fontSize = Math.round(clipR * 0.56 * state.zoom);
      ctx.font = `700 ${fontSize}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const ox = (state.panX / 100) * clipR;
      const oy = (state.panY / 100) * clipR;
      ctx.fillText(($("ring-initials").value || "🐢").slice(0, 8), cx + ox, cy + oy + Math.round(clipR * 0.03));
    }
    ctx.restore();
  }

  function renderCanvas() {
    ctx.clearRect(0, 0, 1024, 1024);

    if (state.ringStyle === "wander") {
      if (!state.transparentOnly) {
        drawUserPhotoInside(512, 512, 418, false);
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

    // Procedural styles at 2x HiDPI (512 logical -> 1024 physical)
    ctx.save();
    ctx.scale(2, 2);
    const cx = 256, cy = 256;
    const innerR = 178;
    const outerR = 248;
    const isRgb = state.ringStyle === "rgb";
    const isClassic = state.ringStyle === "classic";
    const isVapor = state.ringStyle === "vaporwave";
    const pl = state.lang === "pl";

    if (!state.transparentOnly) {
      drawUserPhotoInside(cx, cy, innerR, state.ringStyle === "eink");
    }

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
    } else if (isVapor) {
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, "#19093b");
      grad.addColorStop(0.45, "#7b1fa2");
      grad.addColorStop(0.78, "#ff1e8e");
      grad.addColorStop(1, "#ffae00");
      ctx.fillStyle = grad;
    } else if (isClassic) {
      ctx.fillStyle = "#164d19";
    } else {
      ctx.fillStyle = "#222222";
    }
    ctx.fill();

    ctx.lineWidth = 7;
    ctx.strokeStyle = isVapor ? "#05f7ff" : (isClassic ? "#ffd400" : "#111111");
    ctx.beginPath();
    ctx.arc(cx, cy, outerR - 3.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, innerR + 3.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = isVapor ? "rgba(5,247,255,0.55)" : (isClassic ? "rgba(255,212,0,0.5)" : "rgba(244,243,238,0.45)");
    for (let deg = 0; deg < 360; deg += 15) {
      const rad = (deg * Math.PI) / 180;
      const tickIn = deg % 45 === 0 ? outerR - 18 : outerR - 11;
      ctx.lineWidth = deg % 45 === 0 ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * tickIn, cy + Math.sin(rad) * tickIn);
      ctx.lineTo(cx + Math.cos(rad) * (outerR - 6), cy + Math.sin(rad) * (outerR - 6));
      ctx.stroke();
    }

    // Mini level vial at 3 o'clock centered at 0.0°
    ctx.save();
    ctx.fillStyle = isVapor ? "#05f7ff" : (isRgb ? "#00ff66" : (isClassic ? "#ffd400" : "#f4f3ee"));
    ctx.strokeStyle = isVapor ? "#19093b" : "#111111";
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
    ctx.fillStyle = isVapor ? "#ff1e8e" : (isRgb ? "#ff2a6d" : "#7cb518");
    ctx.beginPath();
    ctx.ellipse(469, 256, 7.5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = isVapor ? "#ffe64d" : (isRgb ? "#111111" : (isClassic ? "#ffd400" : "#f4f3ee"));
    const topMsg = isVapor
      ? "★ PRO-TURTLE SPIRIT LEVEL ★"
      : (pl ? "★ STOJĘ Z ŻÓŁWIĄ POZIOMICĄ ★" : "★ I STAND WITH TURTLE LEVEL ★");
    const botMsg = isVapor
      ? "★ 100% CALM · 100% LEVEL ★"
      : (pl ? "★ NIE DA SIĘ ODINSTALOWAĆ ★" : "★ CANNOT BE UNINSTALLED ★");
    drawArcText(topMsg, 213, -Math.PI * 0.85, -Math.PI * 0.15, false);
    drawArcText(botMsg, 213, Math.PI * 0.85, Math.PI * 0.15, true);

    ctx.save();
    ctx.fillStyle = isVapor ? "#19093b" : (isClassic ? "#ffd400" : "#f4f3ee");
    ctx.strokeStyle = isVapor ? "#05f7ff" : "#111111";
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(12, 228, 62, 56, 10);
    else ctx.rect(12, 228, 62, 56);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isVapor ? "#ff4fd8" : (isClassic ? "#164d19" : "#111111");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "20px system-ui, sans-serif";
    ctx.fillText(isVapor ? "🌴" : "🐢", 43, 245);
    ctx.font = "800 12px ui-monospace, monospace";
    ctx.fillText("100%", 43, 263);
    ctx.font = "800 11px ui-monospace, monospace";
    ctx.fillText(isVapor ? "LVL" : "CALM", 43, 275);
    ctx.restore();
    ctx.restore();
    ctx.restore();
  }

  function loadFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        state.userImg = img;
        state.transparentOnly = false;
        state.zoom = 1.0;
        state.panX = 0;
        state.panY = 0;
        syncSliders();
        applyLanguage();
        renderCanvas();
        addGhosting(3);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function syncSliders() {
    $("ring-zoom").value = state.zoom;
    $("ring-pan-x").value = state.panX;
    $("ring-pan-y").value = state.panY;
    $("val-zoom").textContent = `${state.zoom.toFixed(2)}×`;
    $("val-pan-x").textContent = `${state.panX}%`;
    $("val-pan-y").textContent = `${state.panY}%`;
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
    $("ring-badge-pill").textContent = t.badge;
    $("ring-kicker").textContent = t.kicker;
    $("ring-heading").textContent = t.heading;
    $("ring-sub").innerHTML = t.sub;
    $("ring-drop-hint").textContent = t.dropHint;
    $("lbl-photo").textContent = t.lblPhoto;
    $("lbl-initials").textContent = t.lblInitials;
    $("lbl-zoom").innerHTML = `${t.lblZoom} <strong id="val-zoom">${state.zoom.toFixed(2)}×</strong>`;
    $("lbl-pan-x").innerHTML = `${t.lblPanX} <strong id="val-pan-x">${state.panX}%</strong>`;
    $("lbl-pan-y").innerHTML = `${t.lblPanY} <strong id="val-pan-y">${state.panY}%</strong>`;
    $("ring-download-btn").textContent = t.downloadBtn;
    $("ring-style-btn").textContent = styleBtnLabel();
    $("ring-transparent-btn").textContent = state.transparentOnly ? t.transOn : t.transOff;
    $("ring-reset-photo-btn").textContent = t.resetPhoto;
    $("ring-remove-btn").textContent = t.removeBtn;
    $("rollcall-title").textContent = t.rollTitle;
    $("ring-salute-btn").textContent = t.saluteBtn;
    $("link-p26").textContent = t.linkP26;
    $("link-p27").textContent = t.linkP27;
    $("link-p29").textContent = t.linkP29;
    $("foot-left").textContent = t.footLeft;
    $("foot-store").textContent = t.footStore;
    $("foot-level").textContent = t.footLevel;
    $("foot-disclaimer").innerHTML = t.footDisclaimer;
    $("ghost-status").textContent = state.lang === "pl" ? `DUCHY E-INK: ${state.ghosting}%` : `GHOSTING: ${state.ghosting}%`;
    renderCanvas();
  }

  // Load @wander's original 1024x1024 transparent ring
  wanderRingImg.onload = () => {
    wanderRingLoaded = true;
    renderCanvas();
  };
  wanderRingImg.src = "/assets/turtle-spirit-level-ring.webp";

  // Wire UI controls
  $("ring-file-input").onchange = (e) => loadFile(e.target.files && e.target.files[0]);
  canvas.onclick = () => $("ring-file-input").click();
  canvas.ondragover = (e) => { e.preventDefault(); canvas.classList.add("drag-over"); };
  canvas.ondragleave = () => canvas.classList.remove("drag-over");
  canvas.ondrop = (e) => {
    e.preventDefault();
    canvas.classList.remove("drag-over");
    loadFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]);
  };

  $("ring-initials").oninput = renderCanvas;
  $("ring-zoom").oninput = (e) => {
    state.zoom = parseFloat(e.target.value);
    $("val-zoom").textContent = `${state.zoom.toFixed(2)}×`;
    renderCanvas();
  };
  $("ring-pan-x").oninput = (e) => {
    state.panX = parseInt(e.target.value, 10);
    $("val-pan-x").textContent = `${state.panX}%`;
    renderCanvas();
  };
  $("ring-pan-y").oninput = (e) => {
    state.panY = parseInt(e.target.value, 10);
    $("val-pan-y").textContent = `${state.panY}%`;
    renderCanvas();
  };

  $("ring-style-btn").onclick = () => {
    const order = ["wander", "vaporwave", "classic", "eink", "rgb"];
    state.ringStyle = order[(order.indexOf(state.ringStyle) + 1) % order.length];
    $("ring-style-btn").textContent = styleBtnLabel();
    addGhosting(2);
    renderCanvas();
  };

  $("ring-transparent-btn").onclick = () => {
    state.transparentOnly = !state.transparentOnly;
    $("ring-transparent-btn").textContent = state.transparentOnly ? T().transOn : T().transOff;
    renderCanvas();
  };

  $("ring-reset-photo-btn").onclick = () => {
    state.zoom = 1.0;
    state.panX = 0;
    state.panY = 0;
    syncSliders();
    renderCanvas();
  };

  $("ring-remove-btn").onclick = () => {
    showToast(T().toastRemove);
  };

  $("ring-download-btn").onclick = () => {
    const a = document.createElement("a");
    a.download = state.transparentOnly ? "turtle-spirit-level-ring-transparent.png" : "turtle-spirit-level-avatar.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    showToast(T().toastDownload);
  };

  $("ring-salute-btn").onclick = () => {
    const h = state.lang === "pl"
      ? `@obywatel_${state.rollCall.length + 1} 🫡`
      : `@citizen_${state.rollCall.length + 1} 🫡`;
    state.rollCall.push(h);
    $("rollcall-list").textContent = state.rollCall.join(" · ");
    showToast(T().toastSalute(h));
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
