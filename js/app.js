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

const KEYS = {
  INQUIRIES: 'bsvm_minimal_inquiries_v1'
};

const DEFAULT_LEGAL = [
  {
    id: 'l1',
    title: 'Udyam Registration (MSME)',
    number: 'UDYAM-BR-02-0013093',
    authority: 'Ministry of MSME, Govt. of India (DIC Arwal & MSME-DFO Patna)',
    date: 'Udyam: 09/12/2026 • Inc. 12 May 2002',
    status: 'Active',
    notes: 'Micro Enterprise registered across NIC 86100, 88100, 68100, and 72100.'
  },
  {
    id: 'l2',
    title: 'Additional Registration / Licence Slot',
    number: 'Add number here',
    authority: 'Add issuing authority or department',
    date: 'Add date / validity',
    status: 'Pending Update',
    notes: 'Use "+ Add Registry / Licence" above to record society/trust, tax, health, or local licences.'
  }
];

const LEGAL_KEY = 'bsvm_legal_records_v1';
let legalRecords = [];



const DEFAULT_GALLERY = [
  {
    id: 'g1',
    title: 'Ayush Medical Centre Inauguration Coverage',
    domain: 'Healthcare',
    date: 'Oct 2026',
    src: 'images/ayush-medical-centre-news-1.webp',
    caption: 'Inauguration of the Ayush Medical Centre in Belsar village (Kaler, Arwal) for rural outpatient care.'
  },
  {
    id: 'g2',
    title: 'Weekly Thursday Health Consultation Notice',
    domain: 'Healthcare',
    date: 'Oct 2026',
    src: 'images/ayush-medical-centre-news-2.webp',
    caption: 'Weekly Thursday consultations (11:00 AM – 3:00 PM) by Dr. Vivek Kumar at Belsar.'
  },
  {
    id: 'g3',
    title: 'Institutional Felicitations & Community Service',
    domain: 'Social Welfare',
    date: '2026',
    src: 'images/ayush-shubham-honour.webp',
    caption: 'Felicitation at Ayush Shubham Institute of Medical Sciences for social welfare and community work.'
  }
];

const GALLERY_KEY = 'bsvm_domain_gallery_v1';
let galleryItems = [];
let currentGalleryFilter = 'All';


document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  loadGallery();
  loadLegal();
  renderNicList();
  renderGallery();
  renderLegal();
  renderInquiries();
  wireEvents();
});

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

function loadGallery() {
  try {
    const raw = localStorage.getItem(GALLERY_KEY);
    galleryItems = raw ? JSON.parse(raw) : [...DEFAULT_GALLERY];
  } catch {
    galleryItems = [...DEFAULT_GALLERY];
  }
}

function saveGallery() {
  try {
    localStorage.setItem(GALLERY_KEY, JSON.stringify(galleryItems));
  } catch {}
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const list =
    currentGalleryFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.domain === currentGalleryFilter);

  if (!list.length) {
    grid.innerHTML = `<p style="color:var(--ink-muted)">No gallery photos in "${esc(currentGalleryFilter)}" yet. Click "+ Add Gallery Photo" to add one.</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="gallery-card">
        <button type="button" class="gallery-media-btn" data-gallery-zoom="${item.id}">
          <img src="${esc(item.src)}" alt="${esc(item.title)}" />
          <span class="press-zoom">Enlarge</span>
        </button>
        <div class="gallery-body">
          <div>
            <div class="gallery-meta">
              <span class="gallery-domain">${esc(item.domain)}</span>
              <span class="gallery-date">${esc(item.date)}</span>
            </div>
            <h3 style="margin-top:0.55rem;">${esc(item.title)}</h3>
            <p>${esc(item.caption)}</p>
          </div>
          <div class="gallery-foot">
            <span>${item.custom ? 'Custom Entry' : 'Archive'}</span>
            ${
              item.custom
                ? `<button type="button" class="btn-remove" data-gallery-del="${item.id}">Remove</button>`
                : `<span>Verified</span>`
            }
          </div>
        </div>
      </article>
    `
    )
    .join('');

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');

  grid.querySelectorAll('[data-gallery-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = galleryItems.find((g) => g.id === btn.getAttribute('data-gallery-zoom'));
      if (!target) return;
      lbImg.src = target.src;
      lbCap.textContent = `${target.title} (${target.domain}) — ${target.caption}`;
      lb.hidden = false;
    });
  });

  grid.querySelectorAll('[data-gallery-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryItems = galleryItems.filter((g) => g.id !== btn.getAttribute('data-gallery-del'));
      saveGallery();
      renderGallery();
      toast('Gallery photo removed');
    });
  });
}


