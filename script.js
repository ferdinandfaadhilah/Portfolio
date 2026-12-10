/* =========================================================
   FERDINAND FAADHILAH — PORTFOLIO SCRIPT (FINAL)
   ========================================================= */
'use strict';

const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const esc = (str) => String(str)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const EXT_ICON = '<svg><use href="#ext"/></svg>';

const SKILL_ICONS = {
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6 3 12l5 6"/><path d="M16 6l5 6-5 6"/><path d="M13 4l-2 16"/></svg>',
  network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="5" cy="12" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7 11.2 16.8 6.8M7 12.8l9.8 4.4"/></svg>',
  creative: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1L20 7l-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/></svg>',
  productivity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/></svg>'
};

const SOCIAL_ICONS = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none"/></svg>'
};

const SOFTWARE_LOGOS = {
  'VS Code': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6 9 12l6 6"/><path d="M9 6l6 6-6 6"/></svg>',
  'Antigravity': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M5 9l7-7 7 7M5 15l7 7 7-7"/></svg>',
  'Figma': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4zm0-10h4V4H8C5.8 4 4 5.8 4 8s1.8 4 4 4zm8-10H8v6h8c2.2 0 4-1.8 4-4s-1.8-4-4-4zm0 8h-4v6h4c2.2 0 4-1.8 4-4s-1.8-4-4-4z"/></svg>',
  'Canva': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/><circle cx="12" cy="12" r="4"/></svg>',
  'Photoshop': '<span class="text-logo">Ps</span>',
  'Illustrator': '<span class="text-logo">Ai</span>',
  'Node.js': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M12 12l9-5M12 12v10M12 12L3 7"/></svg>',
  'Express.js': '<span class="text-logo">Ex</span>',
  'CapCut': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v18M18 3v18M6 12h12"/></svg>',
  'Filmora': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M12 4v16M17 4v16"/></svg>'
};

