/* ─── CONTENT DEFAULTS ────────────────────────────────────────
   The admin panel at admin.html saves to localStorage.
   These defaults are used only when no admin data exists yet.
──────────────────────────────────────────────────────────────── */
const LS = {
  profile:   'portfolio_profile',
  skills:    'portfolio_skills',
  projects:  'portfolio_projects',
  socials:   'portfolio_socials',
  building:  'portfolio_building',
  blog:      'portfolio_blog',
};

function loadData(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}

/* ─── SOCIAL SVG MAP ──────────────────────────────────────────
   Admin panel stores name + URL; we map name → icon here.
──────────────────────────────────────────────────────────────── */
const SOCIAL_ICONS = {
  'github':     `<svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  'linkedin':   `<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  'twitter':    `<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  'x':          `<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  'default':    `<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
};

function getSocialIcon(name) {
  const key = name.toLowerCase().replace(/[\s/]+/g, '');
  for (const [k, svg] of Object.entries(SOCIAL_ICONS)) {
    if (key.includes(k)) return svg;
  }
  return SOCIAL_ICONS.default;
}

/* ─── DEFAULTS ────────────────────────────────────────────────── */
const DEFAULT_PROFILE = {
  name:    'Your Name',
  role:    'Full-Stack Developer',
  tagline: 'I build things for the web — clean, fast, and purposeful.',
  bio1:    "I'm a passionate developer based in [Your City]. I love turning complex problems into simple, beautiful, and intuitive solutions.",
  bio2:    'I care deeply about clean architecture, performance, and shipping things that actually work.',
  h1:      '[Your University / Bootcamp]',
  h2:      '[Your current role or status]',
  h3:      'Open to opportunities',
  email:   'your@email.com',
};

const DEFAULT_SKILLS = [
  {
    category: 'Languages',
    items: [
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'Python',     icon: 'devicon-python-plain colored' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
      { name: 'HTML5',      icon: 'devicon-html5-plain colored' },
      { name: 'CSS3',       icon: 'devicon-css3-plain colored' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      { name: 'React',   icon: 'devicon-react-original colored' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
      { name: 'Express', icon: 'devicon-express-original' },
      { name: 'Next.js', icon: 'devicon-nextjs-plain' },
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      { name: 'Git',        icon: 'devicon-git-plain colored' },
      { name: 'GitHub',     icon: 'devicon-github-original' },
      { name: 'Docker',     icon: 'devicon-docker-plain colored' },
      { name: 'VS Code',    icon: 'devicon-vscode-plain colored' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
    ],
  },
];

const DEFAULT_PROJECTS = [
  {
    title: 'Project One',
    description: 'A short description of what this project does and the problem it solves. Keep it concise — two or three sentences max.',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: 'assets/project1.png',
    github: 'https://github.com/yourusername/project-one',
    live: 'https://project-one.vercel.app',
  },
  {
    title: 'Project Two',
    description: 'Another project description. Highlight what makes it interesting — the tech challenge, the scale, or the outcome.',
    tags: ['Python', 'FastAPI', 'PostgreSQL'],
    image: 'assets/project2.png',
    github: 'https://github.com/yourusername/project-two',
    live: '',
  },
  {
    title: 'Project Three',
    description: "Third project. Replace placeholder text with your actual project info once you're ready.",
    tags: ['Next.js', 'Tailwind', 'Supabase'],
    image: 'assets/project3.png',
    github: 'https://github.com/yourusername/project-three',
    live: 'https://project-three.vercel.app',
  },
];

const DEFAULT_SOCIALS = [
  { name: 'GitHub',      url: 'https://github.com/yourusername' },
  { name: 'LinkedIn',    url: 'https://linkedin.com/in/yourusername' },
  { name: 'Twitter / X', url: 'https://twitter.com/yourusername' },
];

const DEFAULT_BUILDING = {
  show:        true,
  title:       'Portfolio Website',
  description: 'Building my personal portfolio with a hidden admin panel, live content editing, and smooth animations.',
  status:      'In Progress',
  tags:        ['HTML', 'CSS', 'JavaScript'],
  link:        '',
};

const DEFAULT_BLOG = [];

/* ─── PROFILE HYDRATION ───────────────────────────────────────── */
function hydrateProfile() {
  const p = loadData(LS.profile, DEFAULT_PROFILE);

  const name    = p.name    || DEFAULT_PROFILE.name;
  const role    = p.role    || DEFAULT_PROFILE.role;
  const tagline = p.tagline || DEFAULT_PROFILE.tagline;
  const email   = p.email   || DEFAULT_PROFILE.email;

  /* navbar logo */
  const logo = document.querySelector('.navbar__logo');
  if (logo) logo.innerHTML = name + '<span class="accent">.</span>';

  /* hero */
  const heroName = document.querySelector('.hero__name');
  if (heroName) heroName.innerHTML = name + '<span class="accent">.</span>';

  const heroRole = document.querySelector('.hero__role');
  if (heroRole) heroRole.innerHTML = `<span class="mono">&lt;</span> ${role} <span class="mono">/&gt;</span>`;

  const heroTagline = document.querySelector('.hero__tagline');
  if (heroTagline) heroTagline.textContent = tagline;

  /* about */
  const bio1El = document.getElementById('about-bio1');
  if (bio1El) bio1El.textContent = p.bio1 || DEFAULT_PROFILE.bio1;

  const bio2El = document.getElementById('about-bio2');
  if (bio2El) bio2El.textContent = p.bio2 || DEFAULT_PROFILE.bio2;

  const h1El = document.getElementById('about-h1');
  if (h1El) h1El.textContent = p.h1 || DEFAULT_PROFILE.h1;

  const h2El = document.getElementById('about-h2');
  if (h2El) h2El.textContent = p.h2 || DEFAULT_PROFILE.h2;

  const h3El = document.getElementById('about-h3');
  if (h3El) h3El.textContent = p.h3 || DEFAULT_PROFILE.h3;

  /* contact email */
  const emailEl = document.querySelector('.contact__email');
  if (emailEl) {
    emailEl.textContent = email;
    emailEl.href = `mailto:${email}`;
  }

  /* page title */
  document.title = `Portfolio | ${name}`;
}

/* ─── RENDERERS ───────────────────────────────────────────────── */
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  const skills = loadData(LS.skills, DEFAULT_SKILLS);

  grid.innerHTML = skills.map(group => `
    <div class="skill-group reveal">
      <p class="skill-group__label">${group.category}</p>
      <div class="skill-group__items">
        ${group.items.map(s => `
          <span class="skill-badge">
            <i class="${s.icon}"></i>
            ${s.name}
          </span>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function thumbPlaceholder() {
  return `
    <div class="project-card__thumb-placeholder">
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
    </div>
  `;
}

function projectThumbUrl(p) {
  const target = p.live || p.github || '';
  if (!target) return null;
  return `https://image.thum.io/get/width/1280/crop/720/noanimate/${target}`;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const projects = loadData(LS.projects, DEFAULT_PROJECTS);

  grid.innerHTML = projects.map(p => {
    const thumb = projectThumbUrl(p);
    return `
    <article class="project-card reveal">
      <div class="project-card__thumb">
        ${thumb
          ? `<div class="project-card__thumb-skeleton" aria-hidden="true"></div>
             <img
               src="${thumb}"
               alt="${p.title} preview"
               loading="lazy"
               class="project-card__thumb-img"
               onload="this.classList.add('loaded');this.previousElementSibling.style.display='none'"
               onerror="this.style.display='none';this.previousElementSibling.style.display='none'"
             />`
          : thumbPlaceholder()}
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.description}</p>
        <div class="project-card__tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-card__links">
          ${p.github ? `
            <a href="${p.github}" class="project-link" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
              GitHub
            </a>
          ` : ''}
          ${p.live ? `
            <a href="${p.live}" class="project-link" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              Live Demo
            </a>
          ` : ''}
        </div>
      </div>
    </article>
  `;
  }).join('');
}

function renderSocials() {
  const el = document.getElementById('contactSocials');
  if (!el) return;
  const socials = loadData(LS.socials, DEFAULT_SOCIALS);

  el.innerHTML = socials.map(s => `
    <a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer">
      ${getSocialIcon(s.name)}
      ${s.name}
    </a>
  `).join('');
}

/* ─── SCROLL REVEAL ───────────────────────────────────────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ─── ACTIVE NAV HIGHLIGHT ────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => io.observe(s));
}

/* ─── MOBILE NAV ──────────────────────────────────────────────── */
function initMobileNav() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ─── CURRENTLY BUILDING ─────────────────────────────────────── */
function renderBuilding() {
  const el = document.getElementById('buildingCard');
  if (!el) return;
  const d = loadData(LS.building, DEFAULT_BUILDING);
  if (!d || d.show === false) { el.closest('.building')?.classList.add('hidden'); return; }

  el.innerHTML = `
    <div class="building-card reveal">
      <div class="building-card__left">
        <span class="building-card__live"><span class="live-dot"></span> Live build</span>
        <h3 class="building-card__title">${d.title}</h3>
        <p class="building-card__desc">${d.description}</p>
        <div class="building-card__tags">
          ${(d.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        ${d.link ? `
          <a href="${d.link}" target="_blank" rel="noopener noreferrer" class="building-card__link">
            View repo
            <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>` : ''}
      </div>
      <div class="building-card__right">
        <span class="building-card__status-label">Status</span>
        <span class="building-card__status-badge">${d.status}</span>
      </div>
    </div>
  `;
}

/* ─── BLOG / DEVLOG ───────────────────────────────────────────── */
function readTime(text) {
  const words = (text || '').trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200)) + ' min read';
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch { return iso; }
}

