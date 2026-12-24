/* =====================================================================
   Site de Noël romantique — tout se règle dans config.js
   ===================================================================== */
(() => {
  "use strict";

  const S = Object.assign(
    { herName: "toi", fromName: "Celui qui t'aime", music: {}, photos: [], videos: [], telegram: {} },
    window.SITE || {}
  );

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Prénoms
     ------------------------------------------------------------------ */
  $$("[data-her-name]").forEach((el) => (el.textContent = S.herName));
  $$("[data-from-name]").forEach((el) => (el.textContent = S.fromName));
  const certNames = S.certificateNames || `${S.fromName} & ${S.herName}`;
  $$("[data-cert-names]").forEach((el) => (el.textContent = certNames));
  document.title = `🎄 Un cadeau pour ${S.herName} ❤️`;
  $("#year").textContent = new Date().getFullYear();
  const today = new Date();
  const nextYear = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();
  $$("[data-next-year]").forEach((el) => (el.textContent = nextYear));

  /* ------------------------------------------------------------------
     Neige (canvas)
     ------------------------------------------------------------------ */
  (function snow() {
    const canvas = $("#snow");
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    let flakes = [];

    const make = (anywhere) => {
      const heart = Math.random() < 0.06;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -12,
        r: heart ? rand(6, 10) : rand(1, 3.2),
        vy: rand(0.35, 1.3),
        vx: rand(-0.3, 0.3),
        phase: Math.random() * Math.PI * 2,
        a: rand(0.45, 0.95),
        heart,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(170, (w * h) / 8000));
      while (flakes.length < count) flakes.push(make(true));
      flakes.length = count;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += 0.012;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.35;
        if (f.y > h + 12) Object.assign(f, make(false));
        if (f.x > w + 12) f.x = -12;
        if (f.x < -12) f.x = w + 12;

        ctx.globalAlpha = f.a;
        if (f.heart) {
          ctx.fillStyle = "#fb7185";
          ctx.font = `${f.r * 2}px serif`;
          ctx.fillText("❤", f.x, f.y);
        } else {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduceMotion) requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();
  })();

  /* Guirlande lumineuse */
  (function garland() {
    const g = $(".garland");
    const colors = ["#e11d48", "#f5c76b", "#22c55e", "#60a5fa", "#fb7185"];
    const n = Math.max(8, Math.round(window.innerWidth / 70));
    for (let i = 0; i < n; i++) {
      const b = document.createElement("i");
      const c = colors[i % colors.length];
      b.style.background = c;
      b.style.boxShadow = `0 0 12px 3px ${c}`;
      b.style.animationDelay = `${(i % 3) * 0.5}s`;
      g.appendChild(b);
    }
  })();

  /* ------------------------------------------------------------------
     Mélodie de secours : "Jingle Bells" (domaine public) en clochettes
     Utilisée si music/noel.mp3 n'existe pas.
     ------------------------------------------------------------------ */
  function createJingleBells() {
    const F = { C3: 130.81, F3: 174.61, G3: 196.0, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
    const A = [["E5",1],["E5",1],["E5",2],["E5",1],["E5",1],["E5",2],["E5",1],["G5",1],["C5",1.5],["D5",0.5],["E5",4]];
    const B1 = [["F5",1],["F5",1],["F5",1.5],["F5",0.5],["F5",1],["E5",1],["E5",1],["E5",0.5],["E5",0.5],["E5",1],["D5",1],["D5",1],["E5",1],["D5",2],["G5",2]];
    const B2 = [["F5",1],["F5",1],["F5",1.5],["F5",0.5],["F5",1],["E5",1],["E5",1],["E5",0.5],["E5",0.5],["G5",1],["G5",1],["F5",1],["D5",1],["C5",4]];
    const melody = [...A, ...B1, ...A, ...B2];
    const bassBars = ["C3","C3","C3","C3","F3","C3","G3","G3","C3","C3","C3","C3","F3","C3","G3","C3"];
    const BEAT = 0.3;
    const LOOP_BEATS = 66; // 64 temps + 2 de silence

    // Liste d'événements { t (en temps), f, d, bass }
    const events = [];
    let t = 0;
    for (const [n, b] of melody) { events.push({ t, f: F[n], d: b, bass: false }); t += b; }
    bassBars.forEach((n, bar) => {
      events.push({ t: bar * 4, f: F[n], d: 2, bass: true });
      events.push({ t: bar * 4 + 2, f: F[n] * 1.5, d: 2, bass: true });
    });
    events.sort((a, b) => a.t - b.t);

    let ctx = null, master = null, timer = null, loopStart = 0, idx = 0, playing = false;

    const prime = () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ctx) {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.16;
        master.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
    };

    const tone = (freq, at, dur, bass) => {
      const partials = bass ? [[1, 0.5, "triangle"]] : [[1, 1, "sine"], [2, 0.25, "sine"], [3.01, 0.1, "sine"]];
      const len = bass ? dur * BEAT : Math.max(0.5, dur * BEAT * 1.6);
      for (const [mult, gain, type] of partials) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.value = freq * mult;
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(gain, at + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, at + len);
        o.connect(g).connect(master);
        o.start(at);
        o.stop(at + len + 0.05);
      }
    };

    const schedule = () => {
      const horizon = ctx.currentTime + 0.6;
      while (true) {
        const ev = events[idx];
        const at = loopStart + ev.t * BEAT;
        if (at > horizon) break;
        tone(ev.f, at, ev.d, ev.bass);
        idx++;
        if (idx >= events.length) { idx = 0; loopStart += LOOP_BEATS * BEAT; }
      }
    };

    return {
      prime,
      start() {
        prime();
        if (!ctx || playing) return;
        playing = true;
        idx = 0;
        loopStart = ctx.currentTime + 0.15;
        schedule();
        timer = setInterval(schedule, 150);
      },
      stop() {
        playing = false;
        clearInterval(timer);
        if (master && ctx) {
          // coupe proprement les notes déjà programmées
          master.disconnect();
          master = ctx.createGain();
          master.gain.value = 0.16;
          master.connect(ctx.destination);
        }
      },
    };
  }

  /* ------------------------------------------------------------------
     Gestion de la musique
     ------------------------------------------------------------------ */
  const Music = (() => {
    const btn = $("#musicBtn");
    const els = { noel: $("#audioNoel"), amour: $("#audioAmour") };
    const synth = createJingleBells();
    let current = null; // "noel" | "amour" | "synth"
    let paused = true;
    let duckedByVideo = false;

    const refresh = () => btn.classList.toggle("muted", paused);

    const playEl = (name) => {
      const el = els[name];
      const src = S.music && S.music[name];
      if (!src) return Promise.reject(new Error("pas de fichier"));
      if (!el.dataset.loaded) { el.src = src; el.dataset.loaded = "1"; }
      el.volume = 0.85;
      return el.play();
    };

    const fadeOut = (name) => {
      if (name === "synth") return synth.stop();
      const el = els[name];
      if (!el) return;
      const step = () => {
        el.volume = Math.max(0, el.volume - 0.05);
        if (el.volume > 0) setTimeout(step, 70);
        else { el.pause(); el.volume = 0.85; }
      };
      step();
    };

    const pauseCurrent = () => {
      if (current === "synth") synth.stop();
      else if (current) els[current].pause();
    };

    const resumeCurrent = () => {
      if (current === "synth") synth.start();
      else if (current) els[current].play().catch(() => {});
    };

    const startNoel = () => {
      synth.prime(); // à faire pendant le clic (règle des navigateurs)
      current = "noel";
      paused = false;
      refresh();
      playEl("noel").catch(() => {
        if (current !== "noel") return;
        current = "synth";
        if (!paused) synth.start();
      });
    };

    const switchToAmour = () => {
      if (current === "amour") { if (paused) { resumeCurrent(); paused = false; refresh(); } return; }
      const prev = current;
      playEl("amour")
        .then(() => {
          current = "amour";
          paused = false;
          refresh();
          if (prev) fadeOut(prev);
        })
        .catch(() => {}); // pas de fichier : on garde la musique actuelle
    };

    btn.addEventListener("click", () => {
      if (!current) return startNoel();
      paused = !paused;
      duckedByVideo = false;
      paused ? pauseCurrent() : resumeCurrent();
      refresh();
    });

    return {
      startNoel,
      switchToAmour,
      duck() { if (!paused) { duckedByVideo = true; pauseCurrent(); } },
      unduck() { if (duckedByVideo) { duckedByVideo = false; resumeCurrent(); } },
    };
  })();

  /* ------------------------------------------------------------------
     Effets : confettis, cœurs, étoiles
     ------------------------------------------------------------------ */
  const fx = $("#fx");
  function burst(symbols, count = 40, opts = {}) {
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "fx-piece";
      const s = symbols[Math.floor(Math.random() * symbols.length)];
      if (s.startsWith("#")) {
        p.style.width = `${rand(6, 11)}px`;
        p.style.height = `${rand(10, 16)}px`;
        p.style.background = s;
        p.style.borderRadius = "2px";
      } else {
        p.textContent = s;
        p.style.fontSize = `${rand(1, opts.big ? 2.6 : 1.8)}rem`;
      }
      p.style.left = `${rand(0, 100)}vw`;
      p.style.animationDuration = `${rand(2.4, 4.5)}s`;
      p.style.animationDelay = `${rand(0, 0.8)}s`;
      fx.appendChild(p);
      setTimeout(() => p.remove(), 5500);
    }
  }

  /* ------------------------------------------------------------------
     Écran d'ouverture : le cadeau
     ------------------------------------------------------------------ */
  const intro = $("#intro");
  const gift = $("#giftBtn");
  gift.addEventListener("click", () => {
    if (gift.classList.contains("open")) return;
    Music.startNoel();
    gift.classList.add("open");
    burst(["⭐", "✨", "❄️", "❤️", "#f5c76b", "#e11d48"], 50);
    setTimeout(() => {
      intro.classList.add("gone");
      document.body.classList.remove("locked");
    }, 900);
    setTimeout(() => intro.remove(), 2200);
  });

  /* ------------------------------------------------------------------
     Apparition au défilement
     ------------------------------------------------------------------ */
  $$(".letter-line").forEach((line, i) => (line.style.transitionDelay = `${0.3 + i * 0.7}s`));

  const typeWriter = (el) => {
    const text = el.dataset.text || "";
    let i = 0;
    el.textContent = "";
    const step = () => {
      if (i < text.length) {
        el.textContent += text.charAt(i++);
        setTimeout(step, 40);
      }
    };
    step();
  };

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("visible");
        if (el.classList.contains("quote")) typeWriter(el);
        revealObs.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  const observeReveals = () => $$(".reveal:not(.visible)").forEach((el) => revealObs.observe(el));
  $$(".quote").forEach((q) => (q.textContent = q.dataset.text)); // garde la hauteur avant l'effet
  observeReveals();

  /* Points de navigation actifs */
  const dotObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$(".dots a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { threshold: 0.4 }
  );
  $$("main > section[id]").forEach((s) => dotObs.observe(s));

  const hideSection = (id) => {
    const sec = document.getElementById(id);
    if (sec) sec.classList.add("hidden");
    const dot = $(`.dots a[href="#${id}"]`);
    if (dot) dot.remove();
  };

  /* ------------------------------------------------------------------
     Galerie photos + lightbox
     ------------------------------------------------------------------ */
  const photos = (S.photos || []).filter((p) => p && p.src);
  const grid = $("#galleryGrid");

  if (!photos.length) {
    hideSection("gallery");
  } else {
    photos.forEach((p, i) => {
      const fig = document.createElement("figure");
      fig.className = "gallery-item reveal";
      fig.tabIndex = 0;
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = p.caption || `Photo ${i + 1}`;
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = () => fig.remove();
      fig.appendChild(img);
      if (p.caption) {
        const cap = document.createElement("figcaption");
        cap.textContent = p.caption;
        fig.appendChild(cap);
      }
      fig.addEventListener("click", () => openLightbox(i));
      fig.addEventListener("keydown", (e) => { if (e.key === "Enter") openLightbox(i); });
      grid.appendChild(fig);
    });
  }

  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCap = $("#lbCaption");
  let lbIndex = 0;

  function showLb(i) {
    lbIndex = (i + photos.length) % photos.length;
    lbImg.src = photos[lbIndex].src;
    lbImg.alt = photos[lbIndex].caption || "";
    lbCap.textContent = photos[lbIndex].caption || "";
  }
  function openLightbox(i) { showLb(i); lb.classList.remove("hidden"); }
  function closeLightbox() { lb.classList.add("hidden"); }

  $(".lb-close").addEventListener("click", closeLightbox);
  $(".lb-prev").addEventListener("click", () => showLb(lbIndex - 1));
  $(".lb-next").addEventListener("click", () => showLb(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ------------------------------------------------------------------
     Vidéos
     ------------------------------------------------------------------ */
  const videos = (S.videos || []).filter((v) => v && v.src);
  const vgrid = $("#videoGrid");

  if (!videos.length) {
    hideSection("videos");
  } else {
    videos.forEach((v) => {
      const fig = document.createElement("figure");
      fig.className = "card video-card reveal";
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (v.poster) video.poster = v.poster;
      // Plusieurs formats : le navigateur prend le premier qu'il sait lire
      // (MP4 pour iPhone/Chrome, WebM pour Firefox sous Linux, etc.)
      const sources = [
        [v.src, "video/mp4"],
        [v.webm, "video/webm"],
      ].filter(([src]) => src);
      sources.forEach(([src, type], i) => {
        const s = document.createElement("source");
        s.src = src;
        s.type = type;
        if (i === sources.length - 1) {
          s.addEventListener("error", () => {
            const msg = document.createElement("p");
            msg.className = "video-error";
            msg.textContent = "Ton navigateur n'arrive pas à lire cette vidéo… essaie avec Chrome 🙏";
            fig.insertBefore(msg, video.nextSibling);
          });
        }
        video.appendChild(s);
      });
      video.addEventListener("play", () => {
        $$("video").forEach((o) => o !== video && o.pause());
        Music.duck();
      });
      video.addEventListener("pause", () => { if (!$$("video").some((o) => !o.paused)) Music.unduck(); });
      video.addEventListener("ended", () => Music.unduck());
      fig.appendChild(video);
      if (v.caption) {
        const cap = document.createElement("figcaption");
        cap.textContent = v.caption;
        fig.appendChild(cap);
      }
      vgrid.appendChild(fig);
    });
  }

  observeReveals();

  /* ------------------------------------------------------------------
     Compte à rebours (jusqu'à Noël par défaut)
     ------------------------------------------------------------------ */
  (function countdown() {
    const custom = S.countdownDate ? new Date(S.countdownDate) : null;
    const useCustom = custom && !isNaN(custom);
    const title = $("#countdownTitle");
    const timer = $("#countdownTimer");
    const done = $("#countdownDone");
    const out = {
      d: $("#cd-days"), h: $("#cd-hours"), m: $("#cd-minutes"), s: $("#cd-seconds"),
    };

    // Avant le 25/12 : compte jusqu'à Noël. Le 25 : "Joyeux Noël".
    // Du 26 au 31 : compte jusqu'au Nouvel An. Le 1er janvier : "Bonne année".
    const phase = () => {
      if (useCustom) {
        return custom > Date.now()
          ? { target: custom, title: "Jusqu'à un moment important…" }
          : { title: "Le moment est arrivé ❤️", text: "Le moment est arrivé ❤️" };
      }
      const now = new Date();
      const y = now.getFullYear();
      if (now.getMonth() === 0 && now.getDate() === 1) {
        return { title: `Bonne année ${y} ! 🎆`, text: "Que cette nouvelle année soit la nôtre ❤️" };
      }
      const xmas = new Date(y, 11, 25);
      if (now < xmas) return { target: xmas, title: "Avant Noël…" };
      if (now < new Date(y, 11, 26)) {
        return { title: "Joyeux Noël ! 🎄", text: "🎄 C'est Noël ! Le moment parfait pour la grande question… 🎄" };
      }
      return { target: new Date(y + 1, 0, 1), title: `Avant ${y + 1}…` };
    };

    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const p = phase();
      title.textContent = p.title;
      if (!p.target) {
        done.textContent = p.text;
        timer.classList.add("hidden");
        done.classList.remove("hidden");
        return;
      }
      timer.classList.remove("hidden");
      done.classList.add("hidden");
      const diff = Math.max(0, p.target - Date.now());
      out.d.textContent = pad(Math.floor(diff / 864e5));
      out.h.textContent = pad(Math.floor((diff % 864e5) / 36e5));
      out.m.textContent = pad(Math.floor((diff % 36e5) / 6e4));
      out.s.textContent = pad(Math.floor((diff % 6e4) / 1e3));
    };
    tick();
    setInterval(tick, 1000);
  })();

  /* ------------------------------------------------------------------
     WhatsApp & Telegram
     ------------------------------------------------------------------ */
  const waNumber = String(S.whatsappNumber || "").replace(/[^\d]/g, "");
  // Sans numéro dans config.js, WhatsApp s'ouvre quand même et elle choisit le contact.
  const waLink = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(`${text}\n— ${S.herName}`)}`;

  $("#yesWhatsapp").href = waLink("Oui ❤️ J'accepte d'être ta copine. Joyeux Noël 🎄");
  $("#noWhatsapp").href = waLink(
    "Coucou, j'ai lu ton message de Noël 🎄 Ma réponse est non, mais merci du fond du cœur pour toutes ces belles attentions 🤍"
  );

  function notify(text) {
    const tg = S.telegram || {};
    if (!tg.botToken || !tg.chatId) return;
    const url = `https://api.telegram.org/bot${tg.botToken}/sendMessage?chat_id=${encodeURIComponent(tg.chatId)}&text=${encodeURIComponent(text)}`;
    fetch(url, { mode: "no-cors" }).catch(() => {});
  }

  const stamp = () => new Date().toLocaleString("fr-FR");

  /* ------------------------------------------------------------------
     Souhait de Noël
     ------------------------------------------------------------------ */
  const wishInput = $("#wishInput");
  const wishBtn = $("#wishBtn");
  const wishWa = $("#wishWhatsapp");

  wishBtn.addEventListener("click", () => {
    const text = wishInput.value.trim();
    if (!text) {
      wishInput.focus();
      wishInput.placeholder = "Écris ton souhait ici d'abord ✍️";
      return;
    }
    const r = wishBtn.getBoundingClientRect();
    for (let i = 0; i < 3; i++) {
      const star = document.createElement("span");
      star.className = "shooting-star";
      star.textContent = i === 0 ? "🌟" : "✨";
      star.style.left = `${r.left + r.width / 2 + i * 14}px`;
      star.style.top = `${r.top + i * 10}px`;
      star.style.animationDelay = `${i * 0.15}s`;
      document.body.appendChild(star);
      setTimeout(() => star.remove(), 2200);
    }
    $("#wishDone").classList.remove("hidden");
    notify(`⭐ Souhait de Noël de ${S.herName} (${stamp()}) :\n${text}`);
    wishWa.href = waLink(`⭐ Mon souhait de Noël : ${text}`);
    wishWa.classList.remove("hidden");
  });

  /* ------------------------------------------------------------------
     Modales
     ------------------------------------------------------------------ */
  const openModal = (id) => { closeModals(); $(`#${id}`).classList.remove("hidden"); };
  const closeModals = () => $$(".modal").forEach((m) => m.classList.add("hidden"));

  $$("[data-open]").forEach((b) => b.addEventListener("click", () => openModal(b.dataset.open)));
  $$("[data-close]").forEach((b) => b.addEventListener("click", closeModals));
  $$(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) closeModals(); }));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModals(); closeLightbox(); }
    if (!lb.classList.contains("hidden")) {
      if (e.key === "ArrowLeft") showLb(lbIndex - 1);
      if (e.key === "ArrowRight") showLb(lbIndex + 1);
    }
  });

  /* ------------------------------------------------------------------
     La demande : OUI / NON
     ------------------------------------------------------------------ */
  const yesBtn = $("#yesBtn");
  const noBtn = $("#noBtn");
  const proposal = $("#proposal");
  const MAX_DODGES = 6;
  const noMessages = [
    "Tu es sûre ? 😅",
    "Réfléchis encore ❤️",
    "Mon cœur va pleurer 💔",
    "Le Père Noël te regarde 🎅",
    "S'il te plaît ? 🥺",
    "Bon… tu peux cliquer si tu veux vraiment 🥲",
  ];
  let dodges = 0;
  let answered = false;

  function floatingMessage(text, x, y) {
    const m = document.createElement("div");
    m.className = "floating-msg";
    m.textContent = text;
    const half = Math.min(160, window.innerWidth / 2 - 12);
    m.style.left = `${Math.min(Math.max(x, half), window.innerWidth - half)}px`;
    m.style.top = `${Math.max(16, y - 60)}px`;
    document.body.appendChild(m);
    setTimeout(() => m.remove(), 2300);
  }

  function dodge() {
    if (dodges >= MAX_DODGES || answered) return false;
    dodges++;
    const sec = proposal.getBoundingClientRect();
    const bw = noBtn.offsetWidth;
    const bh = noBtn.offsetHeight;
    const yes = yesBtn.getBoundingClientRect();
    const cur = noBtn.getBoundingClientRect();

    // Zone visible de la section (pour que le bouton reste à l'écran)
    const minTop = Math.max(0, -sec.top) + 16;
    const maxTop = Math.min(sec.height, window.innerHeight - sec.top) - bh - 16;
    const maxLeft = sec.width - bw - 16;

    let best = null;
    for (let i = 0; i < 12; i++) {
      const left = rand(16, Math.max(16, maxLeft));
      const top = rand(minTop, Math.max(minTop, maxTop));
      const cx = sec.left + left + bw / 2;
      const cy = sec.top + top + bh / 2;
      const farFromYes = Math.hypot(cx - (yes.left + yes.width / 2), cy - (yes.top + yes.height / 2)) > 140;
      const farFromHere = Math.hypot(cx - (cur.left + bw / 2), cy - (cur.top + bh / 2)) > 140;
      best = { left, top };
      if (farFromYes && farFromHere) break;
    }

    noBtn.style.position = "absolute";
    noBtn.style.left = `${best.left}px`;
    noBtn.style.top = `${best.top}px`;
    noBtn.style.transform = `scale(${Math.max(0.6, 1 - dodges * 0.07)})`;
    yesBtn.style.transform = `scale(${1 + dodges * 0.08})`;

    floatingMessage(noMessages[dodges - 1], cur.left + bw / 2, cur.top);
    return true;
  }

  noBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") dodge(); });
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (dodge()) return;
    if (answered) return;
    answered = true;
    notify(`💔 ${S.herName} a répondu NON (${stamp()})`);
    openModal("refusalModal");
  });

  yesBtn.addEventListener("click", () => {
    Music.switchToAmour();
    burst(["❤️", "💖", "💕", "🎄", "⭐", "#e11d48", "#f5c76b", "#fb7185", "#22c55e"], 90, { big: true });
    setTimeout(() => burst(["❤️", "💖", "✨"], 40, { big: true }), 900);

    if (!answered) {
      answered = true;
      notify(`❤️ ${S.herName} a dit OUI !!! (${stamp()}) 🎉`);
    }

    $("#certificateDate").textContent = new Date().toLocaleDateString("fr-FR", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    });

    noBtn.classList.add("hidden");
    openModal("successModal");
  });

  window.addEventListener("resize", () => {
    if (noBtn.style.position !== "absolute") return;
    const maxLeft = proposal.clientWidth - noBtn.offsetWidth - 16;
    if (parseFloat(noBtn.style.left) > maxLeft) noBtn.style.left = `${Math.max(16, maxLeft)}px`;
  });

  /* ------------------------------------------------------------------
     Certificat téléchargeable (image PNG)
     ------------------------------------------------------------------ */
  $("#downloadCert").addEventListener("click", async () => {
    try { await document.fonts.load('80px "Great Vibes"'); await document.fonts.load('48px "Playfair Display"'); } catch (_) {}

    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = 850;
    const ctx = c.getContext("2d");
    const W = c.width;

    const bg = ctx.createLinearGradient(0, 0, W, c.height);
    bg.addColorStop(0, "#fbf6ec");
    bg.addColorStop(1, "#efe3cc");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, c.height);

    ctx.strokeStyle = "#e9a93f";
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 30, W - 60, c.height - 60);
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, W - 96, c.height - 96);

    ctx.textAlign = "center";
    ctx.fillStyle = "#9f1239";
    ctx.font = '600 52px "Playfair Display", Georgia, serif';
    ctx.fillText("✦ Certificat Officiel ✦", W / 2, 150);

    ctx.fillStyle = "#6b5b5b";
    ctx.font = '30px Georgia, serif';
    ctx.fillText("Ceci certifie que", W / 2, 240);

    ctx.fillStyle = "#e11d48";
    ctx.font = '96px "Great Vibes", cursive';
    if ("wordSpacing" in ctx) ctx.wordSpacing = "18px";
    ctx.fillText(certNames, W / 2, 370, W - 160);
    if ("wordSpacing" in ctx) ctx.wordSpacing = "0px";

    ctx.fillStyle = "#3b2f2f";
    ctx.font = '34px Georgia, serif';
    ctx.fillText("sont officiellement en couple ❤", W / 2, 460);

    ctx.fillStyle = "#6b5b5b";
    ctx.font = '28px Georgia, serif';
    ctx.fillText("depuis le", W / 2, 540);
    ctx.fillStyle = "#3b2f2f";
    ctx.font = '600 38px "Playfair Display", Georgia, serif';
    ctx.fillText($("#certificateDate").textContent, W / 2, 600);

    ctx.fillStyle = "#6b5b5b";
    ctx.font = 'italic 26px Georgia, serif';
    ctx.fillText("Signé sous le sapin, avec amour et sincérité", W / 2, 740);

    c.toBlob((blob) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `certificat-${S.herName}-noel.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, "image/png");
  });
})();
