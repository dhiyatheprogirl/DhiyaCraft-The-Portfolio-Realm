/* =========================================================
   DHIYACRAFT — script.js
   All interactivity: loading, nav, crafting, chests,
   achievements, portal, footer hotbar, XP orbs, console,
   toasts, and the hidden easter egg.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     DATA
     --------------------------------------------------------- */
  const SKILLS = [
    { name: 'Accountancy', emoji: '📊' },
    { name: 'Business Studies', emoji: '💼' },
    { name: 'HTML', emoji: '🧱' },
    { name: 'CSS', emoji: '🎨' },
    { name: 'JavaScript', emoji: '⚡' },
    { name: 'Python', emoji: '🐍' },
    { name: 'GitHub', emoji: '🐙' },
    { name: 'Leadership', emoji: '🛡️' },
    { name: 'Teamwork', emoji: '🤝' },
    { name: 'Violin', emoji: '🎻' },
  ];

  const PROJECTS = [
    {
      title: 'Personal Portfolio',
      emoji: '🧑\u200d💻',
      desc: 'A clean, personal site introducing who I am and what I build.',
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'Minecraft Portfolio',
      emoji: '🟩',
      desc: 'This very site — DhiyaCraft, a fully game-themed portfolio experience.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Animation'],
    },
    {
      title: 'Python Mini Programs',
      emoji: '🐍',
      desc: 'A collection of small Python programs exploring logic, loops, and problem solving.',
      tags: ['Python'],
    },
    {
      title: 'Business Presentation Projects',
      emoji: '📈',
      desc: 'Commerce class presentations on business studies and accountancy case studies.',
      tags: ['Business Studies', 'Accountancy'],
    },
  ];

  const ACHIEVEMENTS = [
    { icon: '🏃', title: 'Sports Competitor', desc: 'Participated in inter-school relay and Kho Kho competitions, strengthening teamwork and competitive spirit.' },
    { icon: '🎻', title: 'Melody Master', desc: 'Completed 6 years of professional violin training, building discipline and creativity.' },
    { icon: '🧱', title: 'Builder of Ideas', desc: 'Created personal web projects using HTML, CSS, JavaScript, and GitHub Pages.' },
    { icon: '📘', title: 'Commerce Explorer', desc: 'Currently pursuing Class 11 Commerce, developing skills in Accountancy and Business Studies.' },
  ];

  const HIDDEN_TOASTS = [
    { icon: '🌍', title: 'Achievement Unlocked!', sub: 'First Spawn' },
    { icon: '🔴', title: 'Achievement Unlocked!', sub: 'Redstone Engineer' },
    { icon: '⭐', title: 'Achievement Unlocked!', sub: 'XP Collector' },
    { icon: '🏗️', title: 'Achievement Unlocked!', sub: 'World Creator' },
  ];
  let toastPool = [...HIDDEN_TOASTS];

  /* ---------------------------------------------------------
     LOADING SCREEN
     --------------------------------------------------------- */
  (function loadingScreen() {
    const screen = document.getElementById('loading-screen');
    const fill = document.getElementById('load-bar-fill');
    const pct = document.getElementById('load-percent');
    const status = document.getElementById('load-status');
    const messages = ['Generating World...', 'Placing Blocks...', 'Spawning Mobs...', 'Loading Textures...', 'Almost There...'];
    let progress = 0;

    const tick = setInterval(() => {
      progress += Math.random() * 18 + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(tick);
        setTimeout(() => {
          screen.classList.add('hide');
          document.body.style.overflow = '';
        }, 250);
      }
      fill.style.width = progress + '%';
      pct.textContent = Math.floor(progress) + '%';
      status.textContent = messages[Math.min(messages.length - 1, Math.floor(progress / 22))];
    }, 190);

    document.body.style.overflow = 'hidden';
    setTimeout(() => { document.body.style.overflow = ''; }, 2200);
  })();

  /* ---------------------------------------------------------
     HERO PARTICLES
     --------------------------------------------------------- */
  (function heroParticles() {
    const layer = document.getElementById('hero-particles');
    const count = window.innerWidth < 600 ? 14 : 26;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
      p.style.animationDuration = (8 + Math.random() * 10) + 's';
      p.style.animationDelay = (Math.random() * 10) + 's';
      p.style.opacity = 0.3 + Math.random() * 0.5;
      layer.appendChild(p);
    }
  })();

  /* ---------------------------------------------------------
     PORTAL PARTICLES
     --------------------------------------------------------- */
  (function portalParticles() {
    const layer = document.getElementById('portal-particles');
    if (!layer) return;
    const count = 20;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'portal-spark';
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDuration = (2.5 + Math.random() * 3) + 's';
      s.style.animationDelay = (Math.random() * 4) + 's';
      layer.appendChild(s);
    }
  })();

  /* ---------------------------------------------------------
     SCROLL REVEAL
     --------------------------------------------------------- */
  (function scrollReveal() {
    const targets = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    targets.forEach((t) => io.observe(t));
  })();

  /* ---------------------------------------------------------
     SMOOTH SCROLL for nav / buttons
     --------------------------------------------------------- */
  function scrollToTarget(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  document.querySelectorAll('[data-target]').forEach((node) => {
    node.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToTarget(node.getAttribute('data-target'));
      closeInventory();
    });
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollToTarget(node.getAttribute('data-target'));
        closeInventory();
      }
    });
  });

  /* ---------------------------------------------------------
     INVENTORY TOGGLE
     --------------------------------------------------------- */
  const inventoryBar = document.getElementById('inventory-bar');
  const inventoryToggle = document.getElementById('inventory-toggle');
  let inventoryOpen = true;

  function openInventory() {
    inventoryOpen = true;
    inventoryBar.classList.remove('closed');
    inventoryToggle.setAttribute('aria-expanded', 'true');
  }
  function closeInventory() {
    if (window.innerWidth > 640) return; // keep open on desktop
    inventoryOpen = false;
    inventoryBar.classList.add('closed');
    inventoryToggle.setAttribute('aria-expanded', 'false');
  }
  function toggleInventory() {
    inventoryOpen ? closeInventory() : openInventory();
  }
  inventoryToggle.addEventListener('click', toggleInventory);
  if (window.innerWidth <= 640) closeInventory();

  /* ---------------------------------------------------------
     TOAST SYSTEM
     --------------------------------------------------------- */
  function showToast(icon, title, sub) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'mc-toast';
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-text">
        <span class="toast-title">${title}</span>
        <span class="toast-sub">${sub}</span>
      </span>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4200);
  }

  function showRandomHiddenToast() {
    if (toastPool.length === 0) toastPool = [...HIDDEN_TOASTS];
    const idx = Math.floor(Math.random() * toastPool.length);
    const t = toastPool.splice(idx, 1)[0];
    showToast(t.icon, t.title, t.sub);
  }

  // Trigger a hidden toast the first few times a visitor opens a chest / crafts a skill
  let hiddenToastBudget = 3;
  function maybeHiddenToast() {
    if (hiddenToastBudget > 0 && Math.random() < 0.5) {
      hiddenToastBudget--;
      setTimeout(showRandomHiddenToast, 500);
    }
  }

  /* ---------------------------------------------------------
     SKILLS — CRAFTING TABLE
     --------------------------------------------------------- */
  (function craftingTable() {
    const grid = document.getElementById('crafting-grid');
    const output = document.getElementById('crafting-output');
    const cardsWrap = document.getElementById('skill-cards');
    const hint = document.getElementById('craft-hint');

    // Build 3x3 grid slots, each holding one skill (10 skills > 9 slots, last one floats as extra)
    const gridSkills = SKILLS.slice(0, 9);
    gridSkills.forEach((skill, i) => {
      const slot = document.createElement('div');
      slot.className = 'craft-slot';
      slot.textContent = skill.emoji;
      slot.title = skill.name;
      slot.tabIndex = 0;
      slot.setAttribute('role', 'button');
      slot.setAttribute('aria-label', 'Craft ' + skill.name);
      slot.addEventListener('click', () => craft(skill, slot));
      slot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); craft(skill, slot); }
      });
      grid.appendChild(slot);
    });

    // Render all skill cards (locked state initially)
    const cardEls = {};
    SKILLS.forEach((skill) => {
      const card = document.createElement('div');
      card.className = 'skill-card';
      card.tabIndex = 0;
      card.innerHTML = `<span class="skill-emoji">${skill.emoji}</span><span class="skill-name">${skill.name}</span>`;
      card.addEventListener('click', () => craft(skill, null));
      cardsWrap.appendChild(card);
      cardEls[skill.name] = card;
    });

    function craft(skill, slotEl) {
      if (slotEl) {
        slotEl.classList.remove('filled');
        void slotEl.offsetWidth;
        slotEl.classList.add('filled');
      }
      output.innerHTML = `<span>${skill.emoji}</span>`;
      output.classList.remove('glow');
      void output.offsetWidth;
      output.classList.add('glow');
      hint.textContent = `Crafted: ${skill.name}!`;

      const card = cardEls[skill.name];
      card.classList.add('crafted');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      maybeHiddenToast();
      addXP(3);
    }
  })();

  /* ---------------------------------------------------------
     PROJECTS — CHESTS
     --------------------------------------------------------- */
  (function chests() {
    const wrap = document.getElementById('chest-grid');
    PROJECTS.forEach((proj) => {
      const card = document.createElement('div');
      card.className = 'chest-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-expanded', 'false');
      card.innerHTML = `
        <span class="chest-visual">📦</span>
        <span class="chest-pop">✨</span>
        <span class="chest-title">${proj.title}</span>
        <div class="chest-detail">
          <p class="chest-desc">${proj.desc}</p>
          <div class="chest-stack">${proj.tags.map(t => `<span class="chest-tag">${t}</span>`).join('')}</div>
        </div>
      `;
      function toggle() {
        const isOpen = card.classList.toggle('open');
        card.setAttribute('aria-expanded', String(isOpen));
        card.querySelector('.chest-visual').textContent = isOpen ? '🗃️' : '📦';
        if (isOpen) { maybeHiddenToast(); addXP(2); }
      }
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      wrap.appendChild(card);
    });
  })();

  /* ---------------------------------------------------------
     ACHIEVEMENTS
     --------------------------------------------------------- */
  (function achievements() {
    const wrap = document.getElementById('advancement-grid');
    ACHIEVEMENTS.forEach((a, i) => {
      const card = document.createElement('div');
      card.className = 'advancement-card';
      card.setAttribute('data-reveal', '');
      card.style.transitionDelay = (i * 0.08) + 's';
      card.innerHTML = `
        <span class="adv-icon">${a.icon}</span>
        <span>
          <span class="adv-title">${a.title}</span>
          <span class="adv-desc">${a.desc}</span>
        </span>
      `;
      wrap.appendChild(card);
    });
    // Re-observe newly added reveal nodes
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    wrap.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  })();

  /* ---------------------------------------------------------
     CONTACT — COPY EMAIL
     --------------------------------------------------------- */
  (function copyEmail() {
    const btn = document.getElementById('copy-email-btn');
    const email = 'dhiyatheprogirl@gmail.com';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast('📋', 'Copied!', 'Email address copied to clipboard');
    });
  })();

  /* ---------------------------------------------------------
     FOOTER — HOTBAR (hearts, hunger, slots, xp)
     --------------------------------------------------------- */
  const xpFill = document.getElementById('xp-fill');
  const levelBadge = document.getElementById('xp-level-badge');
  let level = 17;
  let xp = 30; // starting fill %

  (function footerHotbar() {
    const hearts = document.getElementById('hearts-row');
    const hunger = document.getElementById('hunger-row');
    const slots = document.getElementById('hotbar-row');
    for (let i = 0; i < 10; i++) hearts.innerHTML += '❤️';
    for (let i = 0; i < 10; i++) hunger.innerHTML += '🍗';
    const slotIcons = ['⚔️', '📖', '💚', '🧰', '🏆', '🧭', '🎻', '🐍', '🤝', '📊'];
    slotIcons.forEach((icon) => {
      const s = document.createElement('div');
      s.className = 'hotbar-slot';
      s.textContent = icon;
      slots.appendChild(s);
    });
    xpFill.style.width = xp + '%';
    levelBadge.textContent = level;
    document.getElementById('footer-year').textContent = new Date().getFullYear();

    // XP bar gradually fills as user scrolls through the page
    window.addEventListener('scroll', () => {
      const scrollPct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const target = Math.min(95, 30 + scrollPct * 65);
      if (target > xp) { xp = target; xpFill.style.width = xp + '%'; }
    }, { passive: true });
  })();

  /* ---------------------------------------------------------
     LEVEL UP BANNER
     --------------------------------------------------------- */
  const levelUpBanner = document.createElement('div');
  levelUpBanner.id = 'level-up-banner';
  levelUpBanner.textContent = 'Level Up!';
  document.body.appendChild(levelUpBanner);

  function addXP(amount) {
    xp += amount;
    if (xp >= 100) {
      xp = 100;
      xpFill.style.width = '100%';
      level += 1;
      levelBadge.textContent = level;
      levelUpBanner.classList.add('show');
      showToast('⬆️', 'Level Up!', `You reached Level ${level}`);
      setTimeout(() => {
        levelUpBanner.classList.remove('show');
        xp = 20;
        xpFill.style.width = xp + '%';
      }, 1800);
    } else {
      xpFill.style.width = xp + '%';
    }
  }

  /* ---------------------------------------------------------
     XP ORBS — float across screen, click to gain XP
     --------------------------------------------------------- */
  (function xpOrbs() {
    const layer = document.getElementById('xp-orb-layer');

    function spawnOrb() {
      const orb = document.createElement('div');
      orb.className = 'xp-orb';
      const startX = Math.random() * (window.innerWidth - 20);
      orb.style.left = startX + 'px';
      orb.style.top = (window.innerHeight - 20) + 'px';
      orb.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      const duration = 5 + Math.random() * 3;
      orb.style.animationDuration = duration + 's';

      orb.addEventListener('click', () => {
        addXP(6);
        showToast('✨', 'XP Collected!', '+6 XP');
        orb.remove();
      });

      layer.appendChild(orb);
      setTimeout(() => orb.remove(), duration * 1000 + 200);
    }

    setInterval(() => {
      if (document.visibilityState === 'visible') spawnOrb();
    }, 4500);
    setTimeout(spawnOrb, 3000);
  })();

  /* ---------------------------------------------------------
     COMMAND CONSOLE (press "/")
     --------------------------------------------------------- */
  (function commandConsole() {
    const consoleEl = document.getElementById('command-console');
    const input = document.getElementById('console-input');
    const output = document.getElementById('console-output');

    const RESPONSES = {
      '/help': 'Available commands: /help, /about, /skills, /xp, /gamemode creative',
      '/about': 'Dhiya Umapathy — Level 17 Commerce student, violinist, and builder of ideas from Chennai.',
      '/skills': 'Accountancy, Business Studies, HTML, CSS, JavaScript, Python, GitHub, Leadership, Teamwork, Violin.',
      '/xp': () => `Current XP: ${Math.floor(xp)}% toward Level ${level + 1}.`,
      '/gamemode creative': 'Gamemode set to Creative. Fly around and explore freely!',
    };

    function openConsole() {
      consoleEl.classList.remove('hidden');
      input.value = '';
      setTimeout(() => input.focus(), 10);
    }
    function closeConsole() {
      consoleEl.classList.add('hidden');
    }

    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;

      if (e.key === '/' && !typing) {
        e.preventDefault();
        openConsole();
      } else if (e.key === 'Escape' && !consoleEl.classList.contains('hidden')) {
        closeConsole();
      } else if ((e.key === 'm' || e.key === 'M') && !typing) {
        toggleInventory();
      }
    });

    consoleEl.addEventListener('click', (e) => {
      if (e.target === consoleEl) closeConsole();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const raw = input.value.trim();
        if (!raw) return;
        const cmd = raw.startsWith('/') ? raw : '/' + raw;

        const echo = document.createElement('p');
        echo.className = 'console-line cmd-echo';
        echo.textContent = '> ' + cmd;
        output.appendChild(echo);

        const responseEntry = RESPONSES[cmd.toLowerCase()];
        const responseText = typeof responseEntry === 'function' ? responseEntry() : responseEntry;

        const reply = document.createElement('p');
        reply.className = 'console-line';
        reply.textContent = responseText || `Unknown command: ${cmd}. Try /help.`;
        output.appendChild(reply);

        output.scrollTop = output.scrollHeight;
        input.value = '';
      }
    });
  })();

  /* ---------------------------------------------------------
     HIDDEN EASTER EGG — diamond block
     --------------------------------------------------------- */
  (function easterEgg() {
    const egg = document.createElement('button');
    egg.className = 'diamond-egg';
    egg.setAttribute('aria-label', 'A curious sparkle in the world');
    egg.title = '';

    // Hide it somewhere plausible but low-key: near the footer, offset randomly
    function placeEgg() {
      const footer = document.getElementById('hotbar-footer');
      const rect = footer.getBoundingClientRect();
      const top = window.scrollY + rect.top - 40 + Math.random() * 10;
      const side = Math.random() > 0.5 ? 'left' : 'right';
      egg.style.position = 'absolute';
      egg.style.top = top + 'px';
      if (side === 'left') {
        egg.style.left = (12 + Math.random() * 8) + 'px';
      } else {
        egg.style.right = (12 + Math.random() * 8) + 'px';
      }
      document.body.appendChild(egg);
      document.body.style.position = document.body.style.position || 'relative';
    }
    placeEgg();

    const card = document.createElement('div');
    card.className = 'easter-card';
    card.innerHTML = `
      <strong>Achievement Unlocked: Curious Explorer!</strong>
      <p>Thanks for exploring DhiyaCraft! Keep mining for hidden secrets.</p>
    `;
    document.body.appendChild(card);

    let opened = false;
    function trigger() {
      if (opened) return;
      opened = true;
      egg.style.transform = 'scale(0)';
      egg.style.transition = 'transform 0.3s var(--ease-mc)';
      showToast('💎', 'Achievement Unlocked!', 'Curious Explorer');
      addXP(10);
      setTimeout(() => {
        card.classList.add('show');
      }, 350);
      setTimeout(() => card.classList.remove('show'), 6500);
      setTimeout(() => egg.remove(), 400);
    }
    egg.addEventListener('click', trigger);
  })();

});
