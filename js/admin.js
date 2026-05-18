/* ─── AUTH ─────────────────────────────────────────────────────
   Default password: portfolio2026
   Change it via the Security tab once logged in.
   Hash is stored in localStorage after first change.
──────────────────────────────────────────────────────────────── */
const DEFAULT_HASH = '9881928f60e14fcbd7a28d2166ee4e8ba456daa9df696159dcae35050762895b';
const LS = {
  hash:     'adm_hash',
  session:  'adm_session',
  profile:  'portfolio_profile',
  skills:   'portfolio_skills',
  projects: 'portfolio_projects',
  socials:  'portfolio_socials',
};

async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getHash() {
  return localStorage.getItem(LS.hash) || DEFAULT_HASH;
}

/* ─── SESSION ──────────────────────────────────────────────── */
function setSession() { sessionStorage.setItem(LS.session, '1'); }
function hasSession() { return sessionStorage.getItem(LS.session) === '1'; }
function clearSession() { sessionStorage.removeItem(LS.session); }

/* ─── DEFAULTS (mirrors main.js) ──────────────────────────── */
const DEFAULT_PROFILE = {
  name:    'Your Name',
  role:    'Full-Stack Developer',
  tagline: 'I build things for the web — clean, fast, and purposeful.',
  bio1:    "I'm a passionate developer based in [Your City]. I love turning complex problems into simple, beautiful, and intuitive solutions. When I'm not pushing code, I'm probably exploring new technologies or working on side projects.",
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
  { title: 'Project One',   description: 'A short description of what this project does.', tags: ['React', 'Node.js', 'MongoDB'],           image: 'assets/project1.png', github: 'https://github.com/yourusername/project-one',   live: 'https://project-one.vercel.app' },
  { title: 'Project Two',   description: 'Another project description.',                   tags: ['Python', 'FastAPI', 'PostgreSQL'],         image: 'assets/project2.png', github: 'https://github.com/yourusername/project-two',   live: '' },
  { title: 'Project Three', description: "Third project.",                                  tags: ['Next.js', 'Tailwind', 'Supabase'],         image: 'assets/project3.png', github: 'https://github.com/yourusername/project-three', live: 'https://project-three.vercel.app' },
];

const DEFAULT_SOCIALS = [
  { name: 'GitHub',     url: 'https://github.com/yourusername' },
  { name: 'LinkedIn',   url: 'https://linkedin.com/in/yourusername' },
  { name: 'Twitter / X', url: 'https://twitter.com/yourusername' },
];

/* ─── LOAD / SAVE HELPERS ──────────────────────────────────── */
function load(key, def) {
  try { return JSON.parse(localStorage.getItem(key)) || def; }
  catch { return def; }
}
function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

/* ─── TOAST ────────────────────────────────────────────────── */
function showToast(id, msg = '✓ Saved', isError = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'save-toast' + (isError ? ' error' : '');
  el.classList.remove('hidden');
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => {
    el.classList.add('hiding');
    setTimeout(() => el.classList.add('hidden'), 260);
  }, 2400);
}

/* ─── PROFILE TAB ──────────────────────────────────────────── */
function loadProfileTab() {
  const p = load(LS.profile, DEFAULT_PROFILE);
  document.getElementById('prof-name').value    = p.name    || '';
  document.getElementById('prof-role').value    = p.role    || '';
  document.getElementById('prof-tagline').value = p.tagline || '';
  document.getElementById('prof-bio1').value    = p.bio1    || '';
  document.getElementById('prof-bio2').value    = p.bio2    || '';
  document.getElementById('prof-h1').value      = p.h1      || '';
  document.getElementById('prof-h2').value      = p.h2      || '';
  document.getElementById('prof-h3').value      = p.h3      || '';
  document.getElementById('prof-email').value   = p.email   || '';
}

function saveProfile() {
  save(LS.profile, {
    name:    document.getElementById('prof-name').value.trim(),
    role:    document.getElementById('prof-role').value.trim(),
    tagline: document.getElementById('prof-tagline').value.trim(),
    bio1:    document.getElementById('prof-bio1').value.trim(),
    bio2:    document.getElementById('prof-bio2').value.trim(),
    h1:      document.getElementById('prof-h1').value.trim(),
    h2:      document.getElementById('prof-h2').value.trim(),
    h3:      document.getElementById('prof-h3').value.trim(),
    email:   document.getElementById('prof-email').value.trim(),
  });
  showToast('toast-profile');
}

/* ─── SKILLS TAB ───────────────────────────────────────────── */
let skillsData = [];

