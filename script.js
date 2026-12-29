(function () {
  var body = document.body;
  var gate = document.getElementById('enter');
  var enterBtn = document.getElementById('enterBtn');
  var enterSilentBtn = document.getElementById('enterSilentBtn');
  var snd = document.getElementById('sound');
  var sndLabel = snd ? snd.querySelector('.sound-label') : null;
  var themeBtn = document.getElementById('themeToggle');
  var menuBtn = document.getElementById('menuToggle');
  var drawer = document.getElementById('mobileDrawer');
  var progressFill = document.getElementById('progressFill');
  var timeline = document.getElementById('timeline');
  var timelineFill = document.getElementById('timelineFill');
  var toTopBtn = document.getElementById('toTop');
  var topRingFg = document.getElementById('topRingFg');
  var copyBtn = document.getElementById('copyEmail');
  var copyStatus = document.getElementById('copyStatus');
  var toast = document.getElementById('toast');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Project details data ---------- */
  var PROJECTS = {
    'ai-chatbot': {
      tag: 'Featured \u2022 Python & NLP',
      title: 'AI College Chatbot',
      desc: 'A full-stack college query assistant built with Flask, scikit-learn (TF-IDF + cosine similarity), NLTK, and SQLite. Students ask questions naturally and get instant answers with zero paid APIs.',
      highlights: [
        'NLP matching pipeline: cleaning, normalization, tokenization, stopwords, lemmatization, TF-IDF & cosine similarity',
        'Live FAQ retrieval from SQLite so admin updates reflect immediately',
        'Category quick-buttons, live notices feed, and friendly fallback responses',
        'Session-based admin panel with hashed passwords, CSRF protection, and full FAQ/notice CRUD'
      ],
      stack: ['Python', 'Flask', 'scikit-learn', 'NLTK', 'SQLite', 'HTML/CSS/JS'],
      github: 'https://github.com/pranavupadgyay-sys/AI-CHATBOT'
    },
    'greeting-site': {
      tag: 'Web & Festive',
      title: 'Greeting Website',
      desc: 'A celebratory web experience designed with warm golden animations, smooth section transitions, and personalized wishes crafted for mentors and family.',
      highlights: [
        'Custom CSS keyframe animations tuned for smooth 60fps mobile playback',
        'Responsive layouts built cleanly with modern HTML5 & CSS3',
        'Focused on typography, festive color harmony, and memorable visual storytelling'
      ],
      stack: ['HTML5', 'CSS3', 'Keyframes', 'Responsive Design'],
      github: null
    },
    'rule-chatbot': {
      tag: 'Python Internship',
      title: 'Rule-Based Chatbot',
      desc: 'A modular Python chatbot built during internship practice to handle greetings, time queries, and lighthearted jokes cleanly without external dependencies.',
      highlights: [
        'Input cleaning and intent routing organized into clean modular functions',
        'Handles greetings, current time/date queries, jokes, and graceful fallback messages',
        'Strong foundation that inspired the full-stack NLP AI College Chatbot'
      ],
      stack: ['Python', 'Modular Architecture', 'CLI'],
      github: null
    },
    'stock-tracker': {
      tag: 'Finance & Data',
      title: 'Stock Portfolio Tracker',
      desc: 'A practical Python command-line utility that calculates total investment value from stock quantities and exports clean, shareable summaries.',
      highlights: [
        'Calculates per-holding totals and overall portfolio value accurately',
        'Exports structured summaries in both TXT and CSV formats',
        'Clean input validation for smooth interactive command-line usage'
      ],
      stack: ['Python', 'CSV', 'File I/O', 'CLI'],
      github: null
    }
  };

  /* ---------- Color theme toggle ---------- */
  function currentTheme() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(next) {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#F3F4F8' : '#0C0E14');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', next === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(currentTheme() === 'light' ? 'dark' : 'light');
    });
  }

  /* ---------- Mobile drawer ---------- */
  function setDrawer(open) {
    if (!menuBtn || !drawer) return;
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    body.classList.toggle('locked', open);
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      setDrawer(!drawer.classList.contains('open'));
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setDrawer(false); });
    });
  }

  /* ---------- Ambient Generative Music ---------- */
  var ctx, master, pad, bell, timer, next = 0, beat = 0, audioOn = false, ni = 2;
  var chords = [
    [220, 261.63, 329.63],
    [174.61, 220, 261.63],
    [261.63, 329.63, 392],
    [196, 246.94, 293.66]
  ];
  var scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

  function tone(f, t, d, peak, type, dest) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + Math.min(1.5, d * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + d + 0.05);
  }

  function setupAudio() {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    var lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1400;
    lp.connect(master);

    var dly = ctx.createDelay(1);
    dly.delayTime.value = 0.46;
    var fb = ctx.createGain();
    fb.gain.value = 0.4;
    dly.connect(fb);
    fb.connect(dly);
    dly.connect(lp);

    pad = ctx.createGain();
    pad.connect(lp);
    bell = ctx.createGain();
    bell.connect(lp);
    bell.connect(dly);
  }

  function tick() {
    while (next < ctx.currentTime + 1.5) {
      if (beat % 4 === 0) {
        var c = chords[(beat / 4) % 4];
        c.forEach(function (f) { tone(f, next, 9, 0.035, 'triangle', pad); });
        tone(c[0] / 2, next, 9, 0.05, 'sine', pad);
      }
      if (Math.random() < 0.8) {
        ni = Math.max(0, Math.min(scale.length - 1, ni + Math.floor(Math.random() * 3) - 1));
        tone(scale[ni], next + Math.random() * 0.3, 3.2, 0.05, 'sine', bell);
      }
      next += 2;
      beat++;
    }
  }

  function updateSoundUI() {
    if (!snd) return;
    snd.classList.toggle('playing', audioOn);
    snd.setAttribute('aria-pressed', String(audioOn));
    if (sndLabel) sndLabel.textContent = audioOn ? 'Sound: on' : 'Sound: off';
  }

  function fade(val, sec) {
    var t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(val, t + sec);
  }

  function startAudio() {
    try {
      if (!ctx) {
        setupAudio();
        next = ctx.currentTime + 0.2;
        timer = setInterval(tick, 300);
      }
      ctx.resume();
      fade(0.7, 3);
      audioOn = true;
    } catch (e) {
      if (snd) snd.hidden = true;
      return;
    }
    updateSoundUI();
  }

  function stopAudio() {
    if (!ctx) return;
    fade(0, 0.6);
    audioOn = false;
    updateSoundUI();
    setTimeout(function () {
      if (!audioOn && ctx) ctx.suspend();
    }, 700);
  }

  if (snd) {
    snd.addEventListener('click', function () {
      if (audioOn) stopAudio();
      else startAudio();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (!ctx || !audioOn) return;
    if (document.hidden) ctx.suspend();
    else ctx.resume();
  });

  /* ---------- Splash Curtain & Hero Entrance ---------- */
  function enterSite(withMusic) {
    if (!gate || gate.classList.contains('gone')) return;
    gate.classList.add('gone');
    gate.setAttribute('aria-hidden', 'true');
    body.classList.remove('locked', 'awaiting-enter');
    window.scrollTo(0, 0);
    setTimeout(function () {
      body.classList.add('entered');
      animateCounters();
    }, prefersReduced ? 0 : 120);
    if (snd) snd.hidden = false;
    if (withMusic) {
      startAudio();
    } else {
      audioOn = false;
      updateSoundUI();
    }
  }

  if (enterBtn) enterBtn.addEventListener('click', function () { enterSite(true); });
  if (enterSilentBtn) enterSilentBtn.addEventListener('click', function () { enterSite(false); });

  /* ---------- Rotating Typed Role Text ---------- */
  var typedEl = document.getElementById('typedText');
  var phrases = [
    'clean web apps',
    'Python automation',
    'smart NLP chatbots',
    'responsive interfaces'
  ];
  var pIdx = 0, cIdx = 0, deleting = false;

  function typeLoop() {
    if (!typedEl || prefersReduced) return;
    var word = phrases[pIdx];
    if (!deleting) {
      cIdx++;
      typedEl.textContent = word.slice(0, cIdx);
      if (cIdx === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 72);
    } else {
      cIdx--;
      typedEl.textContent = word.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        setTimeout(typeLoop, 360);
        return;
      }
      setTimeout(typeLoop, 42);
    }
  }
  if (typedEl && !prefersReduced) {
    setTimeout(typeLoop, 1400);
  }

  /* ---------- Hero Stat Count-up ---------- */
  var countersDone = false;
  function animateCounters() {
    if (countersDone) return;
    countersDone = true;
    document.querySelectorAll('.stat-pill strong[data-count]').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      if (prefersReduced || isNaN(target)) {
        el.textContent = target + suffix;
        return;
      }
      var start = performance.now();
      var duration = 900;
      function frame(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  /* ---------- Custom Cursor Follower ---------- */
  var ring = document.getElementById('cursorRing');
  var dot = document.getElementById('cursorDot');
  var isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (isFinePointer && ring && dot && !prefersReduced) {
    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
      body.classList.add('has-cursor');
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      body.classList.remove('has-cursor');
    });

    function follow() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(follow);
    }
    requestAnimationFrame(follow);

    document.addEventListener('mouseover', function (e) {
      var hit = e.target.closest('a, button, .project-card, .skill-card');
      ring.classList.toggle('hover', Boolean(hit));
    });
  }

  /* ---------- Magnetic Buttons ---------- */
  if (isFinePointer && !prefersReduced) {
    document.querySelectorAll('.magnetic').forEach(function (el) {
      var strength = parseFloat(el.getAttribute('data-strength')) || 10;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 2 * strength;
        var y = ((e.clientY - r.top) / r.height - 0.5) * 2 * strength;
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- 3D Hero Portrait Tilt ---------- */
  var tilt = document.getElementById('heroTilt');
  if (tilt && isFinePointer && !prefersReduced) {
    tilt.addEventListener('mousemove', function (e) {
      var r = tilt.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      var rx = (0.5 - py) * 14;
      var ry = (px - 0.5) * 16;
      tilt.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      tilt.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      tilt.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    });
    tilt.addEventListener('mouseleave', function () {
      tilt.style.transform = '';
    });
  }

  /* ---------- Spotlight Hover Glow on Cards ---------- */
  if (isFinePointer) {
    document.querySelectorAll('.spotlight-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--sx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--sy', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Skill Bar Initialization ---------- */
  document.querySelectorAll('.bar span[data-level]').forEach(function (bar) {
    var level = bar.getAttribute('data-level') + '%';
    bar.style.setProperty('--target-w', level);
  });

  /* ---------- Scroll Reveal Observer (with stagger) ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Project Filter Tabs with Sliding Pill ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var filterPill = document.getElementById('filterPill');
  var projectCards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));

  function moveFilterPill(activeBtn) {
    if (!filterPill || !activeBtn) return;
    var parent = filterPill.parentElement;
    var pr = parent.getBoundingClientRect();
    var br = activeBtn.getBoundingClientRect();
    filterPill.style.width = br.width + 'px';
    filterPill.style.height = br.height + 'px';
    var x = br.left - pr.left - parent.clientLeft;
    var y = br.top - pr.top - parent.clientTop;
    filterPill.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
  }

  function applyFilter(cat, activeBtn) {
    filterBtns.forEach(function (b) {
      var on = b === activeBtn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    moveFilterPill(activeBtn);

    projectCards.forEach(function (card) {
      var cats = (card.getAttribute('data-category') || '').split(' ');
      var show = cat === 'all' || cats.indexOf(cat) !== -1;
      card.classList.remove('is-entering');
      if (show) {
        card.classList.remove('is-filtered-out');
        card.classList.add('is-visible');
        void card.offsetWidth;
        card.classList.add('is-entering');
      } else {
        card.classList.add('is-filtered-out');
      }
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'), btn);
    });
  });

  if (filterBtns.length) {
    setTimeout(function () { moveFilterPill(filterBtns[0]); }, 60);
    window.addEventListener('resize', function () {
      var current = filterBtns.find(function (b) { return b.classList.contains('active'); });
      moveFilterPill(current);
    }, { passive: true });
  }

  /* ---------- Project Details Modal ---------- */
  var modal = document.getElementById('projectModal');
  var modalClose = document.getElementById('modalClose');
  var modalTag = document.getElementById('modalTag');
  var modalTitle = document.getElementById('modalTitle');
  var modalDesc = document.getElementById('modalDesc');
  var modalList = document.getElementById('modalList');
  var modalStack = document.getElementById('modalStack');
  var modalActions = document.getElementById('modalActions');

  function openModal(id) {
    var data = PROJECTS[id];
    if (!data || !modal) return;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalList.innerHTML = '';
    data.highlights.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      modalList.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach(function (tech) {
      var li = document.createElement('li');
      li.textContent = tech;
      modalStack.appendChild(li);
    });

    modalActions.innerHTML = '';
    if (data.github) {
      var a = document.createElement('a');
      a.href = data.github;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'btn primary shimmer';
      a.innerHTML = 'View source on GitHub <span aria-hidden="true">&#8599;</span>';
      modalActions.appendChild(a);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('locked');
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!drawer || !drawer.classList.contains('open')) {
      body.classList.remove('locked');
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-open-modal'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }

  /* ---------- Global Escape Handler ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modal && modal.classList.contains('open')) {
      closeModal();
    } else if (drawer && drawer.classList.contains('open')) {
      setDrawer(false);
    } else if (gate && !gate.classList.contains('gone')) {
      enterSite(false);
    }
  });

  /* ---------- Scroll Progress, Active Nav, Timeline Draw & Back-to-Top ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('#mainNav a[href^="#"]'));
  var sections = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  var ringCircumference = 2 * Math.PI * 17;

  function updateScrollUI() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var ratio = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;

    if (progressFill) {
      progressFill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    if (toTopBtn && topRingFg) {
      var showTop = window.scrollY > 360;
      toTopBtn.hidden = !showTop;
      topRingFg.style.strokeDashoffset = (ringCircumference * (1 - ratio)).toFixed(2);
    }

    if (timeline && timelineFill) {
      var tr = timeline.getBoundingClientRect();
      var vh = window.innerHeight || doc.clientHeight;
      var start = vh * 0.78;
      var drawn = (start - tr.top) / Math.max(1, tr.height);
      drawn = Math.max(0, Math.min(1, drawn));
      timelineFill.style.transform = 'scaleY(' + drawn.toFixed(4) + ')';
    }

    var scrollPos = window.scrollY + 160;
    var currentId = 'home';
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  if (toTopBtn) {
    toTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Copy Email + Toast ---------- */
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email');
      var done = function () {
        copyBtn.textContent = 'Copied \u2713';
        copyBtn.classList.add('copied');
        showToast('Email copied: ' + email);
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
        setTimeout(function () {
          copyBtn.textContent = 'Copy email';
          copyBtn.classList.remove('copied');
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          done();
        } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }
})();
