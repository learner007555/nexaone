/* ============================================================
   NEXAONE — ACCOUNT PAGE SCRIPT
   - Left sidebar only when logged in (right drawer hidden)
   - Hide / Unhide balance toggle with localStorage memory
   - Email verification on signup (phone optional)
   - Real dashboard views & transactions
   ============================================================ */

window.NEXAONE_FALLBACK_LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#C9144E"/>
        <stop offset="55%" stop-color="#8A0B31"/>
        <stop offset="100%" stop-color="#4B0419"/>
      </linearGradient>
      <linearGradient id="nGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF8CC6"/>
        <stop offset="45%" stop-color="#EC2077"/>
        <stop offset="100%" stop-color="#9E1444"/>
      </linearGradient>
      <linearGradient id="nGrad2" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFB8DC"/>
        <stop offset="100%" stop-color="#D61A6B"/>
      </linearGradient>
    </defs>
    <rect x="20" y="20" width="360" height="360" rx="82" fill="url(#bg)" stroke="#F43B8C" stroke-width="5"/>
    <path d="M120 265 V135 C120 118 138 112 150 125 L245 225 C255 236 270 228 270 212 V115 H310 V245 C310 262 292 268 280 255 L185 155 C175 144 160 152 160 168 V265 Z" fill="url(#nGrad)"/>
    <path d="M230 115 H270 V170 L230 145 Z" fill="url(#nGrad2)" opacity="0.9"/>
    <path d="M90 250 C130 290 240 290 305 220" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
    <circle cx="305" cy="220" r="11" fill="#FFFFFF"/>
    <path d="M322 190 C332 198 332 212 322 220" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    <path d="M332 180 C348 196 348 214 332 230" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    <path d="M342 170 C364 194 364 216 342 240" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    <text x="200" y="318" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-weight="800" font-size="52" fill="#FFFFFF">Nexa<tspan fill="#FF4FA3">one</tspan></text>
    <text x="200" y="348" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="500" font-size="19" fill="#FFFFFF">— Connect, Access, Subscribe —</text>
  </svg>