function renderSkillsEditor() {
  const container = document.getElementById('skillsEditor');
  container.innerHTML = '';
  skillsData.forEach((group, gi) => {
    const block = document.createElement('div');
    block.className = 'skill-group-block';
    block.innerHTML = `
      <div class="skill-group-block__header">
        <input class="form-input" placeholder="Category name" value="${esc(group.category)}" data-gi="${gi}" data-field="category" />
        <button class="del-btn" data-del-group="${gi}" title="Remove category">✕</button>
      </div>
      <div class="skill-group-block__items" id="skill-items-${gi}">
        ${group.items.map((item, ii) => `
          <span class="skill-item-tag">
            ${esc(item.name)}
            <button data-del-skill="${gi}-${ii}" title="Remove">✕</button>
          </span>
        `).join('')}
      </div>
      <div class="skill-add-row">
        <input class="form-input" placeholder="Skill name (e.g. React)" id="skill-input-${gi}" />
        <input class="form-input" placeholder="Devicon class (e.g. devicon-react-original colored)" id="skill-icon-${gi}" style="flex:2" />
        <button class="btn btn--outline" style="white-space:nowrap;font-size:.78rem" data-add-skill="${gi}">+ Add</button>
      </div>
    `;
    container.appendChild(block);
  });

  /* events */
  container.querySelectorAll('[data-field="category"]').forEach(inp => {
    inp.addEventListener('input', e => {
      skillsData[+e.target.dataset.gi].category = e.target.value;
    });
  });
  container.querySelectorAll('[data-del-group]').forEach(btn => {
    btn.addEventListener('click', e => {
      skillsData.splice(+e.currentTarget.dataset.delGroup, 1);
      renderSkillsEditor();
    });
  });
  container.querySelectorAll('[data-del-skill]').forEach(btn => {
    btn.addEventListener('click', e => {
      const [gi, ii] = e.currentTarget.dataset.delSkill.split('-').map(Number);
      skillsData[gi].items.splice(ii, 1);
      renderSkillsEditor();
    });
  });
  container.querySelectorAll('[data-add-skill]').forEach(btn => {
    btn.addEventListener('click', e => {
      const gi   = +e.currentTarget.dataset.addSkill;
      const name = document.getElementById(`skill-input-${gi}`).value.trim();
      const icon = document.getElementById(`skill-icon-${gi}`).value.trim();
      if (!name) return;
      skillsData[gi].items.push({ name, icon: icon || 'devicon-devicon-plain' });
      renderSkillsEditor();
    });
  });
}

function loadSkillsTab() {
  skillsData = JSON.parse(JSON.stringify(load(LS.skills, DEFAULT_SKILLS)));
  renderSkillsEditor();
}

function saveSkills() {
  save(LS.skills, skillsData);
  showToast('toast-skills');
}

document.getElementById('addSkillGroup').addEventListener('click', () => {
  skillsData.push({ category: 'New Category', items: [] });
  renderSkillsEditor();
});

/* ─── PROJECTS TAB ─────────────────────────────────────────── */
let projectsData = [];

