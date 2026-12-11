const NIC_VERTICALS = [
  {
    code: '86100',
    hierarchy: 'NIC 86 → 8610 → 86100 (Services)',
    title: 'Human Health & Hospital Activities',
    summary:
      'Delivery of primary healthcare outreach, weekly Ayush medical consultations, diagnostic screening camps, and clinical facility management.',
    deliverables: [
      'Weekly Thursday Ayush Medical Centre consultations (11:00 AM – 3:00 PM) at Belsar, Kaler',
      'Preventive healthcare guidance for liver, heart, kidney, respiratory, joint, and chronic conditions',
      'Rural health check-up camps and clinical support operations compliant with health norms'
    ]
  },
  {
    code: '88100',
    hierarchy: 'NIC 88 → 8810 → 88100 (Services)',
    title: 'Social Work for the Elderly & Disabled',
    summary:
      'Non-residential community welfare, rehabilitation assistance, assistive aid distribution, and livelihood empowerment for senior citizens and persons with disabilities.',
    deliverables: [
      'Assistive device distribution and mobility support programs in Kaler & Arwal district',
      'Social security enrollment, pension facilitation, and day-care welfare outreach',
      'Grassroots community development initiatives led by Chairman Manoj Kumar Vats'
    ]
  },
  {
    code: '68100',
    hierarchy: 'NIC 68 → 6810 → 68100 (Services)',
    title: 'Real Estate Activities (Own or Leased Property)',
    summary:
      'Development, management, and leasing of institutional, commercial, and community premises along strategic growth corridors in Bihar.',
    deliverables: [
      'Property development and asset management along NH-139 (Belsar / Kaler)',
      'Commercial and institutional space leasing for medical, training, and enterprise operations',
      'Transparent documentation and compliant property administration'
    ]
  },
  {
    code: '72100',
    hierarchy: 'NIC 72 → 7210 → 72100 (Services)',
    title: 'Scientific Research & Experimental Development',
    summary:
      'Applied research, hydroponics, vermicompost, nature study, and experimental development in natural sciences and engineering.',
    deliverables: [
      'State Resource Person-led workshops on Hydroponics, Nature Study & Vermicompost',
      'Science education and field awareness programs in coordination with Science for Society, Bihar',
      'Appropriate engineering prototypes and environmental studies for rural sustainability'
    ]
  }
];

const DEFAULT_PORTFOLIO = [
  {
    id: 'proj-1',
    nic: '86100',
    year: '2026 — Ongoing',
    title: 'Ayush Medical Centre & Weekly Thursday Clinic',
    location: 'Belsar Village, Kaler Block, Arwal, Bihar',
    summary:
      'Inaugurated under Section-08 in collaboration with Ayush Shubham Institute of Medical Science; provides weekly Thursday consultations (11:00 AM – 3:00 PM) with Dr. Vivek Kumar.'
  },
  {
    id: 'proj-2',
    nic: '88100',
    year: '2002 — Present',
    title: 'Community Support, Elderly & Divyangjan Welfare',
    location: 'District Arwal, Bihar',
    summary:
      'Practical support, social security facilitation, and grassroots dignity programs for families, elderly citizens, and persons with disabilities.'
  },
  {
    id: 'proj-3',
    nic: '72100',
    year: '2024 — 2026',
    title: 'Hydroponics, Vermicompost & Science Outreach',
    location: 'Arwal & Bihar State Programs',
    summary:
      'Hands-on training and science popularization initiatives led by Manoj Kumar Vats (State Resource Person & State Treasurer, Science for Society, Bihar).'
  },
  {
    id: 'proj-4',
    nic: '68100',
    year: '2022 — Present',
    title: 'NH-139 Institutional & Community Facility Hub',
    location: 'NH-139, Belsar, Kaler, Arwal (824127)',
    summary:
      'Management and leasing of multi-purpose premises hosting healthcare clinics, leadership programmes, and regional enterprise operations.'
  }
];

const STORAGE_KEYS = {
  PORTFOLIO: 'bsvm_portfolio_entries_v2',
  INQUIRIES: 'bsvm_logged_inquiries_v2'
};

let portfolioItems = [];
let activeFilter = 'All';

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('current-year').textContent = new Date().getFullYear();

  loadPortfolio();
  renderServices();
  renderPortfolio();
  renderInquiries();
  bindEvents();
});

