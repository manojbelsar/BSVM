const NIC_DATA = [
  {
    code: 'NIC 86100',
    title: 'Human Health & Hospital Activities',
    summary:
      'Primary healthcare outreach, weekly Ayush outpatient clinics, diagnostic screening camps, and clinical facility management in District Arwal.',
    points: [
      'Weekly Thursday Ayush Medical Centre consultations (11:00 AM – 3:00 PM) at Belsar, Kaler with Dr. Vivek Kumar',
      'Preventive medical guidance for liver, heart, kidney, respiratory, joint, and chronic conditions',
      'Community wellness and rural referral coordination compliant with health standards'
    ]
  },
  {
    code: 'NIC 88100',
    title: 'Social Work for the Elderly & Disabled',
    summary:
      'Non-residential social welfare, assistive device facilitation, rehabilitation support, and dignity programs for senior citizens and Divyangjan.',
    points: [
      'Grassroots support and social security enrollment across Kaler Block and Arwal district',
      'Mobility aid distribution and inclusive community welfare drives',
      'Community development initiatives chaired by Manoj Kumar Vats'
    ]
  },
  {
    code: 'NIC 68100',
    title: 'Real Estate Activities (Own or Leased Property)',
    summary:
      'Development, administration, and leasing of institutional, commercial, and community premises along NH-139 in Bihar.',
    points: [
      'Operational premises in Village Belsar, Block Kaler (NH-139, Arwal - 824127)',
      'Space allocation for rural medical centers, leadership workshops, and regional enterprise use',
      'Transparent documentation and compliant property management'
    ]
  },
  {
    code: 'NIC 72100',
    title: 'Scientific Research & Experimental Development',
    summary:
      'Applied field studies in hydroponics, vermicompost, nature study, and appropriate rural engineering.',
    points: [
      'Hands-on training led by Manoj Kumar Vats (State Resource Person — Hydroponics, Nature Study & Vermicompost)',
      'Science popularization and student awareness with Science for Society, Bihar',
      'Sustainable soil, water, and rural infrastructure field evaluations'
    ]
  }
];

const DEFAULT_PROJECTS = [
  {
    id: 'p1',
    nic: '86100',
    year: '2026 — Ongoing',
    title: 'Ayush Medical Centre & Weekly Thursday Clinic',
    location: 'Village Belsar, Block Kaler, Arwal, Bihar',
    summary:
      'Inaugurated under Section-08 with Ayush Shubham Institute of Medical Science; provides weekly Thursday consultations (11:00 AM – 3:00 PM) by Dr. Vivek Kumar.'
  },
  {
    id: 'p2',
    nic: '88100',
    year: '2002 — Present',
    title: 'Senior Citizen & Divyangjan Welfare Outreach',
    location: 'District Arwal, Bihar',
    summary:
      'Ongoing non-residential community assistance, pension/scheme facilitation, and dignity programs for elderly residents and persons with disabilities.'
  },
  {
    id: 'p3',
    nic: '72100',
    year: '2024 — 2026',
    title: 'Hydroponics, Vermicompost & Science Education',
    location: 'Arwal & Bihar State Programs',
    summary:
      'Practical workshops and nature study programs coordinated through Science for Society, Bihar.'
  },
  {
    id: 'p4',
    nic: '68100',
    year: '2022 — Present',
    title: 'NH-139 Institutional & Community Premises',
    location: 'NH-139, Belsar, Kaler, Arwal (824127)',
    summary:
      'Multi-purpose institutional space supporting community medical consultations, training sessions, and local operations.'
  }
];

const KEYS = {
  PROJECTS: 'bsvm_minimal_projects_v1',
  INQUIRIES: 'bsvm_minimal_inquiries_v1'
};

let projects = [];
let currentFilter = 'All';

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  loadProjects();
  renderNicList();
  renderProjects();
  renderInquiries();
  wireEvents();
});

function loadProjects() {
  try {
    const raw = localStorage.getItem(KEYS.PROJECTS);
    projects = raw ? JSON.parse(raw) : [...DEFAULT_PROJECTS];
  } catch {
    projects = [...DEFAULT_PROJECTS];
  }
}

function saveProjects() {
  try {
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  } catch {}
}

