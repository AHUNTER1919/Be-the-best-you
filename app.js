{
  // ---------- helpers ----------
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const dayNum = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const fmt = (d, opts) => d.toLocaleDateString("en-CA", opts);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayKey = keyOf(today);
  const N = dayNum(today);
  const pick = (list, salt = 0) => list[((N + salt) % list.length + list.length) % list.length];

  // ---------- storage ----------
  const STORE = "bestyou.v1";
  const defaults = { name: "", cycleLen: 28, periodLen: 5, solinUrl: "", periods: [], workouts: {}, topicOffset: { date: "", n: 0 }, practice: {} };
  let state;
  try { state = { ...defaults, ...JSON.parse(localStorage.getItem(STORE) || "{}") }; } catch { state = { ...defaults }; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch {} };

  // ---------- header ----------
  function renderHeader() {
    $("today-date").textContent = fmt(today, { weekday: "long", month: "long", day: "numeric" });
    const h = now.getHours();
    const part = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    $("greeting").textContent = state.name ? `${part}, ${state.name}` : part;
  }

  // ---------- motivation + verse ----------
  function renderDaily() {
    $("quote").textContent = pick(MOTIVATION);
    const v = pick(VERSES, 7);
    $("verse-text").textContent = v.text;
    $("verse-ref").textContent = `${v.ref} (NIV)`;
    $("verse-note").textContent = v.note;
    $("verse-notice").textContent = VERSE_NOTICE;
  }

  // ---------- speaking ----------
  function renderSpeaking() {
    if (state.topicOffset.date !== todayKey) state.topicOffset = { date: todayKey, n: 0 };
    $("topic").textContent = pick(TOPICS, 13 + state.topicOffset.n * 17);
    const fw = pick(FRAMEWORKS, 3);
    $("fw-name").textContent = fw.name;
    $("fw-use").textContent = `· ${fw.use}`;
    $("fw-steps").innerHTML = fw.steps.map((s) => `<li>${esc(s)}</li>`).join("");
    $("speak-tip").textContent = pick(SPEAKING_TIPS, 5);
  }
  $("new-topic").addEventListener("click", () => { state.topicOffset.n += 1; save(); renderSpeaking(); });

  let rec = null, chunks = [], tick = null, startedAt = 0, stream = null;
  const LIMIT = 60;
  function setRing(sec) {
    const left = Math.max(0, Math.ceil(LIMIT - sec));
    $("timer").textContent = `${Math.floor(left / 60)}:${pad(left % 60)}`;
    $("ring").style.setProperty("--p", Math.min(1, sec / LIMIT));
  }
  function stopRecording() {
    if (rec && rec.state !== "inactive") rec.stop();
    clearInterval(tick); tick = null;
  }
  async function startRecording() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      $("rec-status").textContent = "Recording isn't supported in this browser. You can still use the timer and speak out loud.";
      return startTimerOnly();
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      $("rec-status").textContent = "Microphone access was blocked. Allow it in Settings › Safari › Microphone, or just use the timer.";
      return startTimerOnly();
    }
    const type = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((t) => MediaRecorder.isTypeSupported?.(t));
    rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    chunks = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: rec.mimeType || type || "audio/mp4" });
      const a = $("playback");
      if (a.src) URL.revokeObjectURL(a.src);
      a.src = URL.createObjectURL(blob);
      a.hidden = false;
      $("rec-btn").textContent = "Record again";
      $("rec-btn").classList.remove("recording");
      $("rec-status").textContent = "Play it back and listen like an audience member. What would you keep, cut or slow down?";
      $("review").hidden = false;
      state.practice[todayKey] = true; save();
    };
    rec.start();
    runTimer();
    $("rec-btn").textContent = "Stop";
    $("rec-btn").classList.add("recording");
    $("rec-status").textContent = "Recording… follow the framework steps above.";
    $("playback").hidden = true;
  }
  function runTimer() {
    startedAt = Date.now();
    setRing(0);
    tick = setInterval(() => {
      const sec = (Date.now() - startedAt) / 1000;
      setRing(sec);
      if (sec >= LIMIT) {
        if (rec) stopRecording();
        else { clearInterval(tick); tick = null; timerOnlyDone(); }
      }
    }, 200);
  }
  function startTimerOnly() {
    rec = null; runTimer();
    $("rec-btn").textContent = "Stop";
    $("rec-btn").classList.add("recording");
  }
  function timerOnlyDone() {
    $("rec-btn").textContent = "Start again";
    $("rec-btn").classList.remove("recording");
    $("review").hidden = false;
    state.practice[todayKey] = true; save();
  }
  $("rec-btn").addEventListener("click", () => {
    if (tick) { if (rec) stopRecording(); else { clearInterval(tick); tick = null; timerOnlyDone(); } return; }
    startRecording();
  });

  // ---------- cycle ----------
  function cycleInfo() {
    const periods = [...state.periods].sort().reverse();
    if (!periods.length) return null;
    const gaps = [];
    for (let i = 0; i < Math.min(periods.length - 1, 6); i++) {
      const g = dayNum(parseKey(periods[i])) - dayNum(parseKey(periods[i + 1]));
      if (g >= 20 && g <= 45) gaps.push(g);
    }
    const len = gaps.length >= 2 ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : Number(state.cycleLen) || 28;
    const pLen = Number(state.periodLen) || 5;
    const last = parseKey(periods[0]);
    const day = N - dayNum(last) + 1;
    if (day < 1) return null;
    const ov = len - 14;
    let phase;
    if (day <= pLen) phase = "menstrual";
    else if (day < ov - 1) phase = "follicular";
    else if (day <= ov + 1) phase = "ovulation";
    else phase = "luteal";
    const next = addDays(last, len);
    return { day, len, pLen, ov, phase, last, next, late: day > len + 3, averaged: gaps.length >= 2 };
  }
  const PHASE_COLORS = { menstrual: "#e58fa9", follicular: "#f6d1dc", ovulation: "#c9dfcf", luteal: "#ecdccf" };
  function renderCycle() {
    const c = cycleInfo();
    $("cycle-len-note").textContent = c ? c.len : state.cycleLen;
    const dial = $("cycle-dial");
    if (!c) {
      $("cycle-day").textContent = "–";
      $("cycle-phase").textContent = "Log your last period start to begin.";
      $("cycle-next").textContent = "";
      dial.innerHTML = `<circle cx="60" cy="60" r="48" fill="none" stroke="var(--pink-soft)" stroke-width="14"/>`;
    } else {
      $("cycle-day").textContent = `Day ${c.day}`;
      $("cycle-phase").textContent = TCM_PHASE[c.phase].label;
      const win = (d, n) => fmt(addDays(d, n), { month: "short", day: "numeric" });
      $("cycle-next").textContent = c.late
        ? `Your period is a few days later than expected. Tap below when it starts.`
        : `Next period expected around ${win(c.next, 0)} (between ${win(c.next, -3)} and ${win(c.next, 3)}).`;
      // dial
      const r = 48, C = 2 * Math.PI * r;
      const seg = (from, to, color) => {
        const a = (from - 1) / c.len, b = (to) / c.len;
        return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="14" stroke-dasharray="${(b - a) * C} ${C}" stroke-dashoffset="${-a * C}" transform="rotate(-90 60 60)"/>`;
      };
      const d = Math.min(c.day, c.len);
      const ang = ((d - 0.5) / c.len) * 2 * Math.PI - Math.PI / 2;
      dial.innerHTML =
        seg(1, c.pLen, PHASE_COLORS.menstrual) +
        seg(c.pLen + 1, c.ov - 2, PHASE_COLORS.follicular) +
        seg(c.ov - 1, c.ov + 1, PHASE_COLORS.ovulation) +
        seg(c.ov + 2, c.len, PHASE_COLORS.luteal) +
        `<circle cx="${60 + r * Math.cos(ang)}" cy="${60 + r * Math.sin(ang)}" r="9" fill="var(--card)" stroke="var(--pink-deep)" stroke-width="3"/>`;
    }
    const hist = [...state.periods].sort().reverse();
    $("period-history").innerHTML = hist.length
      ? hist.map((k) => `<li><span>${esc(fmt(parseKey(k), { year: "numeric", month: "short", day: "numeric" }))}</span><button class="link-btn" data-del="${esc(k)}">Remove</button></li>`).join("")
      : `<li class="muted">No periods logged yet.</li>`;
  }
  function addPeriod(k) {
    // A new start date replaces any other start logged within 10 days of it (likely the same period).
    const n = dayNum(parseKey(k));
    state.periods = state.periods.filter((p) => Math.abs(dayNum(parseKey(p)) - n) > 10);
    state.periods.push(k);
    save(); renderCycle(); renderTCM();
  }
  $("period-today").addEventListener("click", () => addPeriod(todayKey));
  // The date is only saved when Save is tapped: iPhone's date wheel fires "change" on every scroll.
  $("period-other").addEventListener("click", () => {
    const i = $("period-date");
    i.max = todayKey;
    if (!i.value) i.value = todayKey;
    $("date-panel").hidden = !$("date-panel").hidden;
  });
  $("save-date").addEventListener("click", () => {
    const v = $("period-date").value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v > todayKey) return;
    addPeriod(v);
    $("date-panel").hidden = true;
  });
  $("cancel-date").addEventListener("click", () => { $("date-panel").hidden = true; });
  $("period-history").addEventListener("click", (e) => {
    const k = e.target.dataset?.del; if (!k) return;
    state.periods = state.periods.filter((p) => p !== k); save(); renderCycle(); renderTCM();
  });

  // ---------- TCM ----------
  function season() {
    const m = today.getMonth();
    return m === 11 || m <= 1 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn";
  }
  function renderTCM() {
    const c = cycleInfo();
    const ph = TCM_PHASE[c ? c.phase : "unknown"];
    const se = TCM_SEASON[season()];
    $("tcm-phase").textContent = c ? `${ph.label} · day ${c.day}` : ph.label;
    $("tcm-season").textContent = `${se.label} · ${se.element}`;
    $("tcm-tip").textContent = pick(ph.tips, 2);
    $("tcm-season-tip").textContent = `Season note: ${pick(se.tips, 1)}`;
  }

  // ---------- news ----------
  function ago(iso) {
    const t = Date.parse(iso); if (!t) return "";
    const h = Math.round((Date.now() - t) / 36e5);
    return h < 1 ? "just now" : h < 24 ? `${h}h ago` : `${Math.round(h / 24)}d ago`;
  }
  function renderNews(data, fromCache) {
    const items = (data?.items || []).slice(0, 5);
    if (!items.length) { $("news-list").innerHTML = `<li class="muted">No stories yet. Check back after the morning update.</li>`; return; }
    $("news-list").innerHTML = items.map((it) => {
      const href = /^https:\/\//.test(it.link || "") ? it.link : "#";
      return `<li><span class="src">${esc(it.region || "")}${it.published ? " · " + esc(ago(it.published)) : ""}</span>
        <a href="${esc(href)}" target="_blank" rel="noopener">${esc(it.title)}</a>
        ${it.summary ? `<p>${esc(it.summary)}</p>` : ""}</li>`;
    }).join("");
    const up = Date.parse(data.updated);
    $("news-updated").textContent = (up ? `From Yahoo Finance · updated ${new Date(up).toLocaleString("en-CA", { weekday: "short", hour: "numeric", minute: "2-digit" })}` : "From Yahoo Finance") + (fromCache ? " · offline copy" : "");
  }
  async function loadNews() {
    try {
      const r = await fetch(`news.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      const data = await r.json();
      renderNews(data, false);
      try { localStorage.setItem("bestyou.news", JSON.stringify(data)); } catch {}
    } catch {
      let cached = null;
      try { cached = JSON.parse(localStorage.getItem("bestyou.news") || "null"); } catch {}
      if (cached) renderNews(cached, true);
      else $("news-list").innerHTML = `<li class="muted">Couldn't load news. Check your connection and tap Refresh.</li>`;
    }
  }
  $("refresh-news").addEventListener("click", loadNews);

  // ---------- workouts ----------
  function renderWorkouts() {
    const w = state.workouts;
    let streak = 0, d = new Date(today);
    if (!w[keyOf(d)]) d = addDays(d, -1);
    while (w[keyOf(d)]) { streak++; d = addDays(d, -1); }
    const monday = addDays(today, -((today.getDay() + 6) % 7));
    let week = 0, dots = "";
    for (let i = 0; i < 7; i++) {
      const day = addDays(monday, i), k = keyOf(day), done = !!w[k];
      if (done) week++;
      dots += `<div>${esc(fmt(day, { weekday: "narrow" }))}<div class="dot${done ? " done" : ""}${k === todayKey ? " today" : ""}">${done ? "✓" : ""}</div></div>`;
    }
    const ym = todayKey.slice(0, 7);
    const month = Object.keys(w).filter((k) => k.startsWith(ym)).length;
    $("streak").textContent = streak; $("week-count").textContent = week; $("month-count").textContent = month;
    $("week-dots").innerHTML = dots;
    const doneToday = w[todayKey];
    $("workout-done").textContent = doneToday ? "Done today ✓ (tap to undo)" : "Mark today's workout done";
    $("workout-note").value = doneToday?.note || "";
    $("workout-msg").textContent = doneToday ? (streak > 1 ? `${streak} days in a row. Lovely consistency.` : "Great work today.") : (Object.keys(w).length ? "" : "Your Solin program starts in January. Tap done after each workout.");
    if (state.solinUrl && /^https:\/\//.test(state.solinUrl)) $("solin-link").href = state.solinUrl;
  }
  $("workout-done").addEventListener("click", () => {
    if (state.workouts[todayKey]) delete state.workouts[todayKey];
    else state.workouts[todayKey] = { note: $("workout-note").value.trim() };
    save(); renderWorkouts();
  });
  $("workout-note").addEventListener("change", () => {
    if (state.workouts[todayKey]) { state.workouts[todayKey].note = $("workout-note").value.trim(); save(); }
  });

  // ---------- settings ----------
  const dlg = $("settings");
  $("open-settings").addEventListener("click", () => {
    $("set-name").value = state.name; $("set-cycle").value = state.cycleLen; $("set-period").value = state.periodLen; $("set-solin").value = state.solinUrl;
    $("backup").value = "";
    dlg.showModal();
  });
  $("save-settings").addEventListener("click", () => {
    state.name = $("set-name").value.trim();
    state.cycleLen = Math.min(45, Math.max(20, Number($("set-cycle").value) || 28));
    state.periodLen = Math.min(10, Math.max(2, Number($("set-period").value) || 5));
    state.solinUrl = $("set-solin").value.trim();
    save(); renderAll();
  });
  $("copy-backup").addEventListener("click", async () => {
    const text = JSON.stringify(state);
    $("backup").value = text;
    try { await navigator.clipboard.writeText(text); $("copy-backup").textContent = "Copied ✓"; } catch { $("backup").select(); }
  });
  $("restore-backup").addEventListener("click", () => {
    try { const data = JSON.parse($("backup").value); if (typeof data !== "object" || !data) throw 0; state = { ...defaults, ...data }; save(); renderAll(); $("restore-backup").textContent = "Restored ✓"; }
    catch { $("restore-backup").textContent = "That backup didn't work"; }
  });

  function renderAll() { renderHeader(); renderDaily(); renderSpeaking(); renderCycle(); renderTCM(); renderWorkouts(); }
  renderAll();
  loadNews();

  // Refresh when the app is reopened on a new day
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && keyOf(new Date()) !== todayKey) location.reload();
  });

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
}