async function loadData() {
  const res = await fetch('data.json');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

function renderAll(data) {
  renderHero(data);
  renderSoftware(data);
  renderAbout(data);
  renderSkills(data);
  renderProjects(data);
  renderJourney(data);
  renderContact(data);
  renderFooterSocial(data);
}

function renderHero(data) {
  const p = data.profile;
  if (p.photo) {
    const img = $('#profileImg');
    img.addEventListener('load',  () => { img.hidden = false; });
    img.addEventListener('error', () => { img.hidden = true;  });
    img.src = p.photo;
  }
}

function renderSoftware(data) {
  const tools = (data.tools || []).slice(0, 10);
  const items = tools.map(t => {
    const logo = SOFTWARE_LOGOS[t] || '<span class="text-logo">' + esc(t.slice(0, 2)) + '</span>';
    return `<span class="software-item"><span class="sw-logo">${logo}</span><span>${esc(t)}</span></span>`;
  }).join('');
  $('#softwareTrack').innerHTML = items + items;
}

function renderAbout(data) {
  $('#aboutHeading').textContent = data.about.heading;
  $('#aboutDesc').textContent    = data.about.description;
  if (data.about.image) {
    const img = $('#aboutImg');
    const ph  = $('#aboutPlaceholder');
    img.addEventListener('load',  () => { img.hidden = false; ph.style.display = 'none'; });
    img.addEventListener('error', () => { img.hidden = true;  ph.style.display = '';     });
    img.src = data.about.image;
  }
  $('#aboutInfo').innerHTML = data.about.info.map(i => `
    <div class="info-card">
      <span class="label">${esc(i.label)}</span>
      <div class="value">${esc(i.value)}</div>
    </div>`).join('');
}

function renderSkills(data) {
  $('#skillsGrid').innerHTML = data.skills.map((s, i) => `
    <article class="skill-card reveal" style="--rd:${i * 100}ms">
      <div class="skill-icon">${SKILL_ICONS[s.icon] || SKILL_ICONS.code}</div>
      <h3>${esc(s.category)}</h3>
      <p>${esc(s.description)}</p>
      <div class="skill-chips">
        ${s.items.map(it => `<span class="chip">${esc(it)}</span>`).join('')}
      </div>
    </article>`).join('');
}

function renderProjects(data) {
  $('#projectsGrid').innerHTML = data.projects.map((pr, i) => {
    const initials = pr.title.slice(0, 2).toUpperCase();
    const statusClass = pr.statusType === 'completed' ? 'status--completed'
                      : pr.statusType === 'concept'   ? 'status--concept'
                      : 'status--progress';
    const cta = pr.link
      ? `<a class="project-cta" href="${esc(pr.link)}" target="_blank" rel="noopener noreferrer" data-index="${i}">View Project ${EXT_ICON}</a>`
      : `<button class="project-cta" type="button" data-index="${i}">View Project ${EXT_ICON}</button>`;
    const preview = pr.image
      ? `<img src="${esc(pr.image)}" alt="Preview of ${esc(pr.title)}">`
      : `<span class="initials">${esc(initials)}</span><svg class="burst burst-sm"><use href="#burst"/></svg>`;
    return `
    <article class="project-card reveal" style="--rd:${i * 100}ms" data-index="${i}" tabindex="-1">
      <div class="project-preview">${preview}</div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-category">${esc(pr.category)}</span>
          <span class="status ${statusClass}">${esc(pr.status)}</span>
        </div>
        <h3>${esc(pr.title)}</h3>
        <p>${esc(pr.description)}</p>
        ${cta}
      </div>
    </article>`;
  }).join('');

  $('#projectsGrid').addEventListener('click', (e) => {
    const cta = e.target.closest('.project-cta');
    if (cta && cta.tagName === 'A') return;
    const card = e.target.closest('.project-card');
    if (!card) return;
    const project = data.projects[Number(card.dataset.index)];
    if (project.link) {
      window.open(project.link, '_blank', 'noopener');
    } else {
      openModal(project.modalTitle, project.modalMessage, cta || card);
    }
  });
}

function renderJourney(data) {
  $('#timeline').innerHTML = data.journey.map((j, i) => `
    <div class="timeline-item reveal" style="--rd:${i * 100}ms">
      <span class="timeline-dot">${esc(j.step)}</span>
      <h3>${esc(j.title)}</h3>
      <p>${esc(j.description)}</p>
    </div>`).join('');
}

function renderContact(data) {
  const c = data.contact;
  const links = [
    { icon: 'github', label: 'GitHub', value: 'github.com/ferdinandfaadhilah', href: c.github, external: true },
    { icon: 'mail',   label: 'Email',  value: c.email, href: 'mailto:' + c.email }
  ];
  if (c.instagram) {
    links.push({ icon: 'instagram', label: 'Instagram', value: c.instagram.replace(/^https?:\/\/(www\.)?/, ''), href: c.instagram, external: true });
  }
  $('#contactLinks').innerHTML = links.map(l => `
    <a class="contact-link" href="${esc(l.href)}" ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
      ${SOCIAL_ICONS[l.icon]}
      <span><span class="c-label">${l.label}</span><span class="c-value">${esc(l.value)}</span></span>
    </a>`).join('');
  $('#contactHelloBtn').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(c.email);
  $('#contactHelloBtn').setAttribute('target', '_blank');
  $('#contactHelloBtn').setAttribute('rel', 'noopener noreferrer');
}

function renderFooterSocial(data) {
  const c = data.contact;
  const items = [
    { label: 'GitHub', href: c.github },
    { label: 'Email', href: 'mailto:' + c.email }
  ];
  if (c.instagram) items.push({ label: 'Instagram', href: c.instagram });
  $('#footerSocial').innerHTML = items.map(i =>
    `<a href="${esc(i.href)}" ${i.href.startsWith('mailto') ? '' : 'target="_blank" rel="noopener noreferrer"'}>${i.label}</a>`
  ).join('');
}

let lastFocused = null;
function openModal(title, message, trigger) {
  const overlay = $('#projectModal');
  lastFocused = trigger || document.activeElement;
  $('#modalTitle').textContent   = title;
  $('#modalMessage').textContent = message;
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add('open'));
  document.body.classList.add('modal-open');
  $('#modalGotIt').focus();
}
function closeModal() {
  const overlay = $('#projectModal');
  overlay.classList.remove('open');
  document.body.classList.remove('modal-open');
  setTimeout(() => { overlay.hidden = true; }, 300);
  if (lastFocused) lastFocused.focus();
}
function setupModal() {
  const overlay = $('#projectModal');
  $('#modalClose').addEventListener('click', closeModal);
  $('#modalGotIt').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });
}

function setupNavbar() {
  const toggle = $('#navToggle');
  const menu   = $('#navMenu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('.nav-link, .footer-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = $(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
  const sections = ['home', 'about', 'skills', 'projects', 'contact']
    .map(id => document.getElementById(id));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.nav-link').forEach(l =>
          l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => s && spy.observe(s));
  const navbar = $('#navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });
}

function setupReveal() {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
}

function setupHeroEntrance() {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.body.classList.add('hero-ready')));
}