function loadPortfolio() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
    portfolioItems = saved ? JSON.parse(saved) : [...DEFAULT_PORTFOLIO];
  } catch {
    portfolioItems = [...DEFAULT_PORTFOLIO];
  }
}

function savePortfolio() {
  try {
    localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolioItems));
  } catch {
    // Ignore storage quota errors
  }
}

function renderServices() {
  const grid = document.getElementById('services-grid');
  grid.innerHTML = NIC_VERTICALS.map(
    (item) => `
      <article class="service-card" data-nic="${item.code}">
        <div>
          <span class="nic-chip">NIC ${item.code}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <div class="service-card-footer">
          <span>${item.hierarchy}</span>
          <span>View Scope →</span>
        </div>
      </article>
    `
  ).join('');

  grid.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('click', () => {
      const nic = card.getAttribute('data-nic');
      const vertical = NIC_VERTICALS.find((v) => v.code === nic);
      if (vertical) openDetailModal(`NIC ${vertical.code}`, vertical.title, vertical.hierarchy, vertical.summary, vertical.deliverables);
    });
  });
}

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const filtered =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.nic === activeFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--text-muted);">No portfolio entries found for NIC ${activeFilter}. Click "+ Add Portfolio Entry" to add one.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (proj) => `
      <article class="project-card">
        <div>
          <div class="project-meta">
            <span class="nic-chip" style="margin-bottom:0;">NIC ${proj.nic}</span>
            <span class="project-year">${escapeHtml(proj.year)}</span>
          </div>
          <h3>${escapeHtml(proj.title)}</h3>
          <div class="project-loc">📍 ${escapeHtml(proj.location)}</div>
          <p>${escapeHtml(proj.summary)}</p>
        </div>
        <div class="project-actions">
          <button type="button" class="btn-link" data-view-id="${proj.id}">Case Details →</button>
          ${
            proj.custom
              ? `<button type="button" class="btn-text-danger" data-delete-id="${proj.id}">Remove</button>`
              : `<span style="font-size:0.75rem;color:var(--text-muted);">Verified Record</span>`
          }
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-view-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const proj = portfolioItems.find((p) => p.id === btn.getAttribute('data-view-id'));
      if (proj) {
        openDetailModal(
          `NIC ${proj.nic} • ${proj.year}`,
          proj.title,
          `Location: ${proj.location}`,
          proj.summary,
          [
            'Chaired by Manoj Kumar Vats (Founder & Chairman, Bharti Sanskriti Vikash Mission)',
            'Registered under UDYAM-BR-02-0013093 (DIC Arwal, Bihar)'
          ]
        );
      }
    });
  });

  grid.querySelectorAll('[data-delete-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-delete-id');
      portfolioItems = portfolioItems.filter((p) => p.id !== id);
      savePortfolio();
      renderPortfolio();
      showToast('Portfolio entry removed.');
    });
  });
}

