/* Game shell with ENG / RU / UZB i18n support. */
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
  var CODE_RE = /^[A-Z0-9]{4,12}$/;

  var I18N = {
    en: {
      brand: "ML Escape Room",
      example: "Example room",
      check: "Check rooms",
      restart: "Restart",
      startLead: "Solve each room to get its code word. Type the code under the room to open the next door.",
      noRooms: "No room is ready yet. Open the Example room to see how a finished room works.",
      roomsReady: function (r, t) { return r + " of " + t + " rooms ready. Rooms under construction are skipped."; },
      btnStart: "Start",
      btnContinue: "Continue",
      btnResult: "See the result",
      roomHeading: function (n, t, lbl) { return "Room " + n + " of " + t + ": " + lbl; },
      codeLabel: "Code word",
      openDoor: "Open door",
      endTitle: "You escaped",
      endSolved: function (n) { return "You solved " + n + " room" + (n === 1 ? "" : "s") + "."; },
      endSkipped: function (list) { return " Still under construction: " + list.join(", ") + "."; },
      factPrefix: "Fact: ",
      lessonPrefix: "Lesson: ",
      tags: { solved: "Solved", current: "Current", locked: "Locked", nocode: "Under construction (no code yet)", todo: "Under construction" },
      msgEmpty: "Type the code word first.",
      msgNext: "Door open. Next room.",
      msgBad: "That code does not open the door. Check the room again.",
      msgRoomSolved: "The room says it is solved. Type the code word it shows to open the door.",
      confirmRestart: function (name) { return "Clear progress for \"" + name + "\" and start over?"; }
    },
    ru: {
      brand: "ML Escape Room",
      example: "Демо-комната",
      check: "Проверка комнат",
      restart: "Сначала",
      startLead: "Решите задачу в каждой комнате, чтобы получить кодовое слово. Введите код под комнатой и откройте следующую дверь.",
      noRooms: "Пока нет готовых комнат. Откройте демо-комнату, чтобы посмотреть пример.",
      roomsReady: function (r, t) { return "Готово комнат: " + r + " из " + t + ". Неготовые комнаты пропускаются."; },
      btnStart: "Начать",
      btnContinue: "Продолжить",
      btnResult: "Итог",
      roomHeading: function (n, t, lbl) { return "Комната " + n + " из " + t + ": " + lbl; },
      codeLabel: "Кодовое слово",
      openDoor: "Открыть дверь",
      endTitle: "Вы выбрались!",
      endSolved: function (n) { return "Решено комнат: " + n + "."; },
      endSkipped: function (list) { return " Ещё в разработке: " + list.join(", ") + "."; },
      factPrefix: "Факт: ",
      lessonPrefix: "Урок: ",
      tags: { solved: "Решено", current: "Текущая", locked: "Закрыто", nocode: "В разработке (нет кода)", todo: "В разработке" },
      msgEmpty: "Сначала введите кодовое слово.",
      msgNext: "Дверь открыта. Следующая комната.",
      msgBad: "Этот код не открывает дверь. Проверьте ответ в комнате.",
      msgRoomSolved: "Комната решена! Введите показанное кодовое слово, чтобы открыть дверь.",
      confirmRestart: function (name) { return "Сбросить прогресс команды \"" + name + "\" и начать заново?"; }
    },
    uz: {
      brand: "ML Escape Room",
      example: "Namuna xona",
      check: "Xonalarni tekshirish",
      restart: "Qaytadan",
      startLead: "Har bir xonadagi topishmoqni yechib kod so‘zini oling. Keyingi eshikni ochish uchun kodni xona ostiga kiriting.",
      noRooms: "Hozircha tayyor xona yo‘q. Namuna xonani ochib qanday ishlashini ko‘ring.",
      roomsReady: function (r, t) { return t + " ta xonadan " + r + " tasi tayyor. Tayyor bo‘lmaganlari o‘tkazib yuboriladi."; },
      btnStart: "Boshlash",
      btnContinue: "Davom etish",
      btnResult: "Natijani ko‘rish",
      roomHeading: function (n, t, lbl) { return n + " / " + t + "-xona: " + lbl; },
      codeLabel: "Kod so‘zi",
      openDoor: "Eshikni ochish",
      endTitle: "Siz chiqib ketdingiz!",
      endSolved: function (n) { return "Siz " + n + " ta xonani yechdingiz."; },
      endSkipped: function (list) { return " Hali tayyor emas: " + list.join(", ") + "."; },
      factPrefix: "Fakt: ",
      lessonPrefix: "Dars: ",
      tags: { solved: "Yechilgan", current: "Joriy", locked: "Yopiq", nocode: "Tayyorlanmoqda (kod yo‘q)", todo: "Tayyorlanmoqda" },
      msgEmpty: "Avval kod so‘zini kiriting.",
      msgNext: "Eshik ochildi. Keyingi xona.",
      msgBad: "Bu kod eshikni ochmaydi. Xonani qayta tekshiring.",
      msgRoomSolved: "Xona yechildi! Eshikni ochish uchun ko‘rsatilgan kod so‘zini kiriting.",
      confirmRestart: function (name) { return "\"" + name + "\" jamoasi natijasini tozalab, boshidan boshlaysizmi?"; }
    }
  };

  var lang = "en";
  var lastMsgKey = "";
  var lastMsgCls = "";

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

  // ---------- helpers ----------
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

  // ---------- saved progress ----------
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

  // ---------- screens ----------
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

  // ---------- events ----------
  function onStart() {
    if (state.done) { renderEnd(); return; }
    state.started = true;
    var slot = state.current && kind(state.current) === "ready" && state.solved.indexOf(state.current) === -1
      ? state.current : nextUnsolved();
    if (!slot) { state.done = true; save(); renderEnd(); return; }
    openRoom(slot);
    $("room-heading").setAttribute("tabindex", "-1");
    $("room-heading").focus();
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
      if (nxt) {
        save();
        openRoom(nxt);
        setMsg("msgNext", "good");
        $("room-heading").setAttribute("tabindex", "-1");
        $("room-heading").focus();
      } else {
        state.done = true;
        save();
        renderEnd();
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

  // ---------- boot ----------
  function init() {
    lang = detectLang();
    load();
    state.solved = state.solved.filter(function (s) { return kind(s) === "ready"; });
    applyStaticStrings();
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