function setupBackToTop() {
  const btn = $('#backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function setYear() { $('#year').textContent = new Date().getFullYear(); }

function showDataError(err) {
  console.warn('Gagal memuat data.json:', err.message);
  const notice = document.createElement('div');
  notice.className = 'data-error';
  notice.innerHTML = '⚠ Could not load <strong>data.json</strong>. Please run this site with a local server (e.g., VS Code <em>Live Server</em>).';
  $('.hero-center').prepend(notice);
}

/* =========================================================
   SPOTLIGHT MOUSE FOLLOWER (Interactive Section)
   ========================================================= */
function setupSpotlight() {
  const section = document.getElementById('spotlight');
  if (!section) return;

  const updateSpotlight = (e) => {
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    section.style.setProperty('--mouse-x', `${x}px`);
    section.style.setProperty('--mouse-y', `${y}px`);
  };

  section.addEventListener('mousemove', updateSpotlight);
  section.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    updateSpotlight(touch);
  }, { passive: true });
}

/* =========================================================
   INTERACTIVE TERMINAL (CLI)
   ========================================================= */
function setupTerminal() {
  const input = document.getElementById('terminalInput');
  const output = document.getElementById('terminalOutput');
  const body = document.getElementById('terminalBody');
  const quickBtns = document.querySelectorAll('.terminal-quick-actions button');

  if (!input || !output) return;

  // Data commands
  const commands = {
    help: () => `Available commands:
  <span class="cmd">whoami</span>    - Learn about Ferdinand
  <span class="cmd">skills</span>    - View technical skills
  <span class="cmd">projects</span>  - See featured projects
  <span class="cmd">contact</span>   - Get in touch
  <span class="cmd">clear</span>     - Clear terminal screen
  <span class="cmd">sudo</span>      - Try it ;)` ,
    
    whoami: () => `Hi! I'm <span class="success">Ferdinand Faadhilah</span>.
A student at SMK TI BAZMA majoring in SIJA.
I'm a passionate Web Development Learner focusing on Frontend, JavaScript, and Node.js.
I love building practical projects to solve real-world problems.`,
    
    skills: () => `Technical Stack:
  <span class="cmd">Frontend:</span>  HTML, CSS, JavaScript
  <span class="cmd">Backend:</span>   Node.js, Express.js
  <span class="cmd">Tools:</span>     VS Code, Git, GitHub, Figma
  <span class="cmd">Design:</span>    Canva, Photoshop, Illustrator`,
    
    projects: () => `Featured Projects:
  1. <span class="success">ExploreID</span> - Digital platform for Indonesian tourism. [Completed]
  2. <span class="cmd">RUANGSISWA</span> - Student digital workspace. [In Progress]
  3. <span class="cmd">UPVANE</span> - Local clothing brand concept. [Concept Stage]
  Type 'contact' to collaborate on these!`,
    
    contact: () => `Let's connect!
  <span class="cmd">GitHub:</span>    github.com/ferdinandfaadhilah
  <span class="cmd">Email:</span>     ferdnndfaadhilah@gmail.com
  <span class="cmd">Instagram:</span> instagram.com/ferdinnd.fdhlh/`,
    
    clear: () => { output.innerHTML = ''; return ''; },
    
    sudo: () => `<span class="err">Error: Permission denied. You are not an admin. Nice try though! 😎</span>`
  };

  function printToTerminal(text, isCommand = false) {
    const line = document.createElement('div');
    if (isCommand) {
      line.innerHTML = `<span class="prompt">ferdinand@portfolio:~$</span> ${text}`;
    } else {
      line.innerHTML = text;
    }
    output.appendChild(line);
    body.scrollTop = body.scrollHeight;
  }

  function processCommand(cmd) {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    printToTerminal(cleanCmd, true);

    if (commands[cleanCmd]) {
      const result = commands[cleanCmd]();
      if (result) printToTerminal(result);
    } else {
      printToTerminal(`<span class="err">Command not found: ${cleanCmd}. Type 'help' for available commands.</span>`);
    }
  }

  // Event Listeners
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      processCommand(input.value);
      input.value = '';
    }
  });

  // Keep focus on input when clicking terminal
  body.addEventListener('click', () => input.focus());

  // Quick action buttons
  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      input.value = cmd;
      processCommand(cmd);
      input.value = '';
      input.focus();
    });
  });

  input.focus();
}
/* =========================================================
   INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', async () => {
  setYear();
  setupNavbar();
  setupModal();
  setupBackToTop();
  setupSpotlight();
  setupTerminal();
  try {
    const data = await loadData();
    renderAll(data);
  } catch (err) {
    showDataError(err);
  }
  setupHeroEntrance();
  setupReveal();
});