function openDetailModal(badge, title, subtitle, description, bullets) {
  document.getElementById('modal-badge').textContent = badge;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-subtitle').textContent = subtitle;

  const listHtml = bullets && bullets.length
    ? `<ul>${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
    : '';
  document.getElementById('modal-body').innerHTML = `<p>${escapeHtml(description)}</p>${listHtml}`;

  document.getElementById('detail-modal').hidden = false;
}

function closeDetailModal() {
  document.getElementById('detail-modal').hidden = true;
}

function renderInquiries() {
  const box = document.getElementById('saved-inquiries-box');
  const list = document.getElementById('inquiries-list');
  const countEl = document.getElementById('inquiry-count');

  let inquiries = [];
  try {
    inquiries = JSON.parse(localStorage.getItem(STORAGE_KEYS.INQUIRIES) || '[]');
  } catch {
    inquiries = [];
  }

  if (inquiries.length === 0) {
    box.hidden = true;
    return;
  }

  box.hidden = false;
  countEl.textContent = inquiries.length;
  list.innerHTML = inquiries
    .map(
      (inq) => `
      <li>
        <strong>${escapeHtml(inq.name)}</strong> (${escapeHtml(inq.phone)}) — <em>${escapeHtml(inq.department)}</em><br/>
        <span>${escapeHtml(inq.message)}</span>
      </li>
    `
    )
    .join('');
}

function bindEvents() {
  // Copy Udyam ID
  document.getElementById('copy-udyam-btn').addEventListener('click', async () => {
    const code = document.getElementById('udyam-code').textContent.trim();
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Copied ${code} to clipboard`);
    } catch {
      showToast(`Udyam ID: ${code}`);
    }
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Portfolio Filters
  document.getElementById('filter-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.getAttribute('data-filter');
    renderPortfolio();
  });

  // Lightbox for Press & Recognition Photos
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  document.querySelectorAll('[data-lightbox-img]').forEach((wrap) => {
    wrap.addEventListener('click', () => {
      lightboxImg.src = wrap.getAttribute('data-lightbox-img');
      lightboxCaption.textContent = wrap.getAttribute('data-lightbox-title') || '';
      lightboxModal.hidden = false;
    });
  });

  document.getElementById('close-lightbox-modal').addEventListener('click', () => {
    lightboxModal.hidden = true;
  });
  lightboxModal.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') lightboxModal.hidden = true;
  });

  // Detail Modal Controls
  document.getElementById('close-detail-modal').addEventListener('click', closeDetailModal);
  document.getElementById('modal-dismiss-btn').addEventListener('click', closeDetailModal);
  document.getElementById('modal-inquire-btn').addEventListener('click', closeDetailModal);
  document.getElementById('detail-modal').addEventListener('click', (e) => {
    if (e.target.id === 'detail-modal') closeDetailModal();
  });

  // Add Project Modal Controls
  const addModal = document.getElementById('add-project-modal');
  document.getElementById('open-add-project-btn').addEventListener('click', () => {
    addModal.hidden = false;
  });
  document.getElementById('close-add-modal').addEventListener('click', () => {
    addModal.hidden = true;
  });
  document.getElementById('cancel-add-btn').addEventListener('click', () => {
    addModal.hidden = true;
  });
  addModal.addEventListener('click', (e) => {
    if (e.target.id === 'add-project-modal') addModal.hidden = true;
  });

  document.getElementById('add-project-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const newEntry = {
      id: 'proj-' + Date.now(),
      title: document.getElementById('proj-title').value.trim(),
      nic: document.getElementById('proj-nic').value,
      year: document.getElementById('proj-year').value.trim(),
      location: document.getElementById('proj-location').value.trim(),
      summary: document.getElementById('proj-summary').value.trim(),
      custom: true
    };
    portfolioItems.unshift(newEntry);
    savePortfolio();
    renderPortfolio();
    e.target.reset();
    addModal.hidden = true;
    showToast('New portfolio initiative added!');
  });

  // Inquiry Form Submission (Logs locally & posts via FormSubmit AJAX when hosted)
  const inquiryForm = document.getElementById('inquiry-form');
  const contactSubmit = document.getElementById('contactSubmit');
  const formMessage = document.getElementById('formMessage');

  inquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailVal = document.getElementById('sender-email').value.trim();
    document.getElementById('contactReplyTo').value = emailVal;

    const entry = {
      name: document.getElementById('sender-name').value.trim(),
      phone: document.getElementById('sender-phone').value.trim(),
      email: emailVal,
      department: document.getElementById('inquiry-department').value,
      message: document.getElementById('inquiry-message').value.trim(),
      submittedAt: new Date().toLocaleString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.INQUIRIES) || '[]');
      existing.unshift(entry);
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(existing));
    } catch {
      // Ignore storage error
    }

    renderInquiries();
    contactSubmit.disabled = true;
    contactSubmit.textContent = 'Sending...';

    try {
      const payload = Object.fromEntries(new FormData(inquiryForm).entries());
      const res = await fetch(inquiryForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        formMessage.textContent = 'Inquiry sent to manoj.belsar@gmail.com and logged below!';
      } else {
        formMessage.textContent = 'Inquiry saved locally. You can also email manoj.belsar@gmail.com directly.';
      }
    } catch {
      formMessage.textContent = 'Inquiry logged locally. When hosted online, it also forwards to manoj.belsar@gmail.com.';
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.textContent = 'Send Official Inquiry';
      inquiryForm.reset();
      showToast('Inquiry submitted!');
    }
  });

  // Clear Inquiries
  document.getElementById('clear-inquiries-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.INQUIRIES);
    renderInquiries();
    showToast('Inquiry log cleared.');
  });

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailModal();
      lightboxModal.hidden = true;
      addModal.hidden = true;
    }
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