function renderProjectsEditor() {
  const container = document.getElementById('projectsEditor');
  container.innerHTML = '';
  projectsData.forEach((p, pi) => {
    const block = document.createElement('div');
    block.className = 'project-block';
    block.innerHTML = `
      <div class="project-block__header">
        <div class="project-block__title-row">
          <span class="project-block__chevron">▾</span>
          <span>${esc(p.title) || 'Untitled Project'}</span>
        </div>
        <button class="del-btn" data-del-project="${pi}">✕ Remove</button>
      </div>
      <div class="project-block__body">
        <div class="form-group">
          <label class="form-label">Title</label>
          <input class="form-input" value="${esc(p.title)}" data-pi="${pi}" data-pfield="title" />
        </div>
        <div class="form-group">
          <label class="form-label">Image path (assets/...)</label>
          <input class="form-input" value="${esc(p.image)}" data-pi="${pi}" data-pfield="image" />
        </div>
        <div class="form-group full-width">
          <label class="form-label">Description</label>
          <textarea class="form-input form-textarea" data-pi="${pi}" data-pfield="description">${esc(p.description)}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">GitHub URL</label>
          <input class="form-input" value="${esc(p.github)}" data-pi="${pi}" data-pfield="github" />
        </div>
        <div class="form-group">
          <label class="form-label">Live URL (optional)</label>
          <input class="form-input" value="${esc(p.live)}" data-pi="${pi}" data-pfield="live" />
        </div>
        <div class="form-group full-width">
          <label class="form-label">Tech Tags</label>
          <div class="project-tags-row" id="tags-row-${pi}">
            ${p.tags.map((t, ti) => `
              <span class="tag-chip">${esc(t)}<button data-del-tag="${pi}-${ti}">✕</button></span>
            `).join('')}
            <div class="tag-add-row">
              <input class="form-input" placeholder="Add tag" id="tag-input-${pi}" style="max-width:140px;padding:.4rem .7rem;font-size:.8rem" />
              <button class="btn btn--outline" style="font-size:.75rem;padding:.4rem .8rem" data-add-tag="${pi}">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(block);

    /* collapse toggle */
    block.querySelector('.project-block__header').addEventListener('click', e => {
      if (e.target.closest('.del-btn')) return;
      block.classList.toggle('collapsed');
    });
  });

  /* events */
  container.querySelectorAll('[data-pfield]').forEach(inp => {
    inp.addEventListener('input', e => {
      projectsData[+e.target.dataset.pi][e.target.dataset.pfield] = e.target.value;
      if (e.target.dataset.pfield === 'title') {
        const header = e.target.closest('.project-block').querySelector('.project-block__title-row span:last-child');
        if (header) header.textContent = e.target.value || 'Untitled Project';
      }
    });
  });
  container.querySelectorAll('[data-del-project]').forEach(btn => {
    btn.addEventListener('click', e => {
      projectsData.splice(+e.currentTarget.dataset.delProject, 1);
      renderProjectsEditor();
    });
  });
  container.querySelectorAll('[data-del-tag]').forEach(btn => {
    btn.addEventListener('click', e => {
      const [pi, ti] = e.currentTarget.dataset.delTag.split('-').map(Number);
      projectsData[pi].tags.splice(ti, 1);
      renderProjectsEditor();
    });
  });
  container.querySelectorAll('[data-add-tag]').forEach(btn => {
    btn.addEventListener('click', e => {
      const pi  = +e.currentTarget.dataset.addTag;
      const val = document.getElementById(`tag-input-${pi}`).value.trim();
      if (!val) return;
      projectsData[pi].tags.push(val);
      renderProjectsEditor();
    });
  });
}

function loadProjectsTab() {
  projectsData = JSON.parse(JSON.stringify(load(LS.projects, DEFAULT_PROJECTS)));
  renderProjectsEditor();
}

function saveProjects() {
  save(LS.projects, projectsData);
  showToast('toast-projects');
}

document.getElementById('addProject').addEventListener('click', () => {
  projectsData.push({ title: 'New Project', description: '', tags: [], image: '', github: '', live: '' });
  renderProjectsEditor();
});

/* ─── CONTACT TAB ──────────────────────────────────────────── */
let socialsData = [];

function renderSocialsEditor() {
  const container = document.getElementById('socialsEditor');
  container.innerHTML = '';
  socialsData.forEach((s, si) => {
    const block = document.createElement('div');
    block.className = 'social-block';
    block.innerHTML = `
      <input class="form-input" placeholder="Name (e.g. GitHub)" value="${esc(s.name)}" data-si="${si}" data-sfield="name" />
      <input class="form-input" placeholder="URL" value="${esc(s.url)}" data-si="${si}" data-sfield="url" />
      <button class="del-btn" data-del-social="${si}">✕</button>
    `;
    container.appendChild(block);
  });

  container.querySelectorAll('[data-sfield]').forEach(inp => {
    inp.addEventListener('input', e => {
      socialsData[+e.target.dataset.si][e.target.dataset.sfield] = e.target.value;
    });
  });
  container.querySelectorAll('[data-del-social]').forEach(btn => {
    btn.addEventListener('click', e => {
      socialsData.splice(+e.currentTarget.dataset.delSocial, 1);
      renderSocialsEditor();
    });
  });
}

function loadContactTab() {
  socialsData = JSON.parse(JSON.stringify(load(LS.socials, DEFAULT_SOCIALS)));
  renderSocialsEditor();
}

function saveContact() {
  save(LS.socials, socialsData);
  showToast('toast-contact');
}

document.getElementById('addSocial').addEventListener('click', () => {
  socialsData.push({ name: '', url: '' });
  renderSocialsEditor();
});

/* ─── BUILDING TAB ─────────────────────────────────────────── */
function loadBuildingTab() {
  const d = load(LS.building || 'portfolio_building', {
    show: true, title: '', description: '', status: 'In Progress', tags: [], link: '',
  });
  document.getElementById('bld-show').checked    = d.show !== false;
  document.getElementById('bld-title').value     = d.title       || '';
  document.getElementById('bld-desc').value      = d.description || '';
  document.getElementById('bld-link').value      = d.link        || '';
  document.getElementById('bld-tags').value      = (d.tags || []).join(', ');
  const sel = document.getElementById('bld-status');
  if (sel) sel.value = d.status || 'In Progress';
}

function saveBuilding() {
  const tagsRaw = document.getElementById('bld-tags').value;
  const tags    = tagsRaw.split(',').map(t => t.trim()).filter(Boolean);
  save('portfolio_building', {
    show:        document.getElementById('bld-show').checked,
    title:       document.getElementById('bld-title').value.trim(),
    description: document.getElementById('bld-desc').value.trim(),
    status:      document.getElementById('bld-status').value,
    tags,
    link:        document.getElementById('bld-link').value.trim(),
  });
  showToast('toast-building');
}

/* ─── BLOG TAB ──────────────────────────────────────────────── */
let blogData = [];

function nextBlogId() {
  return blogData.length ? Math.max(...blogData.map(p => p.id)) + 1 : 1;
}

function renderBlogEditor() {
  const container = document.getElementById('blogEditor');
  if (!container) return;

  if (!blogData.length) {
    container.innerHTML = `<p style="color:var(--muted);font-family:var(--font-mono);font-size:.85rem;padding:1.5rem 0">No posts yet — click "+ New Post" to get started.</p>`;
    return;
  }

  container.innerHTML = blogData.map((p, i) => `
    <div class="project-block ${p._open ? '' : 'collapsed'}" id="blog-block-${p.id}">
      <div class="project-block__header">
        <div class="project-block__title-row">
          <span class="project-block__chevron">▾</span>
          <span>${esc(p.title) || 'Untitled Post'}</span>
          <span style="font-family:var(--font-mono);font-size:.7rem;padding:.15rem .55rem;border-radius:4px;background:${p.published ? 'color-mix(in srgb,var(--accent) 12%,transparent)' : 'var(--bg)'};color:${p.published ? 'var(--accent)' : 'var(--muted)'}">
            ${p.published ? 'Live' : 'Draft'}
          </span>
        </div>
        <div style="display:flex;gap:.5rem;align-items:center">
          <button class="btn btn--primary" style="font-size:.75rem;padding:.4rem .85rem" data-save-post="${p.id}">Save</button>
          <button class="del-btn" data-del-post="${i}">✕ Delete</button>
        </div>
      </div>
      <div class="project-block__body">
        <div class="form-group">
          <label class="form-label">Title</label>
          <input class="form-input" value="${esc(p.title)}" data-bi="${i}" data-bfield="title" placeholder="Post title" />
        </div>
        <div class="form-group">
          <label class="form-label">Date</label>
          <input type="date" class="form-input" value="${p.date || ''}" data-bi="${i}" data-bfield="date" />
        </div>
        <div class="form-group full-width">
          <label class="form-label">Tags (comma-separated)</label>
          <input class="form-input" value="${esc((p.tags||[]).join(', '))}" data-bi="${i}" data-bfield="tags" placeholder="web, devlog, react" />
        </div>
        <div class="form-group full-width">
          <label class="form-label">Content — **bold**, *italic*, \`code\`, double-newline for paragraphs</label>
          <textarea class="form-input form-textarea" style="min-height:200px" data-bi="${i}" data-bfield="content" placeholder="Write your post here...">${esc(p.content)}</textarea>
        </div>
        <div class="form-group full-width" style="flex-direction:row;align-items:center;gap:.75rem">
          <label class="form-label" style="margin:0">Published</label>
          <input type="checkbox" ${p.published ? 'checked' : ''} data-bi="${i}" data-bfield="published" style="width:18px;height:18px;accent-color:var(--accent);cursor:pointer" />
          <span style="font-family:var(--font-mono);font-size:.75rem;color:var(--muted)">Toggle off to keep as draft</span>
        </div>
      </div>
    </div>
  `).join('');

  /* collapse toggle */
  container.querySelectorAll('.project-block__header').forEach(h => {
    h.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      h.closest('.project-block').classList.toggle('collapsed');
    });
  });

  /* field changes */
  container.querySelectorAll('[data-bfield]').forEach(inp => {
    const ev = inp.type === 'checkbox' ? 'change' : 'input';
    inp.addEventListener(ev, e => {
      const i    = +e.target.dataset.bi;
      const field = e.target.dataset.bfield;
      if (field === 'published') {
        blogData[i].published = e.target.checked;
        /* update badge */
        const badge = document.querySelector(`#blog-block-${blogData[i].id} .project-block__title-row span:last-child`);
        if (badge) {
          badge.textContent   = blogData[i].published ? 'Live' : 'Draft';
          badge.style.background = blogData[i].published ? 'color-mix(in srgb,var(--accent) 12%,transparent)' : 'var(--bg)';
          badge.style.color      = blogData[i].published ? 'var(--accent)' : 'var(--muted)';
        }
      } else if (field === 'tags') {
        blogData[i].tags = e.target.value.split(',').map(t => t.trim()).filter(Boolean);
      } else {
        blogData[i][field] = e.target.value;
        if (field === 'title') {
          const span = h => h.querySelector('.project-block__title-row span:nth-child(2)');
          const block = document.getElementById(`blog-block-${blogData[i].id}`);
          if (block) {
            const s = span(block);
            if (s) s.textContent = e.target.value || 'Untitled Post';
          }
        }
      }
    });
  });

  /* per-post save */
  container.querySelectorAll('[data-save-post]').forEach(btn => {
    btn.addEventListener('click', () => {
      save('portfolio_blog', blogData);
      showToast('toast-blog', '✓ Post saved');
    });
  });

  /* delete */
  container.querySelectorAll('[data-del-post]').forEach(btn => {
    btn.addEventListener('click', e => {
      if (!confirm('Delete this post?')) return;
      blogData.splice(+e.currentTarget.dataset.delPost, 1);
      renderBlogEditor();
    });
  });
}