function loadLegal() {
  try {
    const raw = localStorage.getItem(LEGAL_KEY);
    legalRecords = raw ? JSON.parse(raw) : [...DEFAULT_LEGAL];
  } catch {
    legalRecords = [...DEFAULT_LEGAL];
  }
}

function saveLegal() {
  try {
    localStorage.setItem(LEGAL_KEY, JSON.stringify(legalRecords));
  } catch {}
}

function renderLegal() {
  const grid = document.getElementById('legal-grid');
  if (!grid) return;

  if (!legalRecords.length) {
    grid.innerHTML = `<p style="color:var(--ink-muted)">No registry or licence numbers added yet. Click "+ Add Registry / Licence" to add one.</p>`;
    return;
  }

  grid.innerHTML = legalRecords
    .map(
      (rec) => `
      <article class="legal-card">
        <div>
          <div class="legal-top">
            <div>
              <h3 class="legal-title">${esc(rec.title)}</h3>
              <p class="legal-authority">${esc(rec.authority)}</p>
            </div>
            <span class="legal-status">${esc(rec.status)}</span>
          </div>
          <div class="legal-number-box" style="margin-top:0.75rem;">${esc(rec.number)}</div>
          ${rec.notes ? `<p class="legal-notes" style="margin-top:0.65rem;">${esc(rec.notes)}</p>` : ''}
        </div>
        <div class="legal-foot">
          <span>${esc(rec.date || 'Record')}</span>
          ${
            rec.custom
              ? `<button type="button" class="btn-remove" data-legal-del="${rec.id}">Remove</button>`
              : `<span>Ledger</span>`
          }
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-legal-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      legalRecords = legalRecords.filter((r) => r.id !== btn.getAttribute('data-legal-del'));
      saveLegal();
      renderLegal();
      toast('Registry record removed');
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


  // Gallery Domain Filters
  const gFilterPills = document.getElementById('gallery-filter-pills');
  if (gFilterPills) {
    gFilterPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      gFilterPills.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      currentGalleryFilter = pill.getAttribute('data-gallery-filter');
      renderGallery();
    });
  }

  // Add Gallery Photo Modal
  const gModal = document.getElementById('gallery-modal');
  const openGModal = document.getElementById('open-gallery-add');
  const closeGModal = document.getElementById('close-gallery-modal');
  const gForm = document.getElementById('gallery-form');

  if (openGModal && gModal && closeGModal && gForm) {
    openGModal.addEventListener('click', () => (gModal.hidden = false));
    closeGModal.addEventListener('click', () => (gModal.hidden = true));
    gModal.addEventListener('click', (e) => {
      if (e.target === gModal) gModal.hidden = true;
    });

    gForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('g-title').value.trim();
      const domain = document.getElementById('g-domain').value;
      const date = document.getElementById('g-date').value.trim();
      const fileInput = document.getElementById('g-file');
      const urlInput = document.getElementById('g-src').value.trim();
      const caption = document.getElementById('g-cap').value.trim();

      const commitEntry = (imgSrc) => {
        if (!imgSrc) {
          toast('Please upload a photo or enter an image path/URL');
          return;
        }
        galleryItems.unshift({
          id: 'g-' + Date.now(),
          title,
          domain,
          date,
          src: imgSrc,
          caption,
          custom: true
        });
        saveGallery();
        renderGallery();
        gForm.reset();
        gModal.hidden = true;
        toast('Photo added to gallery');
      };

      if (fileInput && fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = () => commitEntry(String(reader.result || ''));
        reader.readAsDataURL(fileInput.files[0]);
      } else {
        commitEntry(urlInput);
      }
    });
  }


  // Legal Registry Modal
  const lModal = document.getElementById('legal-modal');
  const openLModal = document.getElementById('open-legal-add');
  const closeLModal = document.getElementById('close-legal-modal');
  const lForm = document.getElementById('legal-form');

  if (openLModal && lModal && closeLModal && lForm) {
    openLModal.addEventListener('click', () => (lModal.hidden = false));
    closeLModal.addEventListener('click', () => (lModal.hidden = true));
    lModal.addEventListener('click', (e) => {
      if (e.target === lModal) lModal.hidden = true;
    });

    lForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('l-title').value.trim();
      const number = document.getElementById('l-number').value.trim();
      const authority = document.getElementById('l-authority').value.trim();
      const date = document.getElementById('l-date').value.trim();
      const status = document.getElementById('l-status').value;
      const notes = document.getElementById('l-notes').value.trim();

      legalRecords.unshift({
        id: 'l-' + Date.now(),
        title,
        number,
        authority,
        date,
        status,
        notes,
        custom: true
      });
      saveLegal();
      renderLegal();
      lForm.reset();
      lModal.hidden = true;
      toast('Registry / licence saved');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lb.hidden = true;
      if (gModal) gModal.hidden = true;
      if (lModal) lModal.hidden = true;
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
