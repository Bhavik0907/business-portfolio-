/* ═══════════════════════════════════════════════════════════
   LMC TECH CREW — SCRIPT.JS
   Loading, Navigation, Animations, Canvas BG, Contact Form
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── LOADER ────────────────────────────────────────────────
  const loader = document.getElementById('loader');
  const loaderProgress = document.getElementById('loaderProgress');
  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      setTimeout(() => loader.classList.add('hidden'), 400);
    }
    loaderProgress.style.width = progress + '%';
  }, 200);

  // ── CUSTOM CURSOR ─────────────────────────────────────────
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function cursorLoop() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      dot.style.left = mx - 3 + 'px';
      dot.style.top = my - 3 + 'px';
      ring.style.left = rx - 18 + 'px';
      ring.style.top = ry - 18 + 'px';
      requestAnimationFrame(cursorLoop);
    })();
    document.querySelectorAll('a, button, .btn, .project-card, .member-card, .ibm-course-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width = '52px';
        ring.style.height = '52px';
        ring.style.borderColor = 'rgba(108,92,231,.8)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width = '36px';
        ring.style.height = '36px';
        ring.style.borderColor = 'rgba(108,92,231,.5)';
      });
    });
  }

  // ── CANVAS BACKGROUND ─────────────────────────────────────
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.r = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(108,92,231,${this.alpha})`;
        ctx.fill();
      }
    }

    const count = Math.min(80, Math.floor(w * h / 15000));
    for (let i = 0; i < count; i++) particles.push(new Particle());

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(108,92,231,${0.06 * (1 - d / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    (function animate() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => { p.update(); p.draw(); });
      drawLines();
      requestAnimationFrame(animate);
    })();
  }

  // ── NAVBAR ────────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    navAnchors.forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ── ACTIVE NAV LINK ON SCROLL ─────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  function setActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          navAnchors.forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }
  window.addEventListener('scroll', setActiveNav);

  // ── REVEAL ON SCROLL ──────────────────────────────────────
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-in, .reveal-up').forEach(el => {
    revealObserver.observe(el);
  });

  // ── STAT COUNTER ──────────────────────────────────────────
  const statNums = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = target > 100 ? 2000 : 1200;
        const start = performance.now();
        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = target;
        }
        requestAnimationFrame(tick);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statObserver.observe(el));

  // ── CONTACT FORM ──────────────────────────────────────────
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('cfFeedback');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('cfName').value.trim();
      const email = document.getElementById('cfEmail').value.trim();
      const subject = document.getElementById('cfSubject').value.trim();
      const message = document.getElementById('cfMessage').value.trim();

      if (!name || !email || !subject || !message) {
        feedback.className = 'form-feedback error';
        feedback.textContent = 'Please fill in all fields.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.className = 'form-feedback error';
        feedback.textContent = 'Please enter a valid email address.';
        return;
      }

      // Simulate send
      const btnText = document.getElementById('cfBtnText');
      btnText.textContent = 'Sending...';
      setTimeout(() => {
        feedback.className = 'form-feedback success';
        feedback.textContent = '✓ Message sent successfully! We\'ll get back to you soon.';
        btnText.textContent = 'Send Message';
        form.reset();
      }, 1500);
    });
  }

  // ── SMOOTH ANCHOR SCROLL ──────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── PROFILE TABS ──────────────────────────────────────────
  const profileTabs = document.getElementById('profileTabs');
  if (profileTabs) {
    const tabs = profileTabs.querySelectorAll('.profile-tab');
    const contents = document.querySelectorAll('.profile-content');

    function activateTab(tabName) {
      // Switch tabs
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
      // Switch content
      contents.forEach(c => c.classList.toggle('active', c.id === 'tab-' + tabName));

      // Animate skill bars in the newly active content
      const activeContent = document.getElementById('tab-' + tabName);
      if (activeContent) {
        // Trigger animate-in for child elements
        activeContent.querySelectorAll('.animate-in').forEach(el => {
          el.classList.remove('visible');
          // Force reflow
          void el.offsetWidth;
          el.classList.add('visible');
        });
        // Animate skill fill bars
        activeContent.querySelectorAll('.pskill-fill').forEach(fill => {
          const w = fill.style.getPropertyValue('--w') || '0%';
          fill.style.setProperty('--w', '0%');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              fill.style.setProperty('--w', w);
            });
          });
        });
      }
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => activateTab(tab.dataset.tab));
    });

    // Activate first tab on load
    const firstActive = profileTabs.querySelector('.profile-tab.active');
    if (firstActive) activateTab(firstActive.dataset.tab);
  }

  // ── PROFILE SECTION SCROLL REVEAL ─────────────────────────
  // Observe profile-content panels separately since they're hidden by default
  const profilePanelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.animate-in').forEach(el => {
          el.classList.add('visible');
        });
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.profile-content').forEach(content => {
    profilePanelObserver.observe(content);
  });

})();
