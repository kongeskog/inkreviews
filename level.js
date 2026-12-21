/* Standalone Turtle Spirit Level (Color Buzz Edition + 240 Hz Rigid-Body Shell Physics) */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const i18n = {
    en: {
      pageTitle: "Turtle Spirit Level — InkReviews Store | ReviewOS R 2.0.0",
      parodyPill: "Unofficial parody · not affiliated with Mudita or Google",
      navStore: "← Store",
      navLevel: "🐢 Spirit Level",
      navRing: "◎ Avatar Ring",
      navTreaty: "📜 Treaty",
      langBtn: "PL · Polski",
      dark: "Dark Mode",
      light: "Light Mode",
      forceRefresh: "Force Refresh",
      badge: "GRADE D · RGB HAZARD",
      heading: "Turtle Spirit Level (Color Buzz Edition)",
      sub: "Requested by @smuch (#14) & Turtle Audit (#22) · Hit 0.0° to buzz in forbidden RGB color",
      snapZero: "0.0° (RGB Buzz)",
      snapTilt: "-12.5°",
      gyroOn: "Gyro: ON",
      gyroOff: "Use Gyro",
      rgbOn: "Illegal RGB: ON",
      rgbOff: "Illegal RGB: OFF",
      turtleModeOn: "🐢 Hide Turtle Shell Physics",
      turtleModeOff: "🐢 Test on Turtle Shell",
      alertOff: (a) => `MONOCHROME E-INK COMPLIANT · OFF LEVEL BY ${a}°`,
      alertZeroRgb: "⚠️ 0.0° ACHIEVED — BUZZING IN ILLEGAL RGB COLOR — CALM REVIEW CERTIFICATION REVOKED ⚠️",
      alertZeroMono: "0.0° LEVEL · APPROVED MONOCHROME MODE (ZERO FUN, 100% CALM)",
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
      notesH: "Why Balancing a Spirit Level on a Turtle Shell Is Physically Infuriating",
      notesList: `
        <li><strong>Unstable Dorsal Keel (240 Hz rigid-body contact):</strong> The shell’s central spine radius of curvature (<code>1.68 cm</code>) is smaller than the torpedo level’s center-of-mass height (<code>2.00 cm</code>), making <code>0.0°</code> an inverted-pendulum ridge.</li>
        <li><strong>Wet vs. Dry Keratin Coulomb Friction:</strong> Wet pond keratin (<code>μ_s = 0.11</code>) breaks static friction past <code>~6.3°</code> and slides straight off into 2D free fall; dry scutes (<code>μ_s = 0.20</code>) refuse to stay at <code>0.0°</code> and flop crookedly onto <code>±5.5°</code>.</li>
        <li><strong>Living Reptile Perturbations:</strong> In <em>Curious</em> mode, the turtle breathes, blinks, tracks the bubble, and occasionally peeks or shifts a foot right as you approach <code>0.0°</code>.</li>
      `,
      linkP14: "Post #14 (@smuch — Color Buzz)",
      linkP22: "Post #22 (Turtle Audit 🐢)",
      linkP29: "Post #29 (Vaporwave 🌴)",
      linkRingCta: "◎ Open Avatar Ring Studio (/ring)",
      linkStoreCta: "← Back to InkReviews Store",
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · 240 Hz Turtle Shell Rigid-Body Physics · MIT-licensed",
      footStore: "Store",
      footRing: "Avatar Ring",
      footDisclaimer: "<strong>Disclaimer:</strong> A parody. InkReviews Store and ReviewOS R 2.0.0 do not exist. Not affiliated with Mudita Sp. z o.o., Google, any government, any crowdfunding platform, or anyone in the forum thread. Nothing on this page sends or stores your data anywhere—everything runs 100% locally in your browser.",
      toastRefresh: "E-Ink Force Refresh complete. Ghosting cleared.",
      toastZero: "0.0°! Buzzing in forbidden full-spectrum RGB color!"
    },
    pl: {
      pageTitle: "Żółwia Poziomica — InkReviews Store | ReviewOS R 2.0.0",
      parodyPill: "Nieoficjalna parodia · bez powiązań z Mudita ani Google",
      navStore: "← Sklep",
      navLevel: "🐢 Poziomica",
      navRing: "◎ Ramka Awatara",
      navTreaty: "📜 Traktat",
      langBtn: "EN · English",
      dark: "Tryb ciemny",
      light: "Tryb jasny",
      forceRefresh: "Wymuś odświeżenie",
      badge: "OCENA D · RYZYKO RGB",
      heading: "Żółwia Poziomica (Edycja Kolor i Wibracja)",
      sub: "Na życzenie @smuch (#14) i Audytu Żółwia (#22) · Traf 0,0°, aby zawibrować w nielegalnym kolorze RGB",
      snapZero: "0,0° (Wibracja RGB)",
      snapTilt: "-12,5°",
      gyroOn: "Żyroskop: WŁ.",
      gyroOff: "Użyj żyroskopu",
      rgbOn: "Nielegalne RGB: WŁ.",
      rgbOff: "Nielegalne RGB: WYŁ.",
      turtleModeOn: "🐢 Ukryj fizykę skorupy",
      turtleModeOff: "🐢 Testuj na skorupie żółwia",
      alertOff: (a) => `ZGODNE Z E-INK (MONOCHROM) · ODCHYLENIE ${a}°`,
      alertZeroRgb: "⚠️ OSIĄGNIĘTO 0,0° — WIBRACJA W NIELEGALNYM KOLORZE RGB — CERTYFIKAT CALM REVIEW COFNIĘTY ⚠️",
      alertZeroMono: "POZIOM 0,0° · ZATWIERDZONY TRYB MONOCHROMATYCZNY (ZERO ZABAWY, 100% SPOKOJU)",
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
      notesH: "Dlaczego poziomowanie na skorupie żółwia jest fizycznie irytujące",
      notesList: `
        <li><strong>Niestabilny grzbiet skorupy (240 Hz):</strong> Promień krzywizny na samym szczycie (<code>1,68 cm</code>) jest mniejszy od wysokości środka ciężkości poziomicy (<code>2,00 cm</code>), więc <code>0,0°</code> to odwrócone wahadło.</li>
        <li><strong>Tarcie mokrej i suchej keratyny:</strong> Mokra skorupa (<code>μ_s = 0,11</code>) zrywa przyczepność powyżej <code>~6,3°</code> i zsuwa się w swobodny spadek 2D; sucha (<code>μ_s = 0,20</code>) uparcie opada krzywo na <code>±5,5°</code>.</li>
        <li><strong>Żywy żółw:</strong> W trybie <em>Ciekawskim</em> żółw oddycha, mruga, śledzi wzrokiem bąbelek i czasem zerka akurat wtedy, gdy zbliżasz się do <code>0,0°</code>.</li>
      `,
      linkP14: "Post #14 (@smuch — Wibracja RGB)",
      linkP22: "Post #22 (Audyt Żółwia 🐢)",
      linkP29: "Post #29 (Vaporwave 🌴)",
      linkRingCta: "◎ Otwórz Studio Awatara (/ring)",
      linkStoreCta: "← Wróć do InkReviews Store",
      footLeft: "InkReviews Store · ReviewOS R 2.0.0 · Fizyka skorupy żółwia 240 Hz · Licencja MIT",
      footStore: "Sklep",
      footRing: "Ramka Awatara",
      footDisclaimer: "<strong>Zastrzeżenie:</strong> To jest parodia. InkReviews Store i ReviewOS R 2.0.0 nie istnieją. Strona nie jest powiązana z Mudita Sp. z o.o., Google, żadnym rządem, platformą crowdfundingową ani osobami z wątku na forum. Żadne dane nie są nigdzie wysyłane ani zapisywane — wszystko działa w 100% lokalnie w Twojej przeglądarce.",
      toastRefresh: "Pełne odświeżenie E-Ink zakończone. Duchy ekranu usunięte.",
      toastZero: "0,0°! Wibruje w nielegalnym pełnym kolorze RGB!"
    }
  };

  const state = {
    lang: "en",
    dark: false,
    ghosting: 0,
    levelAngle: 0,
    levelAllowRgb: true,
    levelGyro: false,
    levelWasZero: false
  };

  const T = () => i18n[state.lang];
  const toastEl = $("toast");
  let toastTimer = null;
  let sharedAudioCtx = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3600);
  }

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

  function playTinyBuzz() {
    try {
      if (navigator.vibrate) navigator.vibrate([90, 40, 90]);
      playTone(118, 0.13, "sawtooth", 0.045, 0);
    } catch (_) {}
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
    rgbBtn.textContent = state.levelAllowRgb ? t.rgbOn : t.rgbOff;
    gyroBtn.textContent = state.levelGyro ? t.gyroOn : t.gyroOff;

    if (isZero && state.levelAllowRgb) {
      widget.classList.add("illegal-rgb");
      alertEl.textContent = t.alertZeroRgb;
      if (triggerEffects && !state.levelWasZero) {
        playTinyBuzz();
        showToast(t.toastZero);
      }
    } else if (isZero) {
      widget.classList.remove("illegal-rgb");
      alertEl.textContent = t.alertZeroMono;
    } else {
      widget.classList.remove("illegal-rgb");
      const absFmt = state.lang === "pl"
        ? Math.abs(state.levelAngle).toFixed(1).replace(".", ",")
        : Math.abs(state.levelAngle).toFixed(1);
      alertEl.textContent = t.alertOff(absFmt);
    }
    state.levelWasZero = isZero;
  }

  function handleDeviceOrientation(e) {
    if (!state.levelGyro) return;
    if (typeof e.gamma === "number") {
      if (turtleSim.sim.active) turtleSim.placeAtAngle(e.gamma, 0);
      renderInlineLevel(e.gamma, true);
    }
  }

  function toggleGyro() {
    if (state.levelGyro) {
      state.levelGyro = false;
      window.removeEventListener("deviceorientation", handleDeviceOrientation);
      renderInlineLevel(state.levelAngle, false);
      showToast(state.lang === "pl" ? "Żyroskop wyłączony." : "Gyroscope off.");
      return;
    }
    const activate = () => {
      state.levelGyro = true;
      window.addEventListener("deviceorientation", handleDeviceOrientation);
      renderInlineLevel(state.levelAngle, false);
      showToast(state.lang === "pl" ? "Żyroskop aktywny! Przechyl telefon." : "Gyro active! Tilt your phone.");
    };
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission()
        .then((res) => { if (res === "granted") activate(); else showToast("Gyro permission denied."); })
        .catch(() => showToast("Gyro not available on this device—use drag or nudges!"));
    } else {
      activate();
    }
  }

  // ---- 240 HZ RIGID-BODY TURTLE SHELL PHYSICS ENGINE ----
  const turtleSim = (() => {
    const G = 9.81;
    const M = 0.35;
    const L = 0.255;
    const H = 0.040;
    const CM_H = H / 2;
    const I_CM = (M * (L * L + H * H)) / 12;
    const PX_PER_M = 1200;
    const ORIGIN_X = 340;
    const GROUND_Y = 286;
    const SHELL_BASE_Y = 266;
    const ALPHA_MAX = 1.04;
    const R_KEEL = 0.0168;
    const R_DOME = 0.185;
    const ALPHA_K = 0.24;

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
      const domeHeight = -pos[LUT_N].y;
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
      active: true,
      rafId: null,
      lastTs: 0,
      time: 0,
      wetShell: true,
      curiousTurtle: true,
      polishTurtle: false,
      vaporwave: new URLSearchParams(window.location.search).get("vapor") === "1",
      mode: "contact",
      theta: 0.018,
      omega: 0,
      u: 0.003,
      vSlip: 0,
      slipping: false,
      px: 0,
      py: 0.12,
      vx: 0,
      vy: 0,
      prevCmX: 0,
      prevCmY: 0.12,
      prevSArc: 0,
      bubble: 0,
      bubbleVel: 0,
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
      const wx = piv.x + pt.x * c + pt.y * s;
      const wy = piv.y - pt.x * s + pt.y * c;
      return { wx, wy, pt };
    }

    function barCmWorld(alpha) {
      const { wx, wy, pt } = contactWorldPoint(alpha);
      const c = Math.cos(sim.theta), s = Math.sin(sim.theta);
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
      if (!silent) sayQuip("good luck balancing on my spine.", "powodzenia na moim kręgosłupie.", 2.4);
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
      sim.omega += dir * 0.26;
      sim.u += dir * 0.0032;
      sim.vSlip += dir * 0.022;
      sim.nudgeTorque = dir * 0.032;
      sim.nudgeUntil = sim.time + 0.085;
      playTone(dir > 0 ? 480 : 390, 0.03, "sine", 0.02, 0);
    }

    function stepPhysics(dt) {
      sim.time += dt;
      if (sim.time >= sim.nextBlinkAt) {
        sim.blinkUntil = sim.time + 0.16;
        sim.nextBlinkAt = sim.time + 2.4 + Math.random() * 3.5;
      }

      const breathPhi = 0.0048 * Math.sin(sim.time * 1.55 + 0.35);
      if (sim.curiousTurtle) {
        if (sim.mode === "contact" && !sim.dragging && sim.holdTime > 1.35 && sim.time > sim.nextShiftAt - 1.2) {
          sim.nextShiftAt = sim.time;
        }
        if (sim.time >= sim.nextShiftAt) {
          const sign = sim.theta >= 0 ? 1 : -1;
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

      const desiredPhi = breathPhi + sim.phiTarget;
      const phiAcc = 7.5 * (desiredPhi - sim.phi) - 5.4 * sim.phiDot;
      sim.phiDot += phiAcc * dt;
      sim.phi += sim.phiDot * dt;
      sim.headPeek += (sim.headPeekTarget - sim.headPeek) * Math.min(1, dt * 4.2);

      const muS = sim.wetShell ? 0.11 : 0.20;
      const muK = sim.wetShell ? 0.088 : 0.165;
      let barTangAcc = 0;

      if (sim.mode === "contact") {
        let alpha = sim.theta - sim.phi;
        const { cmx, cmy } = barCmWorld(alpha);
        const N = Math.max(0.05, M * G * Math.cos(sim.theta) - M * sim.omega * sim.omega * CM_H);
        let extTau = -0.0014 * Math.sin(alpha * 18);
        let extSlideF = 0;
        if (sim.time < sim.nudgeUntil) extTau += sim.nudgeTorque;

        if (sim.dragging) {
          const mx = (sim.dragCurX - ORIGIN_X) / PX_PER_M;
          const my = (GROUND_Y - sim.dragCurY) / PX_PER_M;
          const cT = Math.cos(sim.theta), sT = Math.sin(sim.theta);
          const gx = sim.grabLocalX;
          const gwx = cmx + gx * cT;
          const gwy = cmy - gx * sT;
          const tremor = 0.0018 * Math.sin(sim.time * 25.3) + 0.0012 * Math.cos(sim.time * 18.7);
          const Fx = Math.max(-12, Math.min(12, 95 * (mx - gwx)));
          const Fy = Math.max(-12, Math.min(12, 95 * (my - gwy + tremor)));
          const handTau = (-gx * sT) * Fx - (gx * cT) * Fy;
          extTau += handTau - 0.14 * sim.omega;
          extSlideF += (Fx * cT - Fy * sT) * 0.75 - 3.6 * sim.vSlip;
        }

        const Ic = I_CM + M * (sim.u * sim.u + CM_H * CM_H);
        const tauGrav = M * G * (sim.u * Math.cos(sim.theta) + CM_H * Math.sin(sim.theta));
        const omegaDotStick = (tauGrav + extTau - 0.009 * sim.omega) / Ic;
        const fStaticReq = M * (CM_H * omegaDotStick - G * Math.sin(sim.theta)) - extSlideF;
        const fMax = muS * N;

        if (!sim.dragging && (Math.abs(sim.vSlip) > 0.0025 || Math.abs(fStaticReq) > fMax)) {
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
          sim.slipping = false;
          sim.vSlip = 0;
          sim.omega += omegaDotStick * dt;
          barTangAcc = CM_H * omegaDotStick;
        }

        sim.theta += sim.omega * dt;
        const newAlpha = sim.theta - sim.phi;
        const newPt = sampleShell(newAlpha);
        sim.u += sim.vSlip * dt - (newPt.s - sim.prevSArc);
        sim.prevSArc = newPt.s;

        const nextCm = barCmWorld(newAlpha);
        const instVx = (nextCm.cmx - sim.prevCmX) / dt;
        const instVy = (nextCm.cmy - sim.prevCmY) / dt;
        sim.prevCmX = nextCm.cmx;
        sim.prevCmY = nextCm.cmy;
        sim.px = nextCm.cmx;
        sim.py = nextCm.cmy;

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
              if (sim.curiousTurtle) sim.nextShiftAt = sim.time + 0.45;
            }
          } else {
            sim.holdTime = 0;
          }
        }
      } else {
        sim.vy -= G * dt;
        sim.px += sim.vx * dt;
        sim.py += sim.vy * dt;
        sim.theta += sim.omega * dt;
        sim.omega *= (1 - 0.35 * dt);

        const halfW = (ORIGIN_X - 18) / PX_PER_M;
        if (sim.px < -halfW) { sim.px = -halfW; sim.vx = Math.abs(sim.vx) * 0.45; }
        if (sim.px > halfW) { sim.px = halfW; sim.vx = -Math.abs(sim.vx) * 0.45; }

        const shDistX = sim.px;
        const shDistY = sim.py - 0.022;
        const shellRx = 0.142 + L * 0.24, shellRy = 0.095 + H * 0.4;
        const ell = (shDistX * shDistX) / (shellRx * shellRx) + (shDistY * shDistY) / (shellRy * shellRy);
        if (ell < 1.0 && sim.py > 0.018) {
          const dirX = sim.px >= 0 ? 1 : -1;
          sim.vx += dirX * 4.5 * dt;
          sim.px += dirX * 0.0022;
        }

        const c = Math.cos(sim.theta), s = Math.sin(sim.theta);
        const corners = [[-L / 2, -H / 2], [L / 2, -H / 2], [L / 2, H / 2], [-L / 2, H / 2]];
        for (let i = 0; i < 4; i++) {
          const lx = corners[i][0], ly = corners[i][1];
          const rx = lx * c + ly * s;
          const ry = -lx * s + ly * c;
          const cy = sim.py + ry;
          if (cy < 0) {
            sim.py -= cy;
            const vcx = sim.vx + sim.omega * ry;
            const vcy = sim.vy - sim.omega * rx;
            if (vcy < 0) {
              const e = Math.abs(vcy) > 0.32 ? 0.36 : 0;
              const invEffMass = (1 / M) + (rx * rx) / I_CM;
              const jn = -(1 + e) * vcy / invEffMass;
              sim.vy += jn / M;
              sim.omega -= (rx * jn) / I_CM;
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
      const rgbActive = isZero && state.levelAllowRgb;

      if (sim.vaporwave) {
        // 1984 Synthwave / Outrun sunset sky (Post #29 tribute)
        const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
        sky.addColorStop(0, "#0e0628");
        sky.addColorStop(0.55, "#2b0c59");
        sky.addColorStop(1, "#7b126b");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, GROUND_Y);
        // Retro striped sunset sun behind turtle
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
        // Horizontal synthwave sun scanline slices
        ctx.fillStyle = "#2b0c59";
        for (let sy = 152; sy < 245; sy += 13) {
          ctx.fillRect(240, sy, 200, (sy - 144) * 0.08 + 2.5);
        }
        ctx.restore();
        // Neon cyan wireframe mountains
        ctx.save();
        ctx.strokeStyle = "#05f7ff";
        ctx.lineWidth = 1.6;
        const mtn = [[0, 238], [72, 178], [142, 224], [210, 192], [268, 238], [412, 238], [478, 186], [552, 228], [620, 174], [680, 238]];
        ctx.beginPath();
        mtn.forEach(([mx, my], idx) => (idx === 0 ? ctx.moveTo(mx, my) : ctx.lineTo(mx, my)));
        ctx.stroke();
        // Twin synthwave palm silhouettes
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
        // Glowing perspective horizon grid floor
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

        ctx.fillStyle = tint;
        ctx.fillRect(0, GROUND_Y, W, Hc - GROUND_Y);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, GROUND_Y);
        ctx.lineTo(W, GROUND_Y);
        ctx.stroke();
      }

      if (sim.polishTurtle) {
        ctx.save();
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
        const wave = Math.sin(sim.time * 4.2) * 3.5;
        const fw = 42, fh = 26;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(fx, fy - 75);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 - wave, fx + fw, fy - 75 + wave * 0.7);
        ctx.lineTo(fx + fw, fy - 75 + fh / 2 + wave * 0.7);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh / 2 - wave, fx, fy - 75 + fh / 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#dc143c";
        ctx.beginPath();
        ctx.moveTo(fx, fy - 75 + fh / 2);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh / 2 - wave, fx + fw, fy - 75 + fh / 2 + wave * 0.7);
        ctx.lineTo(fx + fw, fy - 75 + fh + wave * 0.7);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh - wave, fx, fy - 75 + fh);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(fx, fy - 75);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 - wave, fx + fw, fy - 75 + wave * 0.7);
        ctx.lineTo(fx + fw, fy - 75 + fh + wave * 0.7);
        ctx.quadraticCurveTo(fx + fw * 0.5, fy - 75 + fh - wave, fx, fy - 75 + fh);
        ctx.closePath();
        ctx.stroke();

        const px = 634, py = GROUND_Y;
        ctx.fillStyle = dark ? "#2f2e29" : "#ffffff";
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(px, py - 2, 22, 5, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f2d8a7";
        ctx.beginPath();
        ctx.arc(px, py - 5, 13, Math.PI, 0, false);
        ctx.quadraticCurveTo(px, py - 1, px - 13, py - 5);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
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

      const piv = shellPivotWorld();
      const pivPx = worldToCanvas(piv.x, piv.y);
      ctx.save();
      ctx.translate(pivPx.x, pivPx.y);
      ctx.rotate(sim.phi);

      ctx.fillStyle = dark ? "#4a5337" : "#4b5a34";
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      const footShift = Math.sin(sim.phi * 8) * 3;
      ctx.beginPath();
      ctx.ellipse(-102 + footShift, 10, 22, 11, -0.15, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(98 - footShift, 10, 24, 11, 0.15, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-136, -6);
      ctx.lineTo(-158, 4);
      ctx.lineTo(-132, 6);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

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
        const barPx = worldToCanvas(sim.px, sim.py);
        const lookAng = Math.atan2(barPx.y - (pivPx.y + eyeY), barPx.x - (pivPx.x + eyeX));
        ctx.fillStyle = "#111111";
        ctx.beginPath();
        ctx.arc(eyeX + Math.cos(lookAng) * 2, eyeY + Math.sin(lookAng) * 2, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (sim.polishTurtle) {
        const scarfWave = Math.sin(sim.time * 4.5) * 3;
        ctx.save();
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

      ctx.beginPath();
      for (let i = 0; i < lut.length; i++) {
        const px = lut[i].x * PX_PER_M;
        const py = -lut[i].y * PX_PER_M;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = sim.wetShell ? (dark ? "#3b4827" : "#6c7b43") : (dark ? "#4c4637" : "#8d8263");
      ctx.fill();
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = ink;
      ctx.stroke();

      ctx.strokeStyle = dark ? "rgba(236,234,226,0.35)" : "rgba(17,17,17,0.45)";
      ctx.lineWidth = 1.6;
      [-0.62, -0.25, 0.25, 0.62].forEach((sa) => {
        const sp = sampleShell(sa);
        ctx.beginPath();
        ctx.moveTo(sp.x * PX_PER_M, -sp.y * PX_PER_M + 3);
        ctx.lineTo(sp.x * PX_PER_M * 0.72, -sp.y * PX_PER_M * 0.42);
        ctx.lineTo(sp.x * PX_PER_M * 0.92, -4);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(-78, -SHELL_DOME_H * PX_PER_M * 0.5);
      ctx.quadraticCurveTo(0, -SHELL_DOME_H * PX_PER_M * 0.72, 78, -SHELL_DOME_H * PX_PER_M * 0.5);
      ctx.stroke();

      if (sim.wetShell) {
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        [-0.36, -0.1, 0.14, 0.42].forEach((da) => {
          const dp = sampleShell(da);
          ctx.beginPath();
          ctx.ellipse(dp.x * PX_PER_M, -dp.y * PX_PER_M + 8, 9, 2.8, da, 0, Math.PI * 2);
          ctx.fill();
        });
      }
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

      const cmPx = worldToCanvas(sim.px, sim.py);
      const barW = L * PX_PER_M;
      const barH = H * PX_PER_M;
      ctx.save();
      ctx.translate(cmPx.x, cmPx.y);
      ctx.rotate(sim.theta);

      ctx.fillStyle = dark ? "#cfcdc4" : "#d8d6ce";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2.5;
      ctx.fillRect(-barW / 2, -barH / 2, barW, barH);
      ctx.strokeRect(-barW / 2, -barH / 2, barW, barH);

      ctx.fillStyle = "#222222";
      ctx.fillRect(-barW / 2, -barH / 2, 16, barH);
      ctx.fillRect(barW / 2 - 16, -barH / 2, 16, barH);

      ctx.fillStyle = rgbActive ? "#ff2a6d" : "#e5b80b";
      ctx.fillRect(-58, -barH / 2 + 4, 116, barH - 8);
      ctx.strokeRect(-58, -barH / 2 + 4, 116, barH - 8);

      ctx.fillStyle = rgbActive ? "#00ff66" : "#d9f469";
      ctx.fillRect(-46, -barH / 2 + 9, 92, barH - 18);
      ctx.strokeRect(-46, -barH / 2 + 9, 92, barH - 18);

      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-11, -barH / 2 + 9); ctx.lineTo(-11, barH / 2 - 9);
      ctx.moveTo(11, -barH / 2 + 9); ctx.lineTo(11, barH / 2 - 9);
      ctx.stroke();

      const bx = sim.bubble * 32;
      ctx.fillStyle = rgbActive ? "#ff2a6d" : "#f7fff0";
      ctx.beginPath();
      ctx.ellipse(bx, 0, 10, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (sim.dragging) {
        const gxPx = sim.grabLocalX * PX_PER_M;
        ctx.fillStyle = "#111111";
        ctx.font = "700 13px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText("✋", gxPx, -barH / 2 - 8);
      }
      ctx.restore();

      ctx.save();
      ctx.font = "700 13px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = ink;
      ctx.fillText(`${deg >= 0 ? "+" : ""}${deg.toFixed(1)}°`, 14, 24);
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

      const fmtNum = (val, dec, width) => `${val >= 0 ? "+" : ""}${val.toFixed(dec)}`.padStart(width, " ");
      $("ts-telemetry").textContent =
        `θ:${fmtNum(deg, 1, 6)}° · ω:${fmtNum(omDeg, 0, 5)}°/s · v_slip:${fmtNum(slipCm, 1, 7)} cm/s · Shell φ:${fmtNum(phiDeg, 1, 5)}°`;
      $("ts-hold-stat").textContent = t.tsHold(sim.holdTime.toFixed(2), sim.bestHold.toFixed(2), sim.drops);
      $("ts-surface-btn").textContent = sim.wetShell ? t.tsWet : t.tsDry;
      $("ts-mood-btn").textContent = sim.curiousTurtle ? t.tsCurious : t.tsNapping;
      $("ts-polish-btn").textContent = sim.polishTurtle ? t.tsPolishOn : t.tsPolishOff;
      $("ts-vapor-btn").textContent = sim.vaporwave ? t.tsVaporOn : t.tsVaporOff;
      $("inline-turtle-mode-btn").textContent = sim.active ? t.turtleModeOn : t.turtleModeOff;
    }

    function loop(ts) {
      if (!sim.active) return;
      if (!sim.lastTs) sim.lastTs = ts;
      const frameDt = Math.min(0.05, (ts - sim.lastTs) / 1000);
      sim.lastTs = ts;
      const subDt = 1 / 240;
      let acc = frameDt;
      while (acc >= subDt) {
        stepPhysics(subDt);
        acc -= subDt;
      }
      if (acc > 0.0001) stepPhysics(acc);
      drawScene();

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
        if (sim.mode === "fallen") { resetBar(false); return; }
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
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { e.preventDefault(); nudge(-1); }
        else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { e.preventDefault(); nudge(1); }
        else if (e.key === "r" || e.key === "R") resetBar(false);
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
        if (sim.polishTurtle) sayQuip("dzień dobry! jestem Staszek! 🇵🇱", "dzień dobry! jestem Staszek! 🇵🇱", 3.0);
        else sayQuip("international turtle mode.", "tryb międzynarodowy żółwia.", 2.4);
        showToast(sim.polishTurtle
          ? (state.lang === "pl" ? "🇵🇱 Polski Żółw Staszek aktywny! Szalik, flaga i pieróg gotowe." : "🇵🇱 Polish Turtle Staszek active! Scarf, waving flag, and pieróg deployed.")
          : (state.lang === "pl" ? "Polski tryb żółwia wyłączony." : "Polish turtle accessories tucked away."));
      },
      toggleVapor: () => {
        sim.vaporwave = !sim.vaporwave;
        updateTelemetryUi();
        if (sim.vaporwave) sayQuip("100% CALM · 100% LEVEL 🌴", "100% CALM · 100% LEVEL 🌴", 3.0);
        showToast(sim.vaporwave
          ? (state.lang === "pl" ? "🌴 Tryb Vaporwave 1984 (Post #29) włączony! Zero litości dla E-Ink." : "🌴 Vaporwave 1984 mode (Post #29) active! Zero mercy for E-Ink.")
          : (state.lang === "pl" ? "Tryb Vaporwave wyłączony." : "Vaporwave sunset off."));
      },
      updateUi: updateTelemetryUi,
      bindEvents
    };
  })();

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
    $("level-page-pill").textContent = t.badge;
    $("inline-level-heading").textContent = t.heading;
    $("inline-level-badge").textContent = t.badge;
    $("inline-level-sub").textContent = t.sub;
    $("inline-snap-zero").textContent = t.snapZero;
    $("inline-snap-tilt").textContent = t.snapTilt;
    $("ts-hint").textContent = t.tsHint;
    $("ts-nudge-left").textContent = t.tsNudgeL;
    $("ts-nudge-right").textContent = t.tsNudgeR;
    $("ts-reset-btn").textContent = t.tsReset;
    $("notes-heading").textContent = t.notesH;
    $("notes-list").innerHTML = t.notesList;
    $("link-p14").textContent = t.linkP14;
    $("link-p22").textContent = t.linkP22;
    $("link-p29").textContent = t.linkP29;
    $("link-ring-cta").textContent = t.linkRingCta;
    $("link-store-cta").textContent = t.linkStoreCta;
    $("foot-left").textContent = t.footLeft;
    $("foot-store").textContent = t.footStore;
    $("foot-ring").textContent = t.footRing;
    $("foot-disclaimer").innerHTML = t.footDisclaimer;
    $("ghost-status").textContent = state.lang === "pl" ? `DUCHY E-INK: ${state.ghosting}%` : `GHOSTING: ${state.ghosting}%`;
    renderInlineLevel(state.levelAngle, false);
    turtleSim.updateUi();
  }

  $("inline-level-slider").oninput = (e) => {
    if (turtleSim.sim.active) turtleSim.placeAtAngle(parseFloat(e.target.value), 0);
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
    if (turtleSim.sim.active) turtleSim.placeAtAngle(-12.5, 0);
    else renderInlineLevel(-12.5, false);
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
  $("lang-btn").onclick = () => { state.lang = state.lang === "en" ? "pl" : "en"; applyLanguage(); };
  $("theme-btn").onclick = () => {
    state.dark = !state.dark;
    document.body.classList.toggle("dark", state.dark);
    $("theme-btn").textContent = state.dark ? T().light : T().dark;
  };
  $("force-refresh-btn").onclick = forceRefresh;

  turtleSim.bindEvents();
  applyLanguage();
  turtleSim.setActive(true);
})();
