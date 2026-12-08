/* Anas Habib portfolio: progressive enhancement only.
   Nothing here is required to read the page. */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.remove('no-js');
  doc.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- language ---------- */

  var TITLE = {
    ar: 'أنس محمد عبد العزيز حبيب · أمن سيبراني وتحليل SOC',
    en: 'Anas Mohamed Abdelaziz Habib · Cybersecurity student, SOC analyst in training'
  };
  var DESC = {
    ar: 'أنس محمد عبد العزيز حبيب، طالب أمن سيبراني في جامعة المنوفية. تحقيقات DFIR وتحليل شبكات مكتوبة من البيانات الخام، وشهادة Fortinet، وملف TryHackMe عام.',
    en: 'Anas Mohamed Abdelaziz Habib, cybersecurity student at Menoufia University. DFIR and network investigations written from raw telemetry, a Fortinet certification and a public TryHackMe profile.'
  };

  function applyLang(lang) {
    doc.setAttribute('lang', lang);
    doc.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    var nodes = document.querySelectorAll('[data-ar][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var v = nodes[i].getAttribute('data-' + lang);
      if (v === null) continue;
      if (nodes[i].hasAttribute('data-br')) {
        nodes[i].innerHTML = v.split('|').map(function (part) {
          return part.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }).join('<br>');
      } else {
        nodes[i].textContent = v;
      }
    }
    document.title = TITLE[lang] || TITLE.ar;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', DESC[lang] || DESC.ar);
    var sws = document.querySelectorAll('[data-set-lang]');
    for (var j = 0; j < sws.length; j++) {
      var on = sws[j].getAttribute('data-set-lang') === lang;
      sws[j].classList.toggle('is-on', on);
      sws[j].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var stored = null;
  try { stored = localStorage.getItem('lang'); } catch (e) {}
  var lang = stored === 'en' ? 'en' : 'ar';
  applyLang(lang);

  Array.prototype.forEach.call(document.querySelectorAll('[data-set-lang]'), function (btn) {
    btn.addEventListener('click', function () {
      lang = btn.getAttribute('data-set-lang');
      applyLang(lang);
    });
  });

  /* ---------- header, progress, scrollspy ---------- */

  var hdr = document.getElementById('hdr');
  var bar = document.getElementById('progressBar');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var targets = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop;
    var max = doc.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? Math.min(1, y / max) * 100 : 0) + '%';
    if (hdr) hdr.classList.toggle('is-stuck', y > 24);

    var best = -1;
    for (var i = 0; i < targets.length; i++) {
      if (targets[i] && targets[i].getBoundingClientRect().top <= 160) best = i;
    }
    for (var j = 0; j < navLinks.length; j++) navLinks[j].classList.toggle('is-active', j === best);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
    }
  }, { passive: true });
  onScroll();

  /* ---------- mobile drawer ---------- */

  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');

  function setDrawer(open) {
    if (!drawer || !burger) return;
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('drawer-open', open);
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () { setDrawer(drawer.hidden); });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setDrawer(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setDrawer(false);
    });
  }

  /* ---------- dashboard tabs ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) {
          panel.hidden = !on;
          panel.classList.toggle('is-on', on);
        }
      });
    });
    tab.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(tab);
      var next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
      if (next < 0) return;
      e.preventDefault();
      var target = tabs[(next + tabs.length) % tabs.length];
      target.focus();
      target.click();
    });
  });

  /* ---------- credential filter ---------- */

  var chips = Array.prototype.slice.call(document.querySelectorAll('.filters .chip'));
  var certs = Array.prototype.slice.call(document.querySelectorAll('.cert'));
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.toggle('is-on', c === chip); });
      var f = chip.getAttribute('data-filter');
      certs.forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- credential preview ---------- */

  var DATA = {
    google: {
      title: 'Google Cybersecurity',
      meta: { ar: 'Google · Coursera · مايو 2026', en: 'Google · Coursera · May 2026' },
      desc: {
        ar: 'الشهادة المهنية من Google عبر Coursera: تسع دورات، مكتملة في 24 مايو 2026. الصورة هي الشهادة كما صدرت، وفيها الاسم وتاريخ الإتمام وقائمة الدورات التسع.',
        en: 'The Google professional certificate on Coursera: nine courses, completed 24 May 2026. The image is the certificate as issued, showing the name, the completion date and the nine courses.'
      },
      img: 'evidence/google-cybersecurity-certificate.jpg',
      imgAlt: {
        ar: 'شهادة Google للأمن السيبراني الصادرة في 24 مايو 2026، وعليها الدورات التسع.',
        en: 'The Google Cybersecurity professional certificate issued on 24 May 2026, listing the nine courses.'
      },
      link: 'evidence/google-cybersecurity-certificate.jpg',
      linkLabel: { ar: 'افتح بالحجم الكامل', en: 'Open full size' }
    },
    nse4: {
      title: 'Fortinet NSE 4 Certified in FortiOS',
      meta: { ar: 'Fortinet · صدر في أكتوبر 2026', en: 'Fortinet · issued October 2026' },
      desc: {
        ar: 'شهادة NSE 4 تتحقق من قدرة الحاصل على تهيئة أجهزة FortiGate وتشغيلها وإدارتها اليومية لتأمين الشبكات والتطبيقات. صدرت في أكتوبر 2026، وبطاقة Credly الخاصة بها تحمل اسمها وتاريخ إصدارها.',
        en: 'NSE 4 validates that the earner can configure, operate and administer FortiGate devices to secure networks and applications. Issued October 2026; the Credly badge carries the name and issue date.'
      },
      link: 'https://www.credly.com/badges/631d1f4c-8d4a-40d5-a512-a85eff073eb8'
    },
    fos76: {
      title: 'Fortinet FortiOS 7.6 Administrator',
      meta: { ar: 'Fortinet · صدر في أكتوبر 2026', en: 'Fortinet · issued October 2026' },
      desc: {
        ar: 'تعترف بإتقان تهيئة FortiGate وتشغيلها وإدارتها اليومية، وهي الشهادة التي جاءت بعد برنامج Fortinet Academy لإدارة FortiOS 7.6.',
        en: 'Recognises expertise in FortiGate configuration, operation and day-to-day administration of the platform, taken after the Fortinet Academy programme for FortiOS 7.6.'
      },
      link: 'https://www.credly.com/badges/7d4b7b9f-43f6-41ab-9d6b-fc9f30e1906f'
    }
  };

  var dlg = document.getElementById('dlg');
  if (dlg && typeof dlg.showModal === 'function') {
    var dlgImg = document.getElementById('dlgImg');
    var dlgImgLink = document.getElementById('dlgImgLink');
    var dlgLink = document.getElementById('dlgLink');
    var dlgLinkLabel = document.getElementById('dlgLinkLabel');
    document.querySelectorAll('[data-preview]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var d = DATA[btn.getAttribute('data-preview')];
        if (!d) return;
        document.getElementById('dlgTitle').textContent = d.title;
        document.getElementById('dlgMeta').textContent = d.meta[lang] || d.meta.en;
        document.getElementById('dlgDesc').textContent = d.desc[lang] || d.desc.en;
        if (d.img) {
          dlgImg.src = d.img;
          dlgImg.alt = (d.imgAlt && (d.imgAlt[lang] || d.imgAlt.en)) || '';
          dlgImgLink.href = d.img;
          dlgImgLink.hidden = false;
          dlg.classList.add('has-img');
        } else {
          dlgImgLink.hidden = true;
          dlgImgLink.removeAttribute('href');
          dlgImg.removeAttribute('src');
          dlgImg.alt = '';
          dlg.classList.remove('has-img');
        }
        if (d.link) {
          dlgLink.href = d.link;
          dlgLink.hidden = false;
          var ll = d.linkLabel || { ar: 'تحقق على Credly', en: 'Verify on Credly' };
          dlgLinkLabel.setAttribute('data-ar', ll.ar);
          dlgLinkLabel.setAttribute('data-en', ll.en);
          dlgLinkLabel.textContent = ll[lang] || ll.en;
        } else {
          dlgLink.hidden = true;
        }
        dlg.showModal();
      });
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
  }

  /* ---------- reveal on scroll ---------- */

  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- card tilt ---------- */

  if (hoverFine && !reduce) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -3.2;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 3.2;
        card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-2px)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  /* ---------- hero terminal ---------- */

  var term = document.getElementById('term');
  if (term) {
    var LINES = [
      { c: 'p', t: '$ whoami' },
      { c: 'o', t: 'anas.habib' },
      { c: 'p', t: '$ cat role.txt' },
      { c: 'o', t: 'blue team · DFIR · SOC' },
      { c: 'p', t: '$ ls investigations/' },
      { c: 'o', t: 'tempest  web-shell  exfil  mitm' }
    ];
    var li = 0, ci = 0, wait = null;

    function esc(s) {
      return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function draw() {
      var html = '';
      for (var i = 0; i < li; i++) html += '<span class="' + LINES[i].c + '">' + esc(LINES[i].t) + '</span>\n';
      if (li < LINES.length) {
        var cur = LINES[li];
        html += '<span class="' + cur.c + '">' + esc(cur.t.slice(0, ci)) + '</span><span class="cur">&nbsp;</span>';
      }
      term.innerHTML = html;
    }

    function step() {
      if (li >= LINES.length) {
        wait = setTimeout(function () { li = 0; ci = 0; draw(); step(); }, 4200);
        return;
      }
      var line = LINES[li];
      if (ci < line.t.length) {
        ci++;
        draw();
        wait = setTimeout(step, line.c === 'p' ? 42 : 24);
      } else {
        li++;
        ci = 0;
        draw();
        wait = setTimeout(step, 260);
      }
    }

    if (reduce) {
      li = LINES.length;
      draw();
    } else {
      draw();
      wait = setTimeout(step, 700);
    }
  }

  /* ---------- hero network canvas ---------- */

  var cv = document.getElementById('net');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d');
    var w = 0, h = 0, nodes = [], raf = null, visible = true;
    var px = -9999, py = -9999;
    var LINK = 150, LINK2 = LINK * LINK;

    function build() {
      var count = Math.round((w * h) / 15000);
      count = Math.max(26, Math.min(88, count));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.3 + 0.8,
          hot: Math.random() < 0.22
        });
      }
    }

    function resize() {
      var rect = cv.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduce) paint();
    }

    function paint() {
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, dx, dy, d2, alpha;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          dx = a.x - b.x;
          dy = a.y - b.y;
          d2 = dx * dx + dy * dy;
          if (d2 < LINK2) {
            alpha = (1 - d2 / LINK2) * 0.42;
            ctx.strokeStyle = 'rgba(150, 200, 180, ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.hot ? 'rgba(217, 252, 89, 0.85)' : 'rgba(190, 210, 200, 0.5)';
        ctx.fill();
      }
    }

    function frame() {
      var i, a, dx, dy, d2, d;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -20) a.x = w + 20;
        if (a.x > w + 20) a.x = -20;
        if (a.y < -20) a.y = h + 20;
        if (a.y > h + 20) a.y = -20;
        dx = a.x - px;
        dy = a.y - py;
        d2 = dx * dx + dy * dy;
        if (d2 < 24000) {
          d = Math.sqrt(d2) || 1;
          a.x += (dx / d) * 0.7;
          a.y += (dy / d) * 0.7;
        }
      }
      paint();
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (reduce || raf || !visible) return;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) { window.cancelAnimationFrame(raf); raf = null; }
    }

    window.addEventListener('resize', function () {
      window.clearTimeout(cv._t);
      cv._t = window.setTimeout(resize, 180);
    });

    cv.parentElement.addEventListener('pointermove', function (e) {
      var r = cv.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
    });
    cv.parentElement.addEventListener('pointerleave', function () { px = -9999; py = -9999; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.02 }).observe(cv);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    resize();
    start();
  }
})();