function loadBlogTab() {
  blogData = JSON.parse(JSON.stringify(load('portfolio_blog', [])));
  renderBlogEditor();
}

function saveBlog() {
  save('portfolio_blog', blogData);
  showToast('toast-blog');
}

document.getElementById('addPost')?.addEventListener('click', () => {
  const today = new Date().toISOString().split('T')[0];
  blogData.unshift({ id: nextBlogId(), title: 'New Post', date: today, tags: [], content: '', published: false, _open: true });
  renderBlogEditor();
});

/* ─── SECURITY TAB ─────────────────────────────────────────── */
document.getElementById('changePasswordBtn').addEventListener('click', async () => {
  const np = document.getElementById('newPassword').value;
  const cp = document.getElementById('confirmPassword').value;
  const toast = 'toast-security';
  if (!np) return showToast(toast, 'Enter a new password.', true);
  if (np !== cp) return showToast(toast, 'Passwords do not match.', true);
  if (np.length < 6) return showToast(toast, 'Minimum 6 characters.', true);
  const hash = await sha256(np);
  localStorage.setItem(LS.hash, hash);
  document.getElementById('newPassword').value    = '';
  document.getElementById('confirmPassword').value = '';
  showToast(toast, 'Password updated!');
});

/* ─── TABS ──────────────────────────────────────────────────── */
const TAB_LOADERS = {
  profile:  loadProfileTab,
  skills:   loadSkillsTab,
  projects: loadProjectsTab,
  contact:  loadContactTab,
  building: loadBuildingTab,
  blog:     loadBlogTab,
  security: () => {},
};

