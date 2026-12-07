/* Winter Edition Game Shell: 6-point crystal snow, twinkling tree, Web Audio celesta music & 3D doors. */
(function () {
  "use strict";

  var registry = {};
  window.registerRoom = function (room) {
    if (room && room.slot) { registry[room.slot] = room; }
  };

  var TEAM = window.TEAM || { name: "Team name", slots: [] };
  var slots = Array.isArray(TEAM.slots) ? TEAM.slots : [];
  var STORE_KEY = "ml-escape-room:" + (TEAM.name || "team");
  var LANG_KEY = "ml-escape-room:lang";
  var MUSIC_KEY = "ml-escape-room:music";
  var CODE_RE = /^[A-Z0-9]{4,12}$/;
  var REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var I18N = {
    en: {
      brand: "ML Escape Room",
      example: "Example room",
      check: "Check rooms",
      restart: "Restart",
      musicOn: "♪ Music: On",
      musicOff: "♪ Music: Off",
      startLead: "Solve all 3 questions in each winter chamber to earn its code word. Enter the code below to unlock the next frosty door.",
      noRooms: "No room is ready yet. Open the Example room to see how a finished room works.",
      roomsReady: function (r, t) { return r + " of " + t + " rooms ready. Rooms under construction are skipped."; },
      btnStart: "Enter the Vault",
      btnContinue: "Continue",
      btnResult: "See the result",
      roomHeading: function (n, t, lbl) { return "Room " + n + " of " + t + ": " + lbl; },
      codeLabel: "Door code word",
      openDoor: "Unlock door",
      endTitle: "You escaped!",
      endSolved: function (n) { return "You unlocked all " + n + " winter chambers."; },
      endSkipped: function (list) { return " Still under construction: " + list.join(", ") + "."; },
      factPrefix: "Fact: ",
      lessonPrefix: "Lesson: ",
      tags: { solved: "Solved", current: "Current", locked: "Locked", nocode: "Under construction (no code yet)", todo: "Under construction" },
      msgEmpty: "Type the code word first.",
      msgNext: "Door unlocked! Stepping into the next room.",
      msgBad: "That code does not open the door. Check the room again.",
      msgRoomSolved: "Chamber solved! Type the shown code word below to open the vault door.",
      doorOpening: "Door unlocking...",
      doorEscaped: "Final gate opening!",
      confirmRestart: function (name) { return "Clear progress for \"" + name + "\" and start over?"; }
    },
    ru: {
      brand: "ML Escape Room",
      example: "Демо-комната",
      check: "Проверка комнат",
      restart: "Сначала",
      musicOn: "♪ Музыка: Вкл",
      musicOff: "♪ Музыка: Выкл",
      startLead: "Решите по 3 вопроса в каждом зимнем зале, чтобы получить кодовое слово. Введите код ниже и откройте следующую дверь.",
      noRooms: "Пока нет готовых комнат. Откройте демо-комнату, чтобы посмотреть пример.",
      roomsReady: function (r, t) { return "Готово комнат: " + r + " из " + t + ". Неготовые комнаты пропускаются."; },
      btnStart: "Войти в квест",
      btnContinue: "Продолжить",
      btnResult: "Итог",
      roomHeading: function (n, t, lbl) { return "Комната " + n + " из " + t + ": " + lbl; },
      codeLabel: "Кодовое слово двери",
      openDoor: "Открыть дверь",
      endTitle: "Вы выбрались!",
      endSolved: function (n) { return "Открыто зимних комнат: " + n + "."; },
      endSkipped: function (list) { return " Ещё в разработке: " + list.join(", ") + "."; },
      factPrefix: "Факт: ",
      lessonPrefix: "Урок: ",
      tags: { solved: "Решено", current: "Текущая", locked: "Закрыто", nocode: "В разработке (нет кода)", todo: "В разработке" },
      msgEmpty: "Сначала введите кодовое слово.",
      msgNext: "Дверь открыта! Добро пожаловать в следующую комнату.",
      msgBad: "Этот код не открывает дверь. Проверьте ответ в комнате.",
      msgRoomSolved: "Комната пройдена! Введите показанное кодовое слово ниже, чтобы открыть дверь.",
      doorOpening: "Дверь открывается...",
      doorEscaped: "Финальные ворота открываются!",
      confirmRestart: function (name) { return "Сбросить прогресс команды \"" + name + "\" и начать заново?"; }
    },
    uz: {
      brand: "ML Escape Room",
      example: "Namuna xona",
      check: "Xonalarni tekshirish",
      restart: "Qaytadan",
      musicOn: "♪ Musiqa: Yoqilgan",
      musicOff: "♪ Musiqa: O‘chiq",
      startLead: "Har bir qishki xonadagi 3 ta savolni yechib kod so‘zini oling. Keyingi eshikni ochish uchun kodni xona ostiga kiriting.",
      noRooms: "Hozircha tayyor xona yo‘q. Namuna xonani ochib qanday ishlashini ko‘ring.",
      roomsReady: function (r, t) { return t + " ta xonadan " + r + " tasi tayyor. Tayyor bo‘lmaganlari o‘tkazib yuboriladi."; },
      btnStart: "Boshlash",
      btnContinue: "Davom etish",
      btnResult: "Natijani ko‘rish",
      roomHeading: function (n, t, lbl) { return n + " / " + t + "-xona: " + lbl; },
      codeLabel: "Eshik kod so‘zi",
      openDoor: "Eshikni ochish",
      endTitle: "Siz chiqib ketdingiz!",
      endSolved: function (n) { return "Siz barcha " + n + " ta qishki xonani ochdingiz."; },
      endSkipped: function (list) { return " Hali tayyor emas: " + list.join(", ") + "."; },
      factPrefix: "Fakt: ",
      lessonPrefix: "Dars: ",
      tags: { solved: "Yechilgan", current: "Joriy", locked: "Yopiq", nocode: "Tayyorlanmoqda (kod yo‘q)", todo: "Tayyorlanmoqda" },
      msgEmpty: "Avval kod so‘zini kiriting.",
      msgNext: "Eshik ochildi! Keyingi xonaga o‘tildi.",
      msgBad: "Bu kod eshikni ochmaydi. Xonani qayta tekshiring.",
      msgRoomSolved: "Xona yechildi! Eshikni ochish uchun ko‘rsatilgan kod so‘zini pastga kiriting.",
      doorOpening: "Eshik ochilmoqda...",
      doorEscaped: "Yakuniy darvoza ochilmoqda!",
      confirmRestart: function (name) { return "\"" + name + "\" jamoasi natijasini tozalab, boshidan boshlaysizmi?"; }
    }
  };

  var lang = "en";
  var lastMsgKey = "";
  var lastMsgCls = "";

  // ---------- 6-Pointed Crystal Snowflakes ----------
  function drawCrystalFlake(ctx, x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = "rgba(226, 245, 255, " + alpha + ")";
    ctx.lineWidth = Math.max(0.85, r * 0.14);
    ctx.lineCap = "round";
    for (var k = 0; k < 6; k++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      var b1 = -r * 0.56;
      var s1 = r * 0.28;
      ctx.moveTo(0, b1);
      ctx.lineTo(-s1, b1 - s1 * 0.85);
      ctx.moveTo(0, b1);
      ctx.lineTo(s1, b1 - s1 * 0.85);
      ctx.stroke();
    }
    ctx.restore();
  }

  function initSnow() {
    var canvas = $("snow-canvas");
    if (!canvas || REDUCED_MOTION) { return; }
    var ctx = canvas.getContext("2d");
    var flakes = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    for (var i = 0; i < 42; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 4.5 + Math.random() * 7.5,
        vy: 0.45 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.014,
        a: 0.28 + Math.random() * 0.52
      });
    }
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var j = 0; j < flakes.length; j++) {
        var f = flakes[j];
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.012) * 0.28;
        f.rot += f.vrot;
        if (f.y > canvas.height + 16) { f.y = -16; f.x = Math.random() * canvas.width; }
        if (f.x > canvas.width + 16) { f.x = -16; }
        if (f.x < -16) { f.x = canvas.width + 16; }
        drawCrystalFlake(ctx, f.x, f.y, f.r, f.rot, f.a);
      }
      window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  // ---------- Calm Classic Winter Music (Web Audio Celesta: "Let It Snow!") ----------
  var audioCtx = null;
  var musicMaster = null;
  var musicFilter = null;
  var musicPlaying = false;
  var musicTimer = null;
  var musicWanted = true;
  try {
    if (window.localStorage.getItem(MUSIC_KEY) === "off") { musicWanted = false; }
  } catch (e) { /* ignore */ }

  var NOTE_HZ = {
    G2: 98.00, Bb2: 116.54, C3: 130.81, D3: 146.83, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, Bb4: 466.16,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46
  };
  // Gentle music-box / celesta arrangement of "Let It Snow! Let It Snow! Let It Snow!" in F Major
  var MELODY = [
    // A: "Oh, the weather outside is frightful"
    ["C4", 0.5, null], ["C4", 0.5, null],
    ["C5", 0.65, "F3"], ["C5", 0.35, null], ["Bb4", 0.65, null], ["A4", 0.35, null], ["G4", 1.0, "C4"],
    ["F4", 1.0, "F3"], ["C4", 1.5, null],
    // "But the fire is so delightful"
    ["G4", 0.5, null], ["F4", 0.5, null],
    ["G4", 0.65, "C3"], ["F4", 0.35, null], ["G4", 0.65, null], ["F4", 0.35, null], ["E4", 0.8, "G3"], ["C4", 1.7, "C3"],
    // "And since we've no place to go"
    ["D4", 0.5, null], ["D5", 0.5, null],
    ["D5", 0.65, "Bb3"], ["C5", 0.35, null], ["Bb4", 0.65, null], ["A4", 0.35, null], ["G4", 1.8, "G3"],
    // "Let it snow, let it snow, let it snow!"
    ["E5", 0.55, "C3"], ["D5", 0.45, null], ["C5", 0.9, null],
    ["C5", 0.55, "G3"], ["Bb4", 0.45, null], ["A4", 0.9, "F3"],
    ["A4", 0.55, "C3"], ["G4", 0.45, null], ["F4", 2.2, "F3"],
    // B: "When we finally kiss goodnight"
    ["E4", 0.5, null], ["G4", 0.5, null],
    ["F4", 0.65, "C3"], ["F4", 0.35, null], ["E4", 0.5, null], ["D4", 0.5, null], ["C4", 1.0, "G3"], ["E4", 1.5, "C3"],
    // "How I'll hate going out in the storm"
    ["E4", 0.5, null], ["G4", 0.5, null],
    ["F4", 0.65, "G3"], ["E4", 0.35, null], ["D4", 0.5, null], ["C4", 0.5, null], ["D4", 0.8, "G3"], ["E4", 1.6, "C3"],
    // "But if you'll really hold me tight"
    ["E4", 0.5, null], ["G4", 0.5, null],
    ["F4", 0.65, "C3"], ["F4", 0.35, null], ["E4", 0.5, null], ["D4", 0.5, null], ["C4", 1.0, "G3"], ["D4", 1.5, "C3"],
    // "All the way home I'll be warm!"
    ["E4", 0.5, null], ["F4", 0.5, null],
    ["G4", 0.65, "G3"], ["A4", 0.35, null], ["G4", 0.65, null], ["F4", 0.35, null], ["E4", 0.65, "C3"], ["D4", 0.35, null], ["C4", 2.0, "C3"],
    // Final A: "And since we've no place to go / Let it snow, let it snow, let it snow!"
    ["C4", 0.5, null], ["C4", 0.5, null],
    ["C5", 0.65, "F3"], ["C5", 0.35, null], ["Bb4", 0.65, null], ["A4", 0.35, null], ["G4", 1.0, "C4"],
    ["F4", 1.0, "F3"], ["C4", 1.5, null],
    ["D4", 0.5, null], ["D5", 0.5, null],
    ["D5", 0.65, "Bb3"], ["C5", 0.35, null], ["Bb4", 0.65, null], ["A4", 0.35, null], ["G4", 1.8, "G3"],
    ["E5", 0.55, "C3"], ["D5", 0.45, null], ["C5", 0.9, null],
    ["C5", 0.55, "G3"], ["Bb4", 0.45, null], ["A4", 0.9, "F3"],
    ["A4", 0.55, "C3"], ["G4", 0.45, null], ["F4", 2.6, "F3"]
  ];
  var BEAT_SEC = 0.45;
  var noteIdx = 0;

  function ensureAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { return false; }
    if (!audioCtx) {
      audioCtx = new AC();
      musicFilter = audioCtx.createBiquadFilter();
      musicFilter.type = "lowpass";
      musicFilter.frequency.value = 1850;
      musicMaster = audioCtx.createGain();
      musicMaster.gain.value = 0.16;
      musicFilter.connect(musicMaster);
      musicMaster.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return true;
  }

  function playCelestaNote(freq, dur, vol) {
    if (!audioCtx || !musicFilter) { return; }
    var now = audioCtx.currentTime;
    var o1 = audioCtx.createOscillator();
    var o2 = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    o1.type = "sine";
    o1.frequency.setValueAtTime(freq, now);
    o2.type = "triangle";
    o2.frequency.setValueAtTime(freq * 2, now);
    var g2 = audioCtx.createGain();
    g2.gain.setValueAtTime(0.14, now);
    o2.connect(g2);
    o1.connect(g);
    g2.connect(g);
    g.connect(musicFilter);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.55);
    o1.start(now); o2.start(now);
    o1.stop(now + dur + 0.65); o2.stop(now + dur + 0.65);
  }

  function scheduleNextNote() {
    if (!musicPlaying) { return; }
    var item = MELODY[noteIdx];
    noteIdx = (noteIdx + 1) % MELODY.length;
    var dur = item[1] * BEAT_SEC;
    if (item[0] && NOTE_HZ[item[0]]) {
      playCelestaNote(NOTE_HZ[item[0]], dur, 0.34);
    }
    if (item[2] && NOTE_HZ[item[2]]) {
      playCelestaNote(NOTE_HZ[item[2]], Math.max(1.1, dur), 0.16);
    }
    musicTimer = window.setTimeout(scheduleNextNote, dur * 1000);
  }

  function startCelestaFallback() {
    if (!ensureAudio()) { return; }
    musicPlaying = true;
    updateMusicBtn();
    scheduleNextNote();
  }

  function startMusic() {
    if (musicPlaying) { return; }
    var el = $("bg-audio");
    if (el) {
      el.volume = 0.45;
      musicPlaying = true;
      updateMusicBtn();
      try {
        var p = el.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            if (!musicPlaying) { return; }
            startCelestaFallback();
          });
        }
        return;
      } catch (e) { /* fall through to celesta */ }
    }
    startCelestaFallback();
  }

  function stopMusic() {
    musicPlaying = false;
    var el = $("bg-audio");
    if (el) { try { el.pause(); } catch (e) { /* ignore */ } }
    if (musicTimer) { window.clearTimeout(musicTimer); musicTimer = null; }
    updateMusicBtn();
  }

  function updateMusicBtn() {
    var btn = $("music-btn");
    if (!btn) { return; }
    var tr = t();
    btn.setAttribute("aria-pressed", String(musicPlaying));
    btn.textContent = musicPlaying ? tr.musicOn : tr.musicOff;
  }

  function toggleMusic() {
    if (musicPlaying) {
      musicWanted = false;
      try { window.localStorage.setItem(MUSIC_KEY, "off"); } catch (e) {}
      stopMusic();
    } else {
      musicWanted = true;
      try { window.localStorage.setItem(MUSIC_KEY, "on"); } catch (e) {}
      startMusic();
    }
  }

  // ---------- Fireworks & Doors ----------
  var fwSparks = [];
  var fwRunning = false;
  function launchFireworks(bursts) {
    var canvas = $("fw-canvas");
    if (!canvas || REDUCED_MOTION) { return; }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var ctx = canvas.getContext("2d");
    var colors = ["#ffd166", "#8be0ff", "#6ef3c5", "#ffffff", "#ff9ca8"];
    var count = bursts || 3;
    for (var b = 0; b < count; b++) {
      (function (delay) {
        window.setTimeout(function () {
          var cx = canvas.width * (0.22 + Math.random() * 0.56);
          var cy = canvas.height * (0.18 + Math.random() * 0.34);
          var col = colors[Math.floor(Math.random() * colors.length)];
          for (var i = 0; i < 42; i++) {
            var ang = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.15;
            var spd = 2.2 + Math.random() * 4.4;
            fwSparks.push({
              x: cx, y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              life: 1,
              decay: 0.014 + Math.random() * 0.012,
              color: Math.random() > 0.35 ? col : "#ffffff"
            });
          }
          if (!fwRunning) {
            fwRunning = true;
            stepFw(ctx, canvas);
          }
        }, delay * 210);
      })(b);
    }
  }

  function stepFw(ctx, canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = fwSparks.length - 1; i >= 0; i--) {
      var s = fwSparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.06;
      s.vx *= 0.985;
      s.life -= s.decay;
      if (s.life <= 0) { fwSparks.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (fwSparks.length > 0) {
      window.requestAnimationFrame(function () { stepFw(ctx, canvas); });
    } else {
      fwRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function playDoorTransition(caption, cb) {
    if (REDUCED_MOTION) { cb(); return; }
    var ov = $("shell-door");
    $("shell-door-msg").textContent = caption;
    ov.hidden = false;
    ov.classList.remove("opening", "entering");
    void ov.offsetWidth;
    ov.classList.add("opening");
    window.setTimeout(function () { ov.classList.add("entering"); }, 340);
    window.setTimeout(function () {
      ov.hidden = true;
      ov.classList.remove("opening", "entering");
      cb();
    }, 950);
  }

  function detectLang() {
    try {
      var m = /[?&]lang=(en|ru|uz)\b/.exec(window.location.search);
      if (m) { return m[1]; }
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved && I18N[saved]) { return saved; }
    } catch (e) { /* ignore */ }
    return "en";
  }

  function t() { return I18N[lang] || I18N.en; }

  function $(id) { return document.getElementById(id); }
  function normalize(s) { return String(s || "").replace(/\s+/g, "").toUpperCase(); }
  function el(tag, text, cls) {
    var n = document.createElement(tag);
    if (text) { n.textContent = text; }
    if (cls) { n.className = cls; }
    return n;
  }

  function roomField(r, field) {
    if (!r) { return ""; }
    if (r.i18n && r.i18n[lang] && r.i18n[lang][field]) { return r.i18n[lang][field]; }
    return r[field] || "";
  }

  function kind(slot) {
    var r = registry[slot];
    if (!r) { return "missing"; }
    if (r.status !== "ready") { return "todo"; }
    return CODE_RE.test(normalize(r.code)) ? "ready" : "nocode";
  }
  function label(slot) {
    var r = registry[slot];
    return r ? (roomField(r, "title") || slot) : slot;
  }
  function readySlots() { return slots.filter(function (s) { return kind(s) === "ready"; }); }

  var state = { started: false, done: false, current: null, solved: [] };
  function load() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && Array.isArray(s.solved)) { state = s; }
      }
    } catch (e) { /* storage blocked */ }
  }
  function save() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function clearSaved() {
    try { window.localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
  }

  var screens = ["screen-start", "screen-game", "screen-end"];
  function currentScreen() {
    for (var i = 0; i < screens.length; i++) {
      if (!$(screens[i]).hidden) { return screens[i]; }
    }
    return "screen-start";
  }
  function show(id) {
    screens.forEach(function (s) { $(s).hidden = (s !== id); });
  }

  function tagFor(slot) {
    var k = kind(slot);
    var tags = t().tags;
    if (state.solved.indexOf(slot) !== -1) { return [tags.solved, "tag solved"]; }
    if (k === "ready") {
      var isNow = slot === state.current && state.started && !state.done;
      return [isNow ? tags.current : tags.locked, isNow ? "tag now" : "tag"];
    }
    if (k === "nocode") { return [tags.nocode, "tag skip"]; }
    return [tags.todo, "tag skip"];
  }

  function applyStaticStrings() {
    var tr = t();
    document.documentElement.lang = lang;
    $("brand-title").textContent = tr.brand;
    $("nav-example").textContent = tr.example;
    $("nav-check").textContent = tr.check;
    $("restart").textContent = tr.restart;
    $("start-lead").textContent = tr.startLead;
    $("code-label").textContent = tr.codeLabel;
    $("open-door").textContent = tr.openDoor;
    $("end-title").textContent = tr.endTitle;
    updateMusicBtn();
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  function renderStart() {
    var tr = t();
    $("team-name").textContent = TEAM.name || "Team name";
    var list = $("room-list");
    list.textContent = "";
    slots.forEach(function (slot, i) {
      var li = el("li");
      li.appendChild(el("strong", (i + 1) + ". " + label(slot)));
      var tg = tagFor(slot);
      li.appendChild(el("span", tg[0], tg[1]));
      list.appendChild(li);
    });
    var ready = readySlots().length;
    var btn = $("start");
    var note = $("start-note");
    if (ready === 0) {
      note.textContent = tr.noRooms;
      btn.textContent = tr.btnStart;
      btn.disabled = true;
    } else {
      btn.disabled = false;
      btn.textContent = state.started && !state.done ? tr.btnContinue : (state.done ? tr.btnResult : tr.btnStart);
      note.textContent = tr.roomsReady(ready, slots.length);
    }
    show("screen-start");
  }

  function renderProgress() {
    var box = $("progress");
    box.textContent = "";
    slots.forEach(function (slot) {
      var tg = tagFor(slot);
      box.appendChild(el("span", label(slot) + ": " + tg[0], tg[1]));
    });
  }

  function renderRoomHeader() {
    var slot = state.current;
    if (!slot) { return; }
    var n = slots.indexOf(slot) + 1;
    $("room-heading").textContent = t().roomHeading(n, slots.length, label(slot));
    $("room-frame").title = label(slot);
    renderProgress();
  }

  function syncFrameLang() {
    var frame = $("room-frame");
    if (!frame || !frame.contentWindow) { return; }
    try {
      frame.contentWindow.postMessage({ type: "set-lang", lang: lang }, "*");
    } catch (e) { /* ignore */ }
  }

  function openRoom(slot) {
    state.current = slot;
    save();
    $("room-frame").src = "rooms/" + slot + "/index.html?lang=" + encodeURIComponent(lang);
    var lock = $("lock");
    lock.classList.remove("glow", "shake");
    $("code-input").value = "";
    setMsg("", "");
    renderRoomHeader();
    show("screen-game");
  }

  function setMsg(key, cls) {
    lastMsgKey = key;
    lastMsgCls = cls || "";
    var m = $("lock-msg");
    m.textContent = key ? (t()[key] || key) : "";
    m.className = "lock-msg" + (lastMsgCls ? " " + lastMsgCls : "");
  }

  function nextUnsolved() {
    var r = readySlots();
    for (var i = 0; i < r.length; i++) {
      if (state.solved.indexOf(r[i]) === -1) { return r[i]; }
    }
    return null;
  }

  function renderEnd() {
    var tr = t();
    var ul = $("summary");
    ul.textContent = "";
    var skipped = [];
    slots.forEach(function (slot) {
      var r = registry[slot];
      if (state.solved.indexOf(slot) !== -1 && r) {
        var li = el("li");
        var title = roomField(r, "title");
        var topic = roomField(r, "topic");
        var fact = roomField(r, "fact");
        li.appendChild(el("h3", title + (topic ? " - " + topic : "")));
        if (fact) { li.appendChild(el("p", tr.factPrefix + fact)); }
        if (r.lesson) { li.appendChild(el("p", tr.lessonPrefix + r.lesson)); }
        ul.appendChild(li);
      } else if (kind(slot) !== "ready") {
        skipped.push(label(slot));
      }
    });
    var lead = tr.endSolved(state.solved.length);
    if (skipped.length) { lead += tr.endSkipped(skipped); }
    $("end-lead").textContent = lead;
    show("screen-end");
    $("main").focus();
  }

  function setLang(next) {
    if (!I18N[next]) { return; }
    lang = next;
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    applyStaticStrings();
    var scr = currentScreen();
    if (scr === "screen-start") { renderStart(); }
    else if (scr === "screen-game") {
      renderRoomHeader();
      if (lastMsgKey) { setMsg(lastMsgKey, lastMsgCls); }
      syncFrameLang();
    } else if (scr === "screen-end") { renderEnd(); }
  }

  function onStart() {
    if (musicWanted && !musicPlaying) { startMusic(); }
    if (state.done) { renderEnd(); return; }
    state.started = true;
    var slot = state.current && kind(state.current) === "ready" && state.solved.indexOf(state.current) === -1
      ? state.current : nextUnsolved();
    if (!slot) { state.done = true; save(); renderEnd(); return; }
    playDoorTransition(t().doorOpening, function () {
      openRoom(slot);
      $("room-heading").setAttribute("tabindex", "-1");
      $("room-heading").focus();
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    var slot = state.current;
    var r = registry[slot];
    if (!r) { return; }
    var typed = normalize($("code-input").value);
    if (!typed) { setMsg("msgEmpty", "bad"); return; }
    if (typed === normalize(r.code)) {
      if (state.solved.indexOf(slot) === -1) { state.solved.push(slot); }
      var nxt = nextUnsolved();
      launchFireworks(nxt ? 3 : 6);
      if (nxt) {
        save();
        playDoorTransition(t().doorOpening, function () {
          openRoom(nxt);
          setMsg("msgNext", "good");
          $("room-heading").setAttribute("tabindex", "-1");
          $("room-heading").focus();
        });
      } else {
        state.done = true;
        save();
        playDoorTransition(t().doorEscaped, function () {
          renderEnd();
        });
      }
    } else {
      setMsg("msgBad", "bad");
      var lock = $("lock");
      lock.classList.remove("shake");
      void lock.offsetWidth;
      lock.classList.add("shake");
      $("code-input").select();
    }
  }

  function onMessage(e) {
    var frame = $("room-frame");
    if (!e.data) { return; }
    if (e.data.type === "room-solved" && e.source === frame.contentWindow) {
      $("lock").classList.add("glow");
      setMsg("msgRoomSolved", "good");
      launchFireworks(4);
      $("code-input").focus();
    } else if (e.data.type === "set-lang" && e.data.lang && I18N[e.data.lang] && e.data.lang !== lang) {
      setLang(e.data.lang);
    }
  }

  function onRestart() {
    if (!window.confirm(t().confirmRestart(TEAM.name || "team"))) { return; }
    clearSaved();
    state = { started: false, done: false, current: null, solved: [] };
    $("room-frame").removeAttribute("src");
    renderStart();
    $("main").focus();
  }

  function init() {
    initSnow();
    lang = detectLang();
    load();
    state.solved = state.solved.filter(function (s) { return kind(s) === "ready"; });
    applyStaticStrings();
    $("music-btn").addEventListener("click", toggleMusic);
    var bgAudio = $("bg-audio");
    if (bgAudio) {
      bgAudio.addEventListener("error", function () {
        if (musicPlaying && !musicTimer) { startCelestaFallback(); }
      });
    }
    function autoUnlockAudio(ev) {
      if (ev.target && ev.target.closest && ev.target.closest("#music-btn")) { return; }
      if (musicWanted && !musicPlaying) { startMusic(); }
    }
    document.addEventListener("pointerdown", autoUnlockAudio, { once: true });
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
    });
    $("room-frame").addEventListener("load", syncFrameLang);
    $("start").addEventListener("click", onStart);
    $("lock").addEventListener("submit", onSubmit);
    $("restart").addEventListener("click", onRestart);
    window.addEventListener("message", onMessage);
    if (state.started && !state.done && state.current && kind(state.current) === "ready") {
      openRoom(state.current);
    } else {
      renderStart();
    }
  }

  function loadRooms() {
    var pending = slots.length;
    if (pending === 0) { init(); return; }
    slots.forEach(function (slot) {
      var s = document.createElement("script");
      s.src = "rooms/" + slot + "/room.js";
      function finish() { pending -= 1; if (pending === 0) { init(); } }
      s.onload = finish;
      s.onerror = finish;
      document.head.appendChild(s);
    });
  }

  loadRooms();
})();
