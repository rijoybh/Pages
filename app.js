/* ================================================
   JOBBOARD — app.js
   ================================================ */

// ── FREE-EMAIL BLOCKLIST ──────────────────────────────────────────────────────
const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com','yahoo.com','hotmail.com','outlook.com','aol.com',
  'icloud.com','mail.com','protonmail.com','yandex.com','zoho.com',
  'live.com','msn.com','me.com','inbox.com','gmx.com','rediffmail.com'
]);

function isBusinessEmail(email) {
  const domain = email.split('@')[1]?.toLowerCase();
  return domain && !FREE_EMAIL_DOMAINS.has(domain);
}

// ── SAMPLE JOB DATA ──────────────────────────────────────────────────────────
const SAMPLE_JOBS = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'NovaTech Solutions',
    logo: 'NT',
    color: '#4f46e5',
    category: 'Engineering',
    type: 'Full-time',
    location: 'San Francisco, CA',
    salaryMin: 130000,
    salaryMax: 160000,
    description: `We're looking for an experienced Frontend Engineer to join our product team.\n\nResponsibilities:\n• Build and maintain React-based web applications\n• Collaborate with design and backend teams\n• Mentor junior engineers\n• Contribute to frontend architecture decisions\n\nRequirements:\n• 5+ years of experience with React\n• Strong TypeScript skills\n• Experience with state management (Redux, Zustand)\n• Excellent communication skills\n\nBenefits:\n• Competitive salary & equity\n• Fully remote option available\n• Health, dental, and vision insurance\n• $2,000 annual learning budget`,
    posted: '2024-04-28',
    featured: true
  },
  {
    id: 2,
    title: 'Product Designer (UI/UX)',
    company: 'PixelCraft Studio',
    logo: 'PC',
    color: '#f59e0b',
    category: 'Design',
    type: 'Full-time',
    location: 'Remote',
    salaryMin: 95000,
    salaryMax: 125000,
    description: `Join our award-winning design team and shape the future of digital products.\n\nResponsibilities:\n• Own end-to-end product design from discovery to delivery\n• Conduct user research and usability testing\n• Create wireframes, prototypes, and high-fidelity mockups\n• Maintain and evolve our design system\n\nRequirements:\n• 4+ years of product design experience\n• Proficiency in Figma\n• Portfolio showcasing complex B2B products\n• Strong communication skills\n\nBenefits:\n• Remote-first culture\n• Top-tier design tools budget\n• Quarterly team retreats`,
    posted: '2024-04-25',
    featured: true
  },
  {
    id: 3,
    title: 'Growth Marketing Manager',
    company: 'Launchpad Inc.',
    logo: 'LP',
    color: '#10b981',
    category: 'Marketing',
    type: 'Full-time',
    location: 'New York, NY',
    salaryMin: 90000,
    salaryMax: 115000,
    description: `Drive user acquisition and retention across all our digital channels.\n\nResponsibilities:\n• Develop and execute multi-channel growth strategies\n• Manage paid acquisition on Google, Meta, and LinkedIn\n• A/B test landing pages and ad creative\n• Analyze funnel metrics and present insights to leadership\n\nRequirements:\n• 3+ years in growth or performance marketing\n• Hands-on experience with Google Analytics, Mixpanel, or similar\n• Strong analytical mindset\n• Experience in a SaaS environment preferred`,
    posted: '2024-04-22',
    featured: true
  },
  {
    id: 4,
    title: 'DevOps / Platform Engineer',
    company: 'CloudBridge Systems',
    logo: 'CB',
    color: '#06b6d4',
    category: 'Engineering',
    type: 'Full-time',
    location: 'Austin, TX',
    salaryMin: 125000,
    salaryMax: 155000,
    description: `Build and maintain the infrastructure that powers our SaaS platform.\n\nResponsibilities:\n• Design and manage AWS infrastructure using Terraform\n• Build and improve CI/CD pipelines\n• Monitor system health and respond to incidents\n• Collaborate with engineering teams on scalability\n\nRequirements:\n• 4+ years in DevOps or SRE roles\n• Strong AWS or GCP experience\n• Kubernetes expertise\n• Excellent scripting skills (Python, Bash)`,
    posted: '2024-04-20',
    featured: false
  },
  {
    id: 5,
    title: 'Sales Development Representative',
    company: 'Momentum CRM',
    logo: 'MC',
    color: '#8b5cf6',
    category: 'Sales',
    type: 'Full-time',
    location: 'Chicago, IL',
    salaryMin: 55000,
    salaryMax: 75000,
    description: `Kickstart your sales career by generating pipeline for our Account Executive team.\n\nResponsibilities:\n• Prospect and qualify outbound leads via email, phone, and LinkedIn\n• Run discovery calls to identify pain points\n• Maintain accurate CRM records in Salesforce\n• Meet and exceed monthly pipeline quotas\n\nRequirements:\n• 1+ year of SDR or sales experience\n• Excellent written and verbal communication\n• High energy and resilience\n• Familiarity with Salesforce or HubSpot`,
    posted: '2024-04-18',
    featured: false
  },
  {
    id: 6,
    title: 'Financial Analyst',
    company: 'Vertex Capital',
    logo: 'VC',
    color: '#ef4444',
    category: 'Finance',
    type: 'Full-time',
    location: 'Boston, MA',
    salaryMin: 85000,
    salaryMax: 110000,
    description: `Support investment decision-making with rigorous financial modeling and research.\n\nResponsibilities:\n• Build and maintain complex financial models\n• Prepare detailed investment memos and reports\n• Monitor portfolio company performance\n• Support due diligence for new investments\n\nRequirements:\n• 2+ years in investment banking, PE, or corporate finance\n• Advanced Excel & PowerPoint skills\n• CFA candidate preferred\n• Strong attention to detail`,
    posted: '2024-04-15',
    featured: false
  },
  {
    id: 7,
    title: 'HR Business Partner',
    company: 'PeoplePeak',
    logo: 'PP',
    color: '#f97316',
    category: 'HR',
    type: 'Full-time',
    location: 'Remote',
    salaryMin: 80000,
    salaryMax: 100000,
    description: `Partner with leadership teams to build a high-performance, people-first culture.\n\nResponsibilities:\n• Advise managers on performance management, org design, and employee relations\n• Lead talent management and succession planning initiatives\n• Drive DEI programs across the organisation\n• Analyse people data to inform strategy\n\nRequirements:\n• 5+ years in a HRBP or similar strategic HR role\n• SHRM-CP or PHR certification preferred\n• Experience in a fast-paced tech environment`,
    posted: '2024-04-12',
    featured: false
  },
  {
    id: 8,
    title: 'Backend Engineer (Python)',
    company: 'DataStream AI',
    logo: 'DS',
    color: '#0ea5e9',
    category: 'Engineering',
    type: 'Contract',
    location: 'Remote',
    salaryMin: 110000,
    salaryMax: 140000,
    description: `Build scalable APIs and data pipelines for our AI-powered analytics platform.\n\nResponsibilities:\n• Design and implement RESTful APIs using FastAPI\n• Build and optimise data pipelines with Apache Kafka\n• Write comprehensive unit and integration tests\n• Participate in architecture reviews\n\nRequirements:\n• 4+ years of Python backend development\n• Experience with PostgreSQL and Redis\n• Kafka or RabbitMQ experience\n• Strong understanding of distributed systems`,
    posted: '2024-04-10',
    featured: false
  },
  {
    id: 9,
    title: 'Operations Coordinator',
    company: 'SwiftLogix',
    logo: 'SL',
    color: '#84cc16',
    category: 'Operations',
    type: 'Part-time',
    location: 'Seattle, WA',
    salaryMin: 45000,
    salaryMax: 60000,
    description: `Support day-to-day operations and help streamline our logistics workflows.\n\nResponsibilities:\n• Coordinate with vendors, carriers, and internal teams\n• Monitor shipment status and resolve exceptions\n• Maintain operational documentation\n• Support process improvement initiatives\n\nRequirements:\n• 2+ years in operations or logistics coordination\n• Proficiency in MS Office and Google Workspace\n• Strong organisational skills\n• Experience with ERP systems a plus`,
    posted: '2024-04-08',
    featured: false
  },
  {
    id: 10,
    title: 'iOS Developer',
    company: 'AppForge Labs',
    logo: 'AF',
    color: '#6366f1',
    category: 'Engineering',
    type: 'Full-time',
    location: 'Los Angeles, CA',
    salaryMin: 115000,
    salaryMax: 145000,
    description: `Join our mobile team to build delightful iOS experiences used by millions.\n\nResponsibilities:\n• Develop new features for our flagship iOS app\n• Ensure high performance and code quality\n• Collaborate closely with designers and product managers\n• Write and maintain comprehensive tests\n\nRequirements:\n• 3+ years of Swift development\n• Experience with SwiftUI and UIKit\n• Understanding of Apple Human Interface Guidelines\n• App Store submission experience`,
    posted: '2024-04-06',
    featured: false
  },
  {
    id: 11,
    title: 'Content Marketing Specialist',
    company: 'GrowthLab Agency',
    logo: 'GL',
    color: '#ec4899',
    category: 'Marketing',
    type: 'Full-time',
    location: 'Remote',
    salaryMin: 60000,
    salaryMax: 80000,
    description: `Create compelling content that drives organic traffic and brand awareness.\n\nResponsibilities:\n• Write SEO-optimised blog posts, case studies, and white papers\n• Manage editorial calendar and content pipeline\n• Collaborate with designers on visual content\n• Track and report on content performance metrics\n\nRequirements:\n• 2+ years of content marketing experience\n• Strong writing and editing skills\n• Understanding of SEO best practices\n• Experience with WordPress and HubSpot`,
    posted: '2024-04-04',
    featured: false
  },
  {
    id: 12,
    title: 'Software Engineering Intern',
    company: 'InnovateCo',
    logo: 'IC',
    color: '#14b8a6',
    category: 'Engineering',
    type: 'Internship',
    location: 'San Jose, CA',
    salaryMin: 30000,
    salaryMax: 45000,
    description: `A 3-month summer internship for aspiring software engineers.\n\nResponsibilities:\n• Contribute to real product features alongside senior engineers\n• Participate in code reviews and team stand-ups\n• Complete an independent project presented at the intern showcase\n\nRequirements:\n• Currently enrolled in a CS or related degree programme\n• Proficiency in at least one programming language\n• Eagerness to learn and grow\n• Available June – August 2024`,
    posted: '2024-04-02',
    featured: false
  }
];