const SAVE_HANDLERS = {
  profile:  saveProfile,
  skills:   saveSkills,
  projects: saveProjects,
  contact:  saveContact,
  building: saveBuilding,
  blog:     saveBlog,
};

function switchTab(name) {
  document.querySelectorAll('.admin-tab').forEach(t => {
    t.classList.remove('active');
    t.classList.remove('hidden');   /* remove the hard display:none from initial HTML */
  });
  document.querySelectorAll('.sidebar-nav__item').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${name}`).classList.add('active');
  document.querySelector(`[data-tab="${name}"]`).classList.add('active');
  TAB_LOADERS[name]?.();
}

document.querySelectorAll('.sidebar-nav__item').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('.save-btn').forEach(btn => {
  btn.addEventListener('click', () => SAVE_HANDLERS[btn.dataset.save]?.());
});

/* ─── LOGOUT ────────────────────────────────────────────────── */
document.getElementById('logoutBtn').addEventListener('click', () => {
  clearSession();
  location.reload();
});

/* ─── LOGIN ─────────────────────────────────────────────────── */
document.getElementById('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const val  = document.getElementById('passwordInput').value;
  const hash = await sha256(val);
  if (hash === getHash()) {
    setSession();
    showDashboard();
  } else {
    const err = document.getElementById('loginError');
    err.textContent = 'Incorrect password.';
    document.getElementById('passwordInput').value = '';
    setTimeout(() => { err.textContent = ''; }, 3000);
  }
});

/* ─── BOOTSTRAP ─────────────────────────────────────────────── */
function showDashboard() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('adminShell').classList.remove('hidden');
  switchTab('profile');
}

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

if (hasSession()) {
  showDashboard();
}
