// The phone in the homepage hero plays the app's first-import tour (lib/tour.ts and
// components/tour-coach.tsx in the app): pick a story site, open a story, tap "listen",
// and Watt starts reading. As in the app, the screen dims around the one thing to tap, and
// the lines Watt says are the tour's own titles (lib/i18n.ts).
//
// Without JavaScript, or with reduced motion, the phone simply shows the first screen.

export const journeyCopy = {
  en: { pick: "Pick a story site", open: "Open a story", start: "Start listening" },
  vi: { pick: "Chọn một trang truyện", open: "Mở một truyện", start: "Nghe thôi!" },
  hi: { pick: "कोई कहानी साइट चुनें", open: "कोई कहानी खोलें", start: "सुनना शुरू करें" },
  id: { pick: "Pilih situs cerita", open: "Buka sebuah cerita", start: "Mulai mendengarkan" },
  ar: { pick: "اختر موقع قصص", open: "افتح قصة", start: "ابدأ الاستماع" }
};

// The site the tour opens, by host. Not Wattpad: Kelvin wants another source as the example.
export const journeySource = { en: "royalroad.com", vi: "truyenfull.live", hi: "stck.me", id: "royalroad.com", ar: "royalroad.com" };

/** Goes inside the control to tap: the lit cutout and the fingertip. */
export const journeyTarget = `<i class="jn-spot"></i><i class="jn-tap"></i>`;

/**
 * The hero phone. `explore` and `player` are the insides of those two screens; `site` is the
 * story site ({ logo, host }), `stories` its list ({ title, cover }), the first one gets opened.
 */
export function journeyPhone({ escapeHtml, statusBar, explore, player, site, stories, importLabel, chapterWord, playIcon }) {
  const url = `<div class="br-url"><span>‹</span><div>${site.logo}<em>${escapeHtml(site.host)}</em></div><span>⋯</span></div>`;
  const [story] = stories;
  return `<div class="phone front"><div class="ph-screen jn">
          ${statusBar}
          <div class="jn-s jn-1">${explore}</div>
          <div class="jn-s jn-2">${url}
            <div class="jn-list">${stories.map((s, i) => `<div class="jn-row"><div class="cover cv-sm" style="${s.cover}"></div><div><b>${escapeHtml(s.title)}</b><u></u><u></u></div>${i === 0 ? journeyTarget : ""}</div>`).join("")}</div>
          </div>
          <div class="jn-s jn-3">${url}
            <div class="jn-story"><div class="cover" style="${story.cover}"></div><b>${escapeHtml(story.title)}</b><u></u><u></u><u></u></div>
            <div class="jn-chs">${[1, 2, 3].map((n) => `<div>${escapeHtml(chapterWord)} ${n}</div>`).join("")}</div>
            <div class="ap-add jn-go">${playIcon}${escapeHtml(importLabel)}${journeyTarget}</div>
          </div>
          <div class="jn-s jn-4">${player}</div>
        </div></div>`;
}