// Merge with any user-posted jobs stored in localStorage
function getAllJobs() {
  const stored = JSON.parse(localStorage.getItem('jb_jobs') || '[]');
  return [...stored, ...SAMPLE_JOBS];
}

// ── AUTH (localStorage-based demo) ───────────────────────────────────────────
function getAccounts() { return JSON.parse(localStorage.getItem('jb_accounts') || '[]'); }
function saveAccounts(a) { localStorage.setItem('jb_accounts', JSON.stringify(a)); }
function getCurrentUser() { return JSON.parse(localStorage.getItem('jb_user') || 'null'); }
function saveCurrentUser(u) { localStorage.setItem('jb_user', JSON.stringify(u)); }

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(msg, type = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ── MODAL HELPERS ─────────────────────────────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

document.addEventListener('click', e => {
  // Close button
  if (e.target.matches('.modal-close') || e.target.closest('.modal-close')) {
    const id = e.target.dataset.close || e.target.closest('.modal-close').dataset.close;
    closeModal(id);
  }
  // Click backdrop
  if (e.target.matches('.modal-overlay')) {
    e.target.classList.remove('open');
  }
  // Switch between modals
  if (e.target.matches('.switch-modal')) {
    e.preventDefault();
    const from = e.target.dataset.from;
    const to = e.target.dataset.to;
    closeModal(from);
    setTimeout(() => openModal(to), 150);
  }
  // Nav: open register
  if (e.target.id === 'open-register' || e.target.id === 'mob-register'
      || e.target.id === 'footer-register' || e.target.id === 'banner-register'
      || e.target.id === 'cta-register') {
    e.preventDefault();
    const user = getCurrentUser();
    if (user) openModal('post-job-modal');
    else openModal('register-modal');
  }
  // Nav: open login
  if (e.target.id === 'open-login' || e.target.id === 'mob-login'
      || e.target.id === 'footer-login') {
    e.preventDefault();
    openModal('login-modal');
  }
  // Hamburger
  if (e.target.id === 'hamburger' || e.target.closest('#hamburger')) {
    const mm = document.getElementById('mobile-menu');
    if (mm) mm.classList.toggle('open');
  }
});

// ── REGISTER ─────────────────────────────────────────────────────────────────
function handleRegister(e) {
  e.preventDefault();
  const errEl = document.getElementById('register-error');
  errEl.textContent = '';

  const company  = document.getElementById('reg-company').value.trim();
  const email    = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;
  const password2 = document.getElementById('reg-password2').value;

  if (!isBusinessEmail(email)) {
    errEl.textContent = 'Please use a business email address (not gmail, yahoo, etc.).';
    return;
  }
  if (password !== password2) {
    errEl.textContent = 'Passwords do not match.';
    return;
  }
  const accounts = getAccounts();
  if (accounts.find(a => a.email === email)) {
    errEl.textContent = 'An account with this email already exists.';
    return;
  }
  const user = { company, email, password };
  accounts.push(user);
  saveAccounts(accounts);
  saveCurrentUser({ company, email });
  closeModal('register-modal');
  showToast(`Welcome, ${company}! Account created.`, 'success');
  updateNavForLoggedIn();
}

// ── LOGIN ─────────────────────────────────────────────────────────────────────
function handleLogin(e) {
  e.preventDefault();
  const errEl = document.getElementById('login-error');
  errEl.textContent = '';

  const email    = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const accounts = getAccounts();
  const user = accounts.find(a => a.email === email && a.password === password);
  if (!user) {
    errEl.textContent = 'Invalid email or password.';
    return;
  }
  saveCurrentUser({ company: user.company, email: user.email });
  closeModal('login-modal');
  showToast(`Welcome back, ${user.company}!`, 'success');
  updateNavForLoggedIn();
}

// ── NAV STATE ─────────────────────────────────────────────────────────────────
function updateNavForLoggedIn() {
  const user = getCurrentUser();
  const loginBtns = document.querySelectorAll('#open-login, #mob-login, #footer-login');
  const postBtns  = document.querySelectorAll('#open-register, #mob-register, #footer-register, #cta-register, #banner-register');
  if (user) {
    loginBtns.forEach(b => { b.textContent = user.company; });
    postBtns.forEach(b => { b.textContent = 'Post a Job'; });
  }
}

// ── POST JOB ─────────────────────────────────────────────────────────────────
function handlePostJob(e) {
  e.preventDefault();
  const errEl = document.getElementById('post-job-error');
  errEl.textContent = '';

  const user = getCurrentUser();
  if (!user) { errEl.textContent = 'Please log in first.'; return; }

  const title    = document.getElementById('pj-title').value.trim();
  const category = document.getElementById('pj-category').value;
  const type     = document.getElementById('pj-type').value;
  const location = document.getElementById('pj-location').value.trim();
  const salMin   = parseInt(document.getElementById('pj-salary-min').value) || 0;
  const salMax   = parseInt(document.getElementById('pj-salary-max').value) || 0;
  const desc     = document.getElementById('pj-description').value.trim();

  const jobs = JSON.parse(localStorage.getItem('jb_jobs') || '[]');
  const initials = user.company.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
  const colors = ['#4f46e5','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f97316'];
  const color = colors[jobs.length % colors.length];

  jobs.unshift({
    id: Date.now(),
    title, category, type, location,
    salaryMin: salMin, salaryMax: salMax,
    description: desc,
    company: user.company,
    logo: initials,
    color,
    posted: new Date().toISOString().slice(0,10),
    featured: false
  });
  localStorage.setItem('jb_jobs', JSON.stringify(jobs));
  closeModal('post-job-modal');
  showToast('Job published successfully!', 'success');
  document.getElementById('post-job-form').reset();
  if (typeof renderJobListings === 'function') renderJobListings();
}

// ── FORMAT HELPERS ────────────────────────────────────────────────────────────
function formatSalary(min, max) {
  const fmt = n => n >= 1000 ? '$' + Math.round(n/1000) + 'k' : '$' + n;
  if (!min && !max) return '';
  if (min && max) return fmt(min) + ' – ' + fmt(max);
  if (min) return fmt(min) + '+';
  return 'Up to ' + fmt(max);
}

function timeAgo(dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return diff + ' days ago';
  if (diff < 30) return Math.floor(diff/7) + 'w ago';
  return Math.floor(diff/30) + 'mo ago';
}

// ── JOB CARD HTML ─────────────────────────────────────────────────────────────
function buildJobCard(job, variant = 'grid') {
  const salary = formatSalary(job.salaryMin, job.salaryMax);
  const isRemote = job.location.toLowerCase().includes('remote') || job.type === 'Remote';
  return `
    <div class="job-card ${variant === 'list' ? 'list' : ''}" onclick="openJobDetail(${job.id})">
      <div class="job-card-header">
        <div class="company-logo" style="background:${job.color}">${job.logo}</div>
        <div class="job-card-title">
          <h3>${escHtml(job.title)}</h3>
          <p>${escHtml(job.company)} &bull; ${escHtml(job.location)}</p>
        </div>
      </div>
      <div class="job-card-tags">
        <span class="tag type">${escHtml(job.type)}</span>
        <span class="tag">${escHtml(job.category)}</span>
        ${isRemote ? '<span class="tag remote">Remote</span>' : ''}
      </div>
      ${salary ? `<div class="job-card-salary">${salary}</div>` : ''}
      <div class="job-card-footer">
        <span class="job-card-location">${escHtml(job.location)}</span>
        <span class="job-card-date">${timeAgo(job.posted)}</span>
      </div>
    </div>`;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

// ── FEATURED JOBS (home page) ─────────────────────────────────────────────────
function renderFeaturedJobs() {
  const container = document.getElementById('featured-jobs-container');
  if (!container) return;
  const featured = getAllJobs().slice(0, 6);
  container.innerHTML = featured.map(j => buildJobCard(j)).join('');
}

// ── JOB LISTINGS PAGE ─────────────────────────────────────────────────────────
const PAGE_SIZE = 8;
let currentPage = 1;
let filteredJobs = [];

function applyFilters() {
  const keyword  = (document.getElementById('filter-keyword')?.value || '').toLowerCase();
  const type     = (document.getElementById('filter-type')?.value || '').toLowerCase();
  const category = (document.getElementById('filter-category')?.value || '').toLowerCase();
  const location = (document.getElementById('filter-location')?.value || '').toLowerCase();
  const salMin   = parseInt(document.getElementById('filter-salary-min')?.value) || 0;
  const salMax   = parseInt(document.getElementById('filter-salary-max')?.value) || Infinity;
  const sortBy   = document.getElementById('sort-by')?.value || 'newest';

  filteredJobs = getAllJobs().filter(j => {
    if (keyword && !(
      j.title.toLowerCase().includes(keyword) ||
      j.company.toLowerCase().includes(keyword) ||
      j.category.toLowerCase().includes(keyword) ||
      j.description.toLowerCase().includes(keyword)
    )) return false;
    if (type && j.type.toLowerCase() !== type) return false;
    if (category && j.category.toLowerCase() !== category) return false;
    if (location && !j.location.toLowerCase().includes(location)) return false;
    if (salMin && j.salaryMax && j.salaryMax < salMin) return false;
    if (salMax !== Infinity && j.salaryMin && j.salaryMin > salMax) return false;
    return true;
  });

  filteredJobs.sort((a, b) => {
    if (sortBy === 'salary-high') return (b.salaryMax || 0) - (a.salaryMax || 0);
    if (sortBy === 'salary-low') return (a.salaryMin || 0) - (b.salaryMin || 0);
    if (sortBy === 'alpha') return a.title.localeCompare(b.title);
    return new Date(b.posted) - new Date(a.posted);
  });

  currentPage = 1;
  renderPage();
}

function clearFilters() {
  document.getElementById('filter-keyword').value = '';
  document.getElementById('filter-type').value = '';
  document.getElementById('filter-category').value = '';
  document.getElementById('filter-location').value = '';
  document.getElementById('filter-salary-min').value = '';
  document.getElementById('filter-salary-max').value = '';
  document.getElementById('sort-by').value = 'newest';
  applyFilters();
}

function renderPage() {
  const container = document.getElementById('job-listings-container');
  const countEl   = document.getElementById('results-count');
  const pagEl     = document.getElementById('pagination');
  if (!container) return;

  const total = filteredJobs.length;
  const pages = Math.ceil(total / PAGE_SIZE) || 1;
  currentPage = Math.min(currentPage, pages);
  const slice = filteredJobs.slice((currentPage-1)*PAGE_SIZE, currentPage*PAGE_SIZE);

  countEl.textContent = `${total} job${total !== 1 ? 's' : ''} found`;

  if (slice.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--gray-400)">
      <div style="font-size:3rem;margin-bottom:12px">&#128269;</div>
      <p style="font-size:1.1rem;font-weight:600;color:var(--gray-600)">No jobs match your filters</p>
      <p style="margin-top:6px">Try broadening your search or clearing some filters.</p>
    </div>`;
    pagEl.innerHTML = '';
    return;
  }

  container.innerHTML = slice.map(j => buildJobCard(j, 'list')).join('');

  // Pagination
  let pag = '';
  if (pages > 1) {
    if (currentPage > 1) pag += `<button class="page-btn" onclick="goPage(${currentPage-1})">&laquo;</button>`;
    for (let i = 1; i <= pages; i++) {
      pag += `<button class="page-btn${i===currentPage?' active':''}" onclick="goPage(${i})">${i}</button>`;
    }
    if (currentPage < pages) pag += `<button class="page-btn" onclick="goPage(${currentPage+1})">&raquo;</button>`;
  }
  pagEl.innerHTML = pag;
}

function goPage(n) {
  currentPage = n;
  renderPage();
  document.querySelector('.results-area')?.scrollIntoView({behavior:'smooth', block:'start'});
}

function renderJobListings() {
  applyFilters();
}

// ── JOB DETAIL MODAL ──────────────────────────────────────────────────────────
let activeJobId = null;

function openJobDetail(id) {
  const job = getAllJobs().find(j => j.id === id);
  if (!job) return;
  activeJobId = id;
  const salary = formatSalary(job.salaryMin, job.salaryMax);
  const isRemote = job.location.toLowerCase().includes('remote') || job.type === 'Remote';

  document.getElementById('job-detail-content').innerHTML = `
    <div class="job-detail-badge">
      <div class="company-logo" style="background:${job.color}">${escHtml(job.logo)}</div>
      <div class="job-detail-info">
        <h2>${escHtml(job.title)}</h2>
        <p>${escHtml(job.company)} &bull; Posted ${timeAgo(job.posted)}</p>
      </div>
    </div>
    <div class="job-detail-meta">
      <span class="tag type">${escHtml(job.type)}</span>
      <span class="tag">${escHtml(job.category)}</span>
      <span class="tag">${escHtml(job.location)}</span>
      ${isRemote ? '<span class="tag remote">Remote</span>' : ''}
      ${salary ? `<span class="tag" style="color:var(--success);background:#d1fae5">${salary}/yr</span>` : ''}
    </div>
    <div class="job-detail-description">
      <h4>About the Role</h4>
      <p>${escHtml(job.description)}</p>
    </div>`;

  openModal('job-detail-modal');
}

function applyToJob() {
  showToast('Application submitted! The employer will be in touch.', 'success');
  closeModal('job-detail-modal');
}

// ── CONTACT FORM ──────────────────────────────────────────────────────────────
function handleContact(e) {
  e.preventDefault();
  const errEl = document.getElementById('contact-error');
  const sucEl = document.getElementById('contact-success');
  const btn   = document.getElementById('contact-submit');
  errEl.textContent = '';
  sucEl.textContent = '';

  const name    = document.getElementById('contact-name').value.trim();
  const email   = document.getElementById('contact-email').value.trim();
  const subject = document.getElementById('contact-subject').value;
  const message = document.getElementById('contact-message').value.trim();
  const privacy = document.getElementById('contact-privacy').checked;

  if (!name || !email || !subject || !message) {
    errEl.textContent = 'Please fill in all required fields.';
    return;
  }
  if (!privacy) {
    errEl.textContent = 'Please accept the privacy policy to continue.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending…';
  setTimeout(() => {
    sucEl.textContent = 'Thank you! Your message has been received. We\'ll get back to you within 1 business day.';
    document.getElementById('contact-form').reset();
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }, 1200);
}

// ── INIT ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateNavForLoggedIn();
});