function renderNicList() {
  const container = document.getElementById('nic-list');
  container.innerHTML = NIC_DATA.map(
    (item, idx) => `
      <div class="nic-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="nic-trigger" aria-expanded="${idx === 0}">
          <span class="nic-trigger-left">
            <span class="nic-code">${item.code}</span>
            <span class="nic-title">${item.title}</span>
          </span>
          <span class="nic-icon">+</span>
        </button>
        <div class="nic-panel">
          <p>${item.summary}</p>
          <ul>${item.points.map((pt) => `<li>${pt}</li>`).join('')}</ul>
        </div>
      </div>
    `
  ).join('');

  container.querySelectorAll('.nic-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.nic-item');
      const isOpen = parent.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  const list =
    currentFilter === 'All'
      ? projects
      : projects.filter((p) => p.nic === currentFilter);

  if (!list.length) {
    grid.innerHTML = `<p style="color:var(--ink-muted)">No initiatives under NIC ${currentFilter} yet.</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
        <div>
          <div class="project-top">
            <span class="project-nic">NIC ${esc(p.nic)}</span>
            <span>${esc(p.year)}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <div class="project-loc">${esc(p.location)}</div>
          <p>${esc(p.summary)}</p>
        </div>
        <div class="project-foot">
          <span>Bharti Sanskriti Vikash Mission</span>
          ${
            p.custom
              ? `<button type="button" class="btn-remove" data-del="${p.id}">Remove</button>`
              : `<span>Verified</span>`
          }
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      projects = projects.filter((p) => p.id !== btn.getAttribute('data-del'));
      saveProjects();
      renderProjects();
      toast('Entry removed');
    });
  });
}

function renderInquiries() {
  const box = document.getElementById('logged-box');
  const list = document.getElementById('logged-list');
  const count = document.getElementById('logged-count');

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(KEYS.INQUIRIES) || '[]');
  } catch {}

  if (!items.length) {
    box.hidden = true;
    return;
  }

  box.hidden = false;
  count.textContent = items.length;
  list.innerHTML = items
    .map(
      (i) => `
      <li>
        <strong>${esc(i.name)}</strong> (${esc(i.phone)}) — <em>${esc(i.department)}</em><br/>
        <span>${esc(i.message)}</span>
      </li>
    `
    )
    .join('');
}

function wireEvents() {
  // Mobile menu
  const menuBtn = document.getElementById('menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  menuBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  drawer.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    })
  );

  // Copy Udyam ID
  document.getElementById('copy-udyam').addEventListener('click', async () => {
    const id = 'UDYAM-BR-02-0013093';
    try {
      await navigator.clipboard.writeText(id);
      toast('Copied ' + id);
    } catch {
      toast(id);
    }
  });

  // Portfolio filters
  document.getElementById('filter-pills').addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    currentFilter = pill.getAttribute('data-filter');
    renderProjects();
  });

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  document.querySelectorAll('[data-zoom-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lbImg.src = btn.getAttribute('data-zoom-src');
      lbCap.textContent = btn.getAttribute('data-zoom-cap') || '';
      lb.hidden = false;
    });
  });
  document.getElementById('lb-close').addEventListener('click', () => (lb.hidden = true));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) lb.hidden = true;
  });

  // Add Initiative Modal
  const addModal = document.getElementById('add-modal');
  document.getElementById('open-add').addEventListener('click', () => (addModal.hidden = false));
  document.getElementById('close-add').addEventListener('click', () => (addModal.hidden = true));
  addModal.addEventListener('click', (e) => {
    if (e.target === addModal) addModal.hidden = true;
  });

  document.getElementById('add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    projects.unshift({
      id: 'p-' + Date.now(),
      title: document.getElementById('p-title').value.trim(),
      nic: document.getElementById('p-nic').value,
      year: document.getElementById('p-year').value.trim(),
      location: document.getElementById('p-loc').value.trim(),
      summary: document.getElementById('p-sum').value.trim(),
      custom: true
    });
    saveProjects();
    renderProjects();
    e.target.reset();
    addModal.hidden = true;
    toast('Initiative added');
  });

  // Inquiry Form
  const form = document.getElementById('inquiry-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailVal = document.getElementById('f-email').value.trim();
    document.getElementById('reply-to').value = emailVal;

    const item = {
      name: document.getElementById('f-name').value.trim(),
      phone: document.getElementById('f-phone').value.trim(),
      email: emailVal,
      department: document.getElementById('f-dept').value,
      message: document.getElementById('f-msg').value.trim()
    };

    try {
      const existing = JSON.parse(localStorage.getItem(KEYS.INQUIRIES) || '[]');
      existing.unshift(item);
      localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(existing));
    } catch {}

    renderInquiries();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      statusEl.textContent = res.ok
        ? 'Sent to manoj.belsar@gmail.com and logged below.'
        : 'Saved locally below. You can also email manoj.belsar@gmail.com.';
    } catch {
      statusEl.textContent = 'Saved locally below (forwards to manoj.belsar@gmail.com when hosted online).';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Inquiry';
      form.reset();
      toast('Inquiry submitted');
    }
  });

  document.getElementById('clear-logged').addEventListener('click', () => {
    localStorage.removeItem(KEYS.INQUIRIES);
    renderInquiries();
    toast('Log cleared');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lb.hidden = true;
      addModal.hidden = true;
    }
  });
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}