export const journeyCss = `
  /* Hero phone: the app's first-import tour, one screen at a time */
  .jn-s { position:absolute; inset:0; padding:50px 14px 14px; background:#0c0c10; opacity:0; visibility:hidden; transform:translateX(100%); transition:transform .5s cubic-bezier(.3,.8,.3,1), opacity .25s ease .15s, visibility 0s .5s; }
  [dir="rtl"] .jn-s { transform:translateX(-100%); }
  .jn .jn-s.past { transform:translateX(-26%); }
  [dir="rtl"] .jn .jn-s.past { transform:translateX(26%); }
  .jn .jn-4, [dir="rtl"] .jn .jn-4 { transform:translateY(100%); }
  .jn .jn-s.on, .jn:not([data-step]) .jn-1 { opacity:1; visibility:visible; transform:none; transition:transform .5s cubic-bezier(.3,.8,.3,1), opacity .12s ease, visibility 0s; z-index:1; }
  .jn .ph-status { z-index:4; }

  .jn-list { display:grid; gap:10px; }
  .jn-row { position:relative; display:flex; gap:12px; align-items:center; padding:9px; border-radius:14px; background:#15151a; }
  .jn-row .cv-sm { width:52px; height:70px; }
  .jn-row > div:nth-child(2) { flex:1; min-width:0; }
  .jn-row b, .jn-story b { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; font-size:12px; line-height:1.35; }
  .jn u { display:block; height:6px; width:70%; margin-top:8px; border-radius:4px; background:#26262e; }
  .jn u + u { width:45%; }
  .jn-story { display:grid; justify-items:center; }
  .jn-story .cover { width:112px; height:150px; margin-bottom:14px; border-radius:12px; box-shadow:0 14px 30px rgba(0,0,0,.45); }
  .jn-story b { font-size:14px; text-align:center; }
  .jn-chs { display:grid; gap:7px; margin-top:16px; }
  .jn-chs div { padding:9px 12px; border-radius:11px; background:#17171d; color:#c9c5cf; }
  .jn .jn-go { position:absolute; left:18px; right:18px; bottom:24px; height:46px; margin:0; gap:8px; border-radius:23px; font-size:14px; }
  .jn-go svg { width:18px; height:18px; }
  .jn .ex-tile { position:relative; }

  /* The cutout: everything around the target goes dark, the ring breathes */
  .jn-spot { position:absolute; inset:-7px; z-index:2; border-radius:20px; border:2px solid var(--o); box-shadow:0 0 0 700px rgba(5,6,10,.62); opacity:0; transition:opacity .35s ease; pointer-events:none; }
  .jn-spot::after { content:""; position:absolute; inset:-2px; border-radius:inherit; border:2px solid var(--o); animation:jn-ring 1.9s ease-out infinite; }
  .jn-go .jn-spot { border-radius:31px; border-color:#ffb48a; }
  .jn-tap { position:absolute; z-index:3; left:50%; top:50%; width:34px; height:34px; margin:-12px 0 0 -10px; border-radius:50%; background:rgba(255,255,255,.55); border:2px solid #fff; box-shadow:0 6px 16px rgba(0,0,0,.4); opacity:0; transform:translate(46px, 90px); transition:transform .7s cubic-bezier(.3,.7,.3,1), opacity .3s ease; pointer-events:none; }
  .jn .ex-tile .jn-tap { left:78%; top:66%; }
  .jn-row .jn-tap { left:78%; top:62%; }
  .jn-go .jn-tap { left:91%; transform:translate(40px, -90px); }
  .jn[data-phase="spot"] .on .jn-spot, .jn[data-phase="tap"] .on .jn-spot { opacity:1; }
  .jn[data-phase="spot"] .on .jn-tap { opacity:1; transform:none; transition-delay:.35s; }
  .jn[data-phase="tap"] .on .jn-tap { opacity:1; transform:scale(.72); background:rgba(255,255,255,.85); transition:transform .14s ease, background .14s ease; }
  .jn[data-phase="tap"] .on :is(.ex-tile, .jn-row, .jn-go):has(.jn-tap) { scale:.96; }
  .jn :is(.ex-tile, .jn-row, .jn-go) { transition:scale .14s ease; }
  .jn-4 .pl-wave i { animation:jn-bar 1.1s ease-in-out infinite alternate; }
  .jn-4 .pl-wave i:nth-child(3n+1) { animation-delay:-.4s; } .jn-4 .pl-wave i:nth-child(3n+2) { animation-delay:-.8s; }
  @keyframes jn-ring { 0% { opacity:.6; transform:none; } 74%, 100% { opacity:0; transform:scale(1.12); } }
  @keyframes jn-bar { from { transform:scaleY(.55); } to { transform:scaleY(1); } }
  .jn:not([data-step="4"]) .jn-4 * { animation-play-state:paused; }

  /* Watt guides from outside, then hops into the phone to read */
  .stage .phone.front { transition:transform .7s cubic-bezier(.3,.8,.3,1); }
  .stage .hero-watt { transition:transform .6s cubic-bezier(.5,0,.3,1), opacity .3s ease .25s; }
  .stage.reading .phone.front { transform:translateX(var(--mid, 0px)); }
  .stage.reading .hero-watt { opacity:0; transform:translate(var(--hop-x, 0px), var(--hop-y, 0px)) scale(.4); }
  .hero-watt .say.new { animation:jn-say .32s ease-out; }
  @keyframes jn-say { from { opacity:.2; transform:translateY(6px) scale(.96); } }
  @media (max-width:640px) {
    /* Watt stands on the phone's lower edge here: keep the button above him */
    .jn .jn-go { bottom:112px; }
    .jn-story .cover { width:96px; height:128px; }
    .jn-chs div:nth-child(3) { display:none; }
  }
`;

export const journeyScript = `
    (function () {
      var stage = document.querySelector(".stage");
      var phone = stage && stage.querySelector(".jn");
      if (!phone || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      var frame = phone.parentNode, guide = stage.querySelector(".hero-watt"), say = guide.querySelector(".say");
      var hello = say.textContent, clock = phone.querySelector(".jn-4 .pl-time span");
      var screens = phone.querySelectorAll(".jn-s");
      // [screen, phase, how long, what Watt says]
      var beats = [
        [1, "look", 2600, hello], [1, "spot", 1900, stage.dataset.pick], [1, "tap", 380],
        [2, "look", 900, stage.dataset.open], [2, "spot", 1700], [2, "tap", 380],
        [3, "look", 900, stage.dataset.start], [3, "spot", 1700], [3, "tap", 380],
        [4, "play", 7000]
      ];
      var at = 0, visible = true, waiting = false, seconds = 0;
      function place() {
        var rtl = document.documentElement.dir === "rtl" ? -1 : 1;
        var wide = innerWidth > 640;
        var gap = wide ? Math.max(0, (stage.clientWidth - frame.offsetWidth) / 2) : 0;
        stage.style.setProperty("--mid", -rtl * gap + "px");
        stage.style.setProperty("--hop-x", (wide ? rtl * 150 : 60) + "px");
        stage.style.setProperty("--hop-y", (wide ? -150 : -330) + "px");
      }
      function run() {
        if (!visible || document.hidden) { waiting = true; return; }
        waiting = false;
        var beat = beats[at];
        phone.setAttribute("data-step", beat[0]);
        phone.setAttribute("data-phase", beat[1]);
        screens.forEach(function (screen, i) {
          screen.classList.toggle("on", i + 1 === beat[0]);
          screen.classList.toggle("past", i + 1 < beat[0]);
        });
        if (beat[1] === "play") { place(); seconds = 0; clock.textContent = "0:00"; }
        stage.classList.toggle("reading", beat[1] === "play");
        if (beat[3] && say.textContent !== beat[3]) {
          say.textContent = beat[3];
          say.classList.remove("new"); void say.offsetWidth; say.classList.add("new");
        }
        at = (at + 1) % beats.length;
        setTimeout(run, beat[2]);
      }
      function wake() { if (waiting && visible && !document.hidden) run(); }
      setInterval(function () {
        if (stage.classList.contains("reading")) { seconds += 1; clock.textContent = "0:0" + Math.min(seconds, 9); }
      }, 1000);
      document.addEventListener("visibilitychange", wake);
      if ("IntersectionObserver" in window) new IntersectionObserver(function (entries) {
        visible = entries[entries.length - 1].isIntersecting; wake();
      }).observe(stage);
      run();
    })();`;