function renderMarkdown(text) {
  return (text || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,     '<em>$1</em>')
    .replace(/`(.+?)`/g,       '<code>$1</code>')
    .split(/\n\n+/)
    .map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`)
    .join('');
}

function renderBlog() {
  const grid  = document.getElementById('blogGrid');
  const empty = document.getElementById('blogEmpty');
  if (!grid) return;

  const posts = (loadData(LS.blog, DEFAULT_BLOG) || [])
    .filter(p => p.published)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!posts.length) {
    grid.innerHTML = '';
    empty?.classList.remove('hidden');
    return;
  }

  empty?.classList.add('hidden');
  grid.innerHTML = posts.map(p => `
    <article class="blog-card reveal" data-post-id="${p.id}" tabindex="0" role="button" aria-label="Read: ${p.title}">
      <div class="blog-card__meta">
        <span class="blog-card__date">${formatDate(p.date)}</span>
        <span class="blog-card__read-time">${readTime(p.content)}</span>
      </div>
      <h3 class="blog-card__title">${p.title}</h3>
      <p class="blog-card__excerpt">${(p.content || '').replace(/\*\*|__|\*|_|`/g, '').slice(0, 180)}…</p>
      <div class="blog-card__tags">
        ${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="blog-card__footer">
        Read post
        <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.blog-card').forEach(card => {
    const open = () => openBlogModal(+card.dataset.postId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });
}

/* ─── BLOG MODAL ──────────────────────────────────────────────── */
function openBlogModal(id) {
  const posts   = loadData(LS.blog, DEFAULT_BLOG) || [];
  const post    = posts.find(p => p.id === id);
  if (!post) return;

  const overlay = document.getElementById('blogModal');
  const content = document.getElementById('blogModalContent');
  if (!overlay || !content) return;

  content.innerHTML = `
    <p class="blog-modal__label">Devlog</p>
    <h2 class="blog-modal__title">${post.title}</h2>
    <div class="blog-modal__meta">
      <span class="blog-modal__date">${formatDate(post.date)}</span>
      <span class="blog-modal__read-time">${readTime(post.content)}</span>
      <div class="blog-modal__tags">
        ${(post.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>
    <div class="blog-modal__body">${renderMarkdown(post.content)}</div>
  `;

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBlogModal() {
  const overlay = document.getElementById('blogModal');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ─── TYPEWRITER ──────────────────────────────────────────────── */
function initTypewriter() {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const profile = loadData(LS.profile, DEFAULT_PROFILE);
  const primary = profile.role || DEFAULT_PROFILE.role;

  const roles = [
    primary,
    'Problem Solver',
    'Creative Builder',
    'Open Source Fan',
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const TYPING_SPEED  = 80;
  const DELETE_SPEED  = 40;
  const PAUSE_AFTER   = 1800;
  const PAUSE_BEFORE  = 400;

  function tick() {
    const current = roles[roleIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, PAUSE_AFTER);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
        setTimeout(tick, PAUSE_BEFORE);
        return;
      }
    }

    setTimeout(tick, deleting ? DELETE_SPEED : TYPING_SPEED);
  }

  tick();
}

/* ─── FOOTER YEAR ─────────────────────────────────────────────── */
function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ─── INIT ────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  hydrateProfile();
  renderSkills();
  renderProjects();
  renderBuilding();
  renderBlog();
  renderSocials();
  setYear();
  initTypewriter();

  /* modal close handlers */
  document.getElementById('blogModalClose')?.addEventListener('click', closeBlogModal);
  document.getElementById('blogModal')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeBlogModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBlogModal(); });

  requestAnimationFrame(() => {
    initScrollReveal();
    initActiveNav();
  });

  initMobileNav();
});