`);

function initLogoFallback(){
  document.querySelectorAll('.logo-mark img').forEach(img => {
    img.addEventListener('error', () => {
      img.onerror = null;
      img.src = window.NEXAONE_FALLBACK_LOGO;
    });
  });
}

const DB = {
  users:        () => JSON.parse(localStorage.getItem('nexaone_users') || '[]'),
  saveUsers:    (u) => localStorage.setItem('nexaone_users', JSON.stringify(u)),
  session:      () => JSON.parse(localStorage.getItem('nexaone_session') || 'null'),
  saveSession:  (s) => localStorage.setItem('nexaone_session', JSON.stringify(s)),
  clearSession: () => localStorage.removeItem('nexaone_session'),
  orders:       () => JSON.parse(localStorage.getItem('nexaone_orders') || '[]'),
  saveOrders:   (o) => localStorage.setItem('nexaone_orders', JSON.stringify(o)),
  getBalance:   (userId) => parseFloat(localStorage.getItem(`nexaone_balance_${userId}`) || '0'),
  setBalance:   (userId, val) => localStorage.setItem(`nexaone_balance_${userId}`, String(val)),
  balanceHidden:() => localStorage.getItem('nexaone_balance_hidden') === '1',
  setBalanceHidden:(v) => localStorage.setItem('nexaone_balance_hidden', v ? '1' : '0')
};

function hashPassword(str){
  let h = 0;
  for (let i = 0; i < str.length; i++){
    h = ((h << 5) - h) + str.charCodeAt(i);
    h |= 0;
  }
  return 'h' + Math.abs(h).toString(36);
}

const RULES = {
  phone: /^(\+?234|0)[789][01]\d{8}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  name:  /^[a-zA-Z\s'-]{2,60}$/
};

function setError(input, msg){
  const g = input.closest('.form-group');
  if(!g) return;
  g.classList.remove('valid'); g.classList.add('has-error');
  const e = g.querySelector('.error-msg');
  if(e) e.textContent = msg;
}
function clearError(input){
  const g = input.closest('.form-group');
  if(!g) return;
  g.classList.remove('has-error'); g.classList.add('valid');
  const e = g.querySelector('.error-msg');
  if(e) e.textContent = '';
}
function resetField(input){
  const g = input.closest('.form-group');
  if(!g) return;
  g.classList.remove('has-error','valid');
  const e = g.querySelector('.error-msg');
  if(e) e.textContent = '';
}
function showStatus(el, type, msg){
  if(!el) return;
  el.className = `form-status show ${type}`;
  el.textContent = msg;
}
function hideStatus(el){
  if(!el) return;
  el.className = 'form-status';
  el.textContent = '';
}

/* Mobile nav (right drawer) — ONLY used when logged OUT */
function initMobileNav(){
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const overlay   = document.getElementById('overlay');
  const closeNav  = document.getElementById('closeNav');
  if(!hamburger || !mobileNav) return;

  const open = () => {
    mobileNav.classList.add('open');
    overlay.style.display = 'block';
    requestAnimationFrame(() => overlay.classList.add('show'));
    hamburger.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    mobileNav.classList.remove('open');
    overlay.classList.remove('show');
    setTimeout(() => overlay.style.display = 'none', 300);
    hamburger.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', open);
  closeNav.addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.querySelectorAll('.mobile-nav a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });
}

function initNavbarScroll(){
  const navbar = document.getElementById('navbar');
  if(!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive:true });
}

function initFooterYear(){
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
}

/* Left Sidebar Drawer for logged-in Dashboard */
function initDashboardSidebar(){
  const sidebar = document.getElementById('dashSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const openBtn = document.getElementById('dashMenuBtn');
  const closeBtn = document.getElementById('sidebarCloseBtn');
  if(!sidebar) return;

  const open = () => {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    if(openBtn) openBtn.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    if(openBtn) openBtn.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  };

  if(openBtn) openBtn.addEventListener('click', open);
  if(closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });

  document.querySelectorAll('.sidebar-link[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchDashboardView(btn.dataset.view);
      close();
    });
  });

  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchDashboardView(btn.dataset.goto);
      close();
    });
  });
}

function switchDashboardView(viewName){
  document.querySelectorAll('.dash-view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if(target) target.classList.add('active');

  document.querySelectorAll('.sidebar-link[data-view]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior:'smooth' });
}

/* Auth Tabs */
function initAuthTabs(){
  const tabs = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('.auth-form');
  if(!tabs.length) return;

  const switchTo = (target) => {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === target));
    forms.forEach(f => f.classList.toggle('active', f.dataset.form === target));
  };

  tabs.forEach(t => t.addEventListener('click', () => switchTo(t.dataset.tab)));
  document.querySelectorAll('[data-switch]').forEach(b => {
    b.addEventListener('click', () => switchTo(b.dataset.switch));
  });

  if(location.hash === '#signup') switchTo('signup');
  else if(location.hash === '#login') switchTo('login');
}

function initPasswordToggles(){
  document.querySelectorAll('.toggle-pw').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      if(!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.classList.toggle('active', show);
    });
  });
}

function initPasswordStrength(){
  const pw = document.getElementById('signupPassword');
  const meter = document.getElementById('pwStrength');
  const hint = document.getElementById('pwHint');
  if(!pw || !meter) return;

  const score = (val) => {
    let s = 0;
    if(val.length >= 6) s++;
    if(val.length >= 10) s++;
    if(/[A-Z]/.test(val) && /[a-z]/.test(val)) s++;
    if(/\d/.test(val) && /[^A-Za-z0-9]/.test(val)) s++;
    return Math.min(s, 4);
  };

  pw.addEventListener('input', () => {
    const lvl = score(pw.value);
    meter.setAttribute('data-level', lvl);
    const hints = [
      'Use at least 6 characters',
      'Weak — add more characters',
      'Fair — mix upper and lower case',
      'Good — add a number or symbol',
      'Strong password 💪'
    ];
    hint.textContent = hints[lvl];
  });
}

/* Email Verification Modal Flow */
let pendingUser = null;
let pendingVerificationCode = null;

function initVerifyModal(){
  const overlay = document.getElementById('verifyOverlay');
  const closeBtn = document.getElementById('verifyClose');
  const form = document.getElementById('verifyForm');
  const codeInput = document.getElementById('verifyCode');
  const status = document.getElementById('verifyStatus');
  const demoDisplay = document.getElementById('demoCodeDisplay');
  if(!overlay || !form) return;

  const close = () => {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    form.reset();
    hideStatus(status);
    resetField(codeInput);
  };

  if(closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if(e.target === overlay) close(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && overlay.classList.contains('show')) close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const entered = codeInput.value.trim();

    if(!entered){ setError(codeInput, 'Enter the 6-digit code'); return; }
    if(entered !== pendingVerificationCode){
      setError(codeInput, 'Incorrect verification code');
      return;
    }
    clearError(codeInput);

    if(!pendingUser) return;

    const users = DB.users();
    users.push(pendingUser);
    DB.saveUsers(users);
    DB.saveSession({ id: pendingUser.id, email: pendingUser.email });

    if(localStorage.getItem(`nexaone_balance_${pendingUser.id}`) === null){
      DB.setBalance(pendingUser.id, 5000);
    }

    showStatus(status, 'success', '✅ Email verified! Account activated. Redirecting...');

    setTimeout(() => {
      close();
      pendingUser = null;
      pendingVerificationCode = null;
      const signupForm = document.getElementById('signupForm');
      if(signupForm){
        signupForm.reset();
        signupForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('valid','has-error'));
      }
      updateAuthUI();
      window.scrollTo({ top: 0, behavior:'smooth' });
    }, 900);
  });

  window.__openVerifyModal = (user, code) => {
    pendingUser = user;
    pendingVerificationCode = code;
    if(demoDisplay) demoDisplay.textContent = code;
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    setTimeout(() => codeInput.focus(), 150);
  };
}

/* Signup (phone optional + email verification) */
function initSignupForm(){
  const form = document.getElementById('signupForm');
  if(!form) return;
  const status = document.getElementById('signupStatus');

  const fn = document.getElementById('signupFirstName');
  const ln = document.getElementById('signupLastName');
  const em = document.getElementById('signupEmail');
  const ph = document.getElementById('signupPhone');
  const pw = document.getElementById('signupPassword');
  const cf = document.getElementById('signupConfirm');
  const tc = document.getElementById('termsCheck');
  const ref = document.getElementById('signupReferral');
  const termsErr = form.querySelector('.error-msg[data-for="termsCheck"]');

  [fn, ln, em, ph, pw, cf].forEach(f => {
    f.addEventListener('input', () => resetField(f));
    f.addEventListener('change', () => resetField(f));
  });
  tc.addEventListener('change', () => { if(termsErr) termsErr.textContent = ''; });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    let valid = true;

    if(!fn.value.trim()){ setError(fn,'Enter your first name'); valid = false; }
    else if(!RULES.name.test(fn.value.trim())){ setError(fn,'Enter a valid name'); valid = false; }
    else clearError(fn);

    if(!ln.value.trim()){ setError(ln,'Enter your last name'); valid = false; }
    else if(!RULES.name.test(ln.value.trim())){ setError(ln,'Enter a valid name'); valid = false; }
    else clearError(ln);

    if(!em.value.trim()){ setError(em,'Enter your email'); valid = false; }
    else if(!RULES.email.test(em.value.trim())){ setError(em,'Enter a valid email address'); valid = false; }
    else if(DB.users().some(u => u.email.toLowerCase() === em.value.trim().toLowerCase())){
      setError(em,'This email is already registered'); valid = false;
    } else clearError(em);

    if(ph.value.trim() && !RULES.phone.test(ph.value.trim())){
      setError(ph,'Enter a valid Nigerian phone number');
      valid = false;
    } else {
      resetField(ph);
    }

    if(!pw.value){ setError(pw,'Enter a password'); valid = false; }
    else if(pw.value.length < 6){ setError(pw,'Password must be at least 6 characters'); valid = false; }
    else clearError(pw);

    if(!cf.value){ setError(cf,'Confirm your password'); valid = false; }
    else if(cf.value !== pw.value){ setError(cf,'Passwords do not match'); valid = false; }
    else clearError(cf);

    if(!tc.checked){
      if(termsErr) termsErr.textContent = 'You must accept the terms to continue';
      valid = false;
    }

    if(!valid){
      const first = form.querySelector('.has-error input, .has-error select');
      if(first) first.focus();
      return;
    }

    const id = 'NEXA-' + Date.now().toString().slice(-6);
    const newUser = {
      id,
      firstName: fn.value.trim(),
      lastName: ln.value.trim(),
      email: em.value.trim().toLowerCase(),
      phone: ph.value.trim() || '',
      referralCode: id,
      referredBy: ref.value.trim(),
      password: hashPassword(pw.value),
      createdAt: new Date().toISOString(),
      verified: true
    };

    const code = String(Math.floor(100000 + Math.random() * 900000));
    showStatus(status, 'success', `📧 Verification code sent to ${newUser.email}. Enter it to activate your account.`);

    if(window.__openVerifyModal){
      window.__openVerifyModal(newUser, code);
    }
  });
}

/* Login */
function initLoginForm(){
  const form = document.getElementById('loginForm');
  if(!form) return;
  const status = document.getElementById('loginStatus');
  const em = document.getElementById('loginEmail');
  const pw = document.getElementById('loginPassword');

  [em, pw].forEach(f => {
    f.addEventListener('input', () => resetField(f));
    f.addEventListener('change', () => resetField(f));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    let valid = true;

    if(!em.value.trim()){ setError(em,'Enter your email'); valid = false; }
    else if(!RULES.email.test(em.value.trim())){ setError(em,'Enter a valid email address'); valid = false; }
    else clearError(em);

    if(!pw.value){ setError(pw,'Enter your password'); valid = false; }
    else clearError(pw);

    if(!valid){
      const first = form.querySelector('.has-error input');
      if(first) first.focus();
      return;
    }

    const user = DB.users().find(u => u.email === em.value.trim().toLowerCase());
    if(!user){ setError(em,'No account found with this email'); return; }
    if(user.password !== hashPassword(pw.value)){ setError(pw,'Incorrect password'); return; }

    DB.saveSession({ id: user.id, email: user.email });
    showStatus(status,'success',`✅ Welcome back, ${user.firstName}!`);

    setTimeout(() => {
      form.reset();
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('valid','has-error'));
      updateAuthUI();
      window.scrollTo({ top: 0, behavior:'smooth' });
    }, 600);
  });
}

/* Forgot Password */
function initForgotPassword(){
  const overlay = document.getElementById('forgotOverlay');
  const openBtn = document.getElementById('forgotLink');
  const closeBtn = document.getElementById('forgotClose');
  const form = document.getElementById('forgotForm');
  const status = document.getElementById('forgotStatus');
  const email = document.getElementById('forgotEmail');
  if(!overlay || !openBtn) return;

  const open = () => {
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    setTimeout(() => email.focus(), 100);
  };
  const close = () => {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    form.reset(); hideStatus(status); resetField(email);
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if(e.target === overlay) close(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && overlay.classList.contains('show')) close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    if(!email.value.trim()){ setError(email,'Enter your email'); return; }
    if(!RULES.email.test(email.value.trim())){ setError(email,'Enter a valid email address'); return; }
    clearError(email);

    showStatus(status,'success','✅ If an account exists with this email, a reset link has been sent.');
    setTimeout(() => close(), 2500);
  });
}

/* ============================================================
   BALANCE HIDE / UNHIDE TOGGLE
   ============================================================ */
let currentUserBalance = 0;

function renderBalanceDisplay(){
  const el = document.getElementById('statBalance');
  const eyeOpen = document.getElementById('eyeOpenIcon');
  const eyeClosed = document.getElementById('eyeClosedIcon');
  if(!el) return;

  const hidden = DB.balanceHidden();
  if(hidden){
    el.textContent = '₦ ••••••••';
    if(eyeOpen) eyeOpen.classList.add('hidden');
    if(eyeClosed) eyeClosed.classList.remove('hidden');
  } else {
    el.textContent = '₦ ' + currentUserBalance.toLocaleString('en-NG', { minimumFractionDigits:2 });
    if(eyeOpen) eyeOpen.classList.remove('hidden');
    if(eyeClosed) eyeClosed.classList.add('hidden');
  }
}

function initBalanceToggle(){
  const btn = document.getElementById('toggleBalanceBtn');
  if(!btn) return;
  btn.addEventListener('click', () => {
    const next = !DB.balanceHidden();
    DB.setBalanceHidden(next);
    renderBalanceDisplay();
  });
}

/* ============================================================
   REAL DASHBOARD TRANSACTION ENGINE
   ============================================================ */
function getCurrentUser(){
  const session = DB.session();
  if(!session) return null;
  return DB.users().find(u => u.id === session.id) || null;
}

function recordTransaction(user, type, details, amount, direction = 'debit'){
  const orders = DB.orders();
  const tx = {
    id: 'TX-' + Date.now().toString().slice(-6),
    userId: user.id,
    email: user.email,
    service: type,
    provider: details.provider || 'NexaOne',
    recipient: details.recipient || '—',
    meta: details.meta || '',
    amount: Number(amount),
    direction,
    status: 'Completed',
    date: new Date().toISOString()
  };
  orders.push(tx);
  DB.saveOrders(orders);
  return tx;
}

function refreshDashboard(user){
  if(!user) return;
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };

  set('dashName', user.firstName);
  set('dashEmail', user.email);
  set('dashAvatar', user.firstName.charAt(0).toUpperCase());
  set('profileAvatar', user.firstName.charAt(0).toUpperCase());
  set('profileFullName', `${user.firstName} ${user.lastName}`);
  set('profileId', user.id || 'NEXA-000000');
  set('referralCode', user.referralCode || user.id || 'NEXA-000000');

  const pf = document.getElementById('profileFirstName');
  const pl = document.getElementById('profileLastName');
  const pp = document.getElementById('profilePhone');
  const pe = document.getElementById('profileEmail');
  if(pf) pf.value = user.firstName || '';
  if(pl) pl.value = user.lastName || '';
  if(pp) pp.value = user.phone || '';
  if(pe) pe.value = user.email || '';

  const txList = DB.orders().filter(o => o.userId === user.id || o.email === user.email);
  const spent = txList.filter(t => t.direction !== 'credit').reduce((s, t) => s + (parseFloat(t.amount) || 0), 0);
  const telecom = txList.filter(t => ['Airtime','Data','SMS Units'].includes(t.service)).length;
  const bills = txList.filter(t => ['Electricity','Cable TV','Result Checker'].includes(t.service)).length;

  currentUserBalance = DB.getBalance(user.id);
  renderBalanceDisplay();

  set('statOrders', txList.length);
  set('statSpent', '₦ ' + spent.toLocaleString('en-NG', { minimumFractionDigits:2 }));
  set('statTelecom', `${telecom} orders`);
  set('statBills', `${bills} orders`);

  const referred = DB.users().filter(u => (u.referredBy || '').toLowerCase() === (user.referralCode || '').toLowerCase()).length;
  set('statReferrals', referred);
  set('statReferralBonus', '₦ ' + (referred * 100).toLocaleString('en-NG', { minimumFractionDigits:2 }));

  const recentEl = document.getElementById('dashRecentList');
  if(recentEl){
    if(txList.length === 0){
      recentEl.innerHTML = '<p class="empty-msg">No transactions yet. Fund your wallet and buy a service to see live records here.</p>';
    } else {
      recentEl.innerHTML = txList.slice(-4).reverse().map(tx => renderTxItem(tx)).join('');
    }
  }

  const allEl = document.getElementById('allTransactionsList');
  if(allEl){
    if(txList.length === 0){
      allEl.innerHTML = '<p class="empty-msg">No transactions yet.</p>';
    } else {
      allEl.innerHTML = txList.slice().reverse().map(tx => renderTxItem(tx)).join('');
    }
  }
}

function renderTxItem(tx){
  const dateStr = tx.date ? new Date(tx.date).toLocaleDateString('en-NG', { month:'short', day:'numeric', year:'numeric' }) : '—';
  const isCredit = tx.direction === 'credit';
  return `
    <div class="order-item">
      <div>
        <div class="order-id">${tx.id} • ${dateStr}</div>
        <div class="order-main">${tx.service}</div>
        <div class="order-meta">${tx.provider} • ${tx.recipient}${tx.meta ? ' • ' + tx.meta : ''}</div>
      </div>
      <div class="order-right">
        <div class="order-amount ${isCredit ? 'credit' : ''}">${isCredit ? '+' : '-'}₦${(parseFloat(tx.amount) || 0).toLocaleString()}</div>
        <span class="order-status completed">${tx.status || 'Completed'}</span>
      </div>
    </div>
  `;
}

function debitWallet(user, amount, serviceLabel, details, statusEl, form){
  const balance = DB.getBalance(user.id);
  if(amount > balance){
    showStatus(statusEl, 'error', `Insufficient wallet balance. You have ₦${balance.toLocaleString()}, need ₦${amount.toLocaleString()}. Please fund your wallet.`);
    return false;
  }
  DB.setBalance(user.id, balance - amount);
  recordTransaction(user, serviceLabel, details, amount, 'debit');
  refreshDashboard(user);
  showStatus(statusEl, 'success', `✅ ${serviceLabel} successful! ₦${amount.toLocaleString()} deducted from your wallet.`);
  if(form) form.reset();
  return true;
}

/* Buy Airtime */
function initAirtimeForm(){
  const form = document.getElementById('airtimeForm');
  if(!form) return;
  const status = document.getElementById('airtimeStatus');
  let selectedNet = 'MTN';

  document.querySelectorAll('#airtimeNetworks .net-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#airtimeNetworks .net-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedNet = pill.dataset.net;
    });
  });

  document.querySelectorAll('#view-airtime .amt-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const input = document.getElementById('airtimeAmount');
      if(input) input.value = chip.dataset.amt;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const phone = document.getElementById('airtimePhone');
    const amount = document.getElementById('airtimeAmount');
    let valid = true;

    if(!RULES.phone.test(phone.value.trim())){ setError(phone, 'Enter a valid phone number'); valid = false; } else clearError(phone);
    const amt = parseFloat(amount.value);
    if(!amt || amt < 50){ setError(amount, 'Minimum airtime is ₦50'); valid = false; } else clearError(amount);

    if(!valid) return;
    const user = getCurrentUser();
    if(!user) return;

    debitWallet(user, amt, 'Airtime', { provider: selectedNet, recipient: phone.value.trim(), meta: 'Instant Recharge' }, status, form);
  });
}

/* Buy Data */
function initDataForm(){
  const form = document.getElementById('dataForm');
  if(!form) return;
  const status = document.getElementById('dataStatus');
  let selectedNet = 'MTN';

  document.querySelectorAll('#dataNetworks .net-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#dataNetworks .net-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedNet = pill.dataset.net;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const phone = document.getElementById('dataPhone');
    const planSel = document.getElementById('dataPlan');
    let valid = true;

    if(!RULES.phone.test(phone.value.trim())){ setError(phone, 'Enter a valid phone number'); valid = false; } else clearError(phone);
    if(!planSel.value){ setError(planSel, 'Select a data plan'); valid = false; } else clearError(planSel);
    if(!valid) return;

    const [planName, priceStr] = planSel.value.split('|');
    const price = parseFloat(priceStr);
    const user = getCurrentUser();
    if(!user) return;

    debitWallet(user, price, 'Data', { provider: selectedNet, recipient: phone.value.trim(), meta: planName }, status, form);
  });
}

/* Electricity */
function initElectricityForm(){
  const form = document.getElementById('electricityForm');
  if(!form) return;
  const status = document.getElementById('electricityStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const disco = document.getElementById('discoSelect');
    const meter = document.getElementById('meterNumber');
    const mtype = document.getElementById('meterType');
    const amount = document.getElementById('electricityAmount');
    let valid = true;

    if(!disco.value){ setError(disco, 'Select a distribution company'); valid = false; } else clearError(disco);
    if(meter.value.trim().length < 6){ setError(meter, 'Enter a valid meter number'); valid = false; } else clearError(meter);
    const amt = parseFloat(amount.value);
    if(!amt || amt < 500){ setError(amount, 'Minimum electricity payment is ₦500'); valid = false; } else clearError(amount);
    if(!valid) return;

    const user = getCurrentUser();
    if(!user) return;

    const token = mtype.value === 'Prepaid'
      ? 'TOKEN-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000)
      : 'Postpaid Paid';

    const ok = debitWallet(user, amt, 'Electricity', {
      provider: disco.value,
      recipient: meter.value.trim(),
      meta: `${mtype.value} • ${token}`
    }, status, form);

    if(ok && mtype.value === 'Prepaid'){
      showStatus(status, 'success', `✅ Electricity paid! Your prepaid token is: ${token}`);
    }
  });
}

/* Cable TV */
function initCableForm(){
  const form = document.getElementById('cableForm');
  if(!form) return;
  const status = document.getElementById('cableStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const provider = document.getElementById('cableProvider');
    const card = document.getElementById('smartcardNumber');
    const plan = document.getElementById('cablePlan');
    let valid = true;

    if(!provider.value){ setError(provider, 'Select cable provider'); valid = false; } else clearError(provider);
    if(card.value.trim().length < 6){ setError(card, 'Enter a valid smartcard number'); valid = false; } else clearError(card);
    if(!plan.value){ setError(plan, 'Select a package'); valid = false; } else clearError(plan);
    if(!valid) return;

    const [planName, priceStr] = plan.value.split('|');
    const price = parseFloat(priceStr);
    const user = getCurrentUser();
    if(!user) return;

    debitWallet(user, price, 'Cable TV', {
      provider: provider.value,
      recipient: card.value.trim(),
      meta: planName
    }, status, form);
  });
}

/* SMS Units */
function initSmsForm(){
  const form = document.getElementById('smsForm');
  if(!form) return;
  const status = document.getElementById('smsStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const unitsSel = document.getElementById('smsUnits');
    const sender = document.getElementById('smsSender');
    let valid = true;

    if(!unitsSel.value){ setError(unitsSel, 'Select SMS units'); valid = false; } else clearError(unitsSel);
    if(!sender.value.trim()){ setError(sender, 'Enter sender ID'); valid = false; } else clearError(sender);
    if(!valid) return;

    const [units, priceStr] = unitsSel.value.split('|');
    const price = parseFloat(priceStr);
    const user = getCurrentUser();
    if(!user) return;

    debitWallet(user, price, 'SMS Units', {
      provider: 'Bulk SMS',
      recipient: sender.value.trim().toUpperCase(),
      meta: `${units} Units`
    }, status, form);
  });
}

/* Result Checker */
function initResultForm(){
  const form = document.getElementById('resultForm');
  if(!form) return;
  const status = document.getElementById('resultStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const bodySel = document.getElementById('examBody');
    const qtyInput = document.getElementById('resultQuantity');
    let valid = true;

    if(!bodySel.value){ setError(bodySel, 'Select exam body'); valid = false; } else clearError(bodySel);
    const qty = parseInt(qtyInput.value, 10);
    if(!qty || qty < 1){ setError(qtyInput, 'Enter valid quantity'); valid = false; } else clearError(qtyInput);
    if(!valid) return;

    const [body, unitStr] = bodySel.value.split('|');
    const total = parseFloat(unitStr) * qty;
    const user = getCurrentUser();
    if(!user) return;

    const pin = 'PIN-' + Math.floor(100000 + Math.random() * 900000);
    debitWallet(user, total, 'Result Checker', {
      provider: body,
      recipient: user.phone || user.email,
      meta: `${qty} PIN(s) • ${pin}`
    }, status, form);
    showStatus(status, 'success', `✅ ${body} PIN generated! Your PIN: ${pin}`);
  });
}

/* Fund Wallet */
function initFundForm(){
  const form = document.getElementById('fundForm');
  if(!form) return;
  const status = document.getElementById('fundStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const amount = document.getElementById('fundAmount');
    const method = document.getElementById('fundMethod');
    const amt = parseFloat(amount.value);

    if(!amt || amt < 500){ setError(amount, 'Minimum funding is ₦500'); return; }
    clearError(amount);

    const user = getCurrentUser();
    if(!user) return;

    const current = DB.getBalance(user.id);
    DB.setBalance(user.id, current + amt);
    recordTransaction(user, 'Wallet Funding', {
      provider: method.value,
      recipient: user.email,
      meta: 'Wallet Top-up'
    }, amt, 'credit');
    refreshDashboard(user);
    showStatus(status, 'success', `✅ Wallet funded with ₦${amt.toLocaleString()} successfully!`);
    form.reset();
  });
}

/* Profile Update */
function initProfileForm(){
  const form = document.getElementById('profileForm');
  if(!form) return;
  const status = document.getElementById('profileStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideStatus(status);
    const fn = document.getElementById('profileFirstName');
    const ln = document.getElementById('profileLastName');
    const ph = document.getElementById('profilePhone');
    const em = document.getElementById('profileEmail');
    let valid = true;

    if(!fn.value.trim()){ setError(fn,'Enter first name'); valid = false; } else clearError(fn);
    if(!ln.value.trim()){ setError(ln,'Enter last name'); valid = false; } else clearError(ln);
    if(ph.value.trim() && !RULES.phone.test(ph.value.trim())){ setError(ph,'Enter valid phone'); valid = false; } else resetField(ph);
    if(!RULES.email.test(em.value.trim())){ setError(em,'Enter valid email'); valid = false; } else clearError(em);
    if(!valid) return;

    const user = getCurrentUser();
    if(!user) return;

    const users = DB.users();
    const idx = users.findIndex(u => u.id === user.id);
    if(idx > -1){
      users[idx].firstName = fn.value.trim();
      users[idx].lastName = ln.value.trim();
      users[idx].phone = ph.value.trim();
      users[idx].email = em.value.trim().toLowerCase();
      DB.saveUsers(users);
      DB.saveSession({ id: user.id, email: users[idx].email });
      refreshDashboard(users[idx]);
      showStatus(status, 'success', '✅ Profile updated successfully!');
    }
  });
}

/* Referrals Copy */
function initReferralCopy(){
  const btn = document.getElementById('copyReferralBtn');
  if(!btn) return;
  btn.addEventListener('click', async () => {
    const code = document.getElementById('referralCode')?.textContent || '';
    try{
      await navigator.clipboard.writeText(code);
      btn.textContent = 'Copied ✓';
      setTimeout(() => btn.textContent = 'Copy Code', 2000);
    }catch{
      btn.textContent = 'Select & Copy';
    }
  });
}

/* Auth UI Switch + hide right drawer & official sections when logged in */
function updateAuthUI(){
  const session = DB.session();
  const authWrap = document.getElementById('authWrap');
  const dashboard = document.getElementById('dashboard');
  const dashMenuBtn = document.getElementById('dashMenuBtn');
  if(!authWrap || !dashboard) return;

  if(session){
    const user = getCurrentUser();
    if(!user){ DB.clearSession(); return; }

    if(localStorage.getItem(`nexaone_balance_${user.id}`) === null){
      DB.setBalance(user.id, 5000);
    }

    document.body.classList.add('dash-active');
    authWrap.classList.add('hidden');
    dashboard.classList.remove('hidden');
    if(dashMenuBtn) dashMenuBtn.classList.remove('hidden');

    refreshDashboard(user);
    switchDashboardView('dashboard');
  } else {
    document.body.classList.remove('dash-active');
    authWrap.classList.remove('hidden');
    dashboard.classList.add('hidden');
    if(dashMenuBtn) dashMenuBtn.classList.add('hidden');
  }
}

function initLogout(){
  const btn = document.getElementById('logoutBtn');
  if(!btn) return;
  btn.addEventListener('click', () => {
    DB.clearSession();
    updateAuthUI();
    window.scrollTo({ top: 0, behavior:'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLogoFallback();
  initMobileNav();
  initNavbarScroll();
  initFooterYear();
  initDashboardSidebar();
  initAuthTabs();
  initPasswordToggles();
  initPasswordStrength();
  initVerifyModal();
  initSignupForm();
  initLoginForm();
  initForgotPassword();
  initBalanceToggle();
  initAirtimeForm();
  initDataForm();
  initElectricityForm();
  initCableForm();
  initSmsForm();
  initResultForm();
  initFundForm();
  initProfileForm();
  initReferralCopy();
  initLogout();
  updateAuthUI();
});