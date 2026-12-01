/* ============================================================
   DATA
============================================================ */
const CAT_COLOR = {
  dance    : '#BE185D',
  music    : '#7C3AED',
  drama    : '#B45309',
  literary : '#0E7490',
  art      : '#047857'
};

const EVENTS = [
  {
    title:'Destival — Dance Festival', cat:'dance', day:1,
    time:'6:00 PM – 9:00 PM', venue:'Main Auditorium',
    prize:'₹50,000', desc:'The flagship dance trophy of ONEIROS — group and solo categories with live judging.'
  },
  {
    title:'Nritya Solo', cat:'dance', day:2,
    time:'3:00 PM – 5:00 PM', venue:'Open Air Theatre',
    prize:'₹20,000', desc:'Classical, contemporary or freestyle — one dancer, one stage, three minutes.'
  },
  {
    title:'Battle of Bands', cat:'music', day:2,
    time:'5:00 PM – 8:00 PM', venue:'Central Lawn',
    prize:'₹40,000', desc:'Live band competition across rock, indie and fusion genres.'
  },
  {
    title:'Swara — Solo Singing', cat:'music', day:1,
    time:'4:00 PM – 7:00 PM', venue:'Seminar Hall',
    prize:'₹18,000', desc:'Classical, semi-classical or contemporary — judged on pitch, expression and stage presence.'
  },
  {
    title:'Rangmanch — Stage Play', cat:'drama', day:3,
    time:'10:00 AM – 1:00 PM', venue:'Main Auditorium',
    prize:'₹35,000', desc:'Full-length stage productions on themes of social and political relevance.'
  },
  {
    title:'Street Play (Nukkad Natak)', cat:'drama', day:2,
    time:'11:00 AM – 2:00 PM', venue:'Central Lawn',
    prize:'₹20,000', desc:'Bold, unfiltered street theatre — props limited, voices unlimited.'
  },
  {
    title:'MUN — Model United Nations', cat:'literary', day:1,
    time:'9:00 AM – 4:00 PM', venue:'Conference Hall',
    prize:'₹15,000', desc:'Two-day simulation of UN committees with crisis updates and delegate awards.'
  },
  {
    title:'Poetry Slam', cat:'literary', day:3,
    time:'2:00 PM – 4:00 PM', venue:'Library Amphitheatre',
    prize:'₹10,000', desc:'Spoken word, hip-hop poetry and free verse — three rounds, five judges.'
  },
  {
    title:'Fashion Show — Runway ONEIROS', cat:'art', day:2,
    time:'7:00 PM – 9:00 PM', venue:'Main Auditorium',
    prize:'₹45,000', desc:'Student teams present themed collections judged on concept, styling and walk.'
  },
  {
    title:'Sketch & Paint Off', cat:'art', day:3,
    time:'10:00 AM – 1:00 PM', venue:'Design Studio',
    prize:'₹12,000', desc:'On-the-spot painting and sketching competition across two categories.'
  },
  {
    title:'Photography Walk', cat:'art', day:1,
    time:'8:00 AM – 11:00 AM', venue:'Campus-wide',
    prize:'₹10,000', desc:'Capture the campus in a single morning — submissions judged on composition and story.'
  },
  {
    title:'Creative Writing', cat:'literary', day:1,
    time:'2:00 PM – 4:00 PM', venue:'Seminar Hall 2',
    prize:'₹8,000', desc:'Short story and flash fiction categories under a surprise theme.'
  }
];

const SCHEDULE = {
  1:[
    {t:'08:00 AM', h:'Photography Walk', d:'Capture the MUJ campus in a single morning.', tag:'Art'},
    {t:'09:00 AM', h:'MUN — Day 1', d:'Opening session and first committee round.', tag:'Literary'},
    {t:'02:00 PM', h:'Creative Writing', d:'Short story and flash fiction under a surprise theme.', tag:'Literary'},
    {t:'04:00 PM', h:'Swara — Solo Singing', d:'Prelims followed by the grand final round.', tag:'Music'},
    {t:'06:00 PM', h:'Destival — Dance Festival', d:'Group and solo dance categories with live judging.', tag:'Dance'},
    {t:'08:30 PM', h:'Inauguration & Opening Night', d:'Lamp lighting, welcome address and celebrity performance.', tag:'Ceremony'}
  ],
  2:[
    {t:'09:00 AM', h:'MUN — Day 2', d:'Crisis committee and closing awards.', tag:'Literary'},
    {t:'11:00 AM', h:'Street Play (Nukkad Natak)', d:'Teams perform back to back on the Central Lawn.', tag:'Drama'},
    {t:'03:00 PM', h:'Nritya Solo', d:'Solo dance competition across all styles.', tag:'Dance'},
    {t:'05:00 PM', h:'Battle of Bands', d:'Live band competition on the Central Lawn.', tag:'Music'},
    {t:'07:00 PM', h:'Fashion Show — Runway ONEIROS', d:'Student teams present themed collections.', tag:'Art'},
    {t:'09:00 PM', h:'DJ Night', d:'High-energy open-air DJ set with 10,000+ students.', tag:'Music'}
  ],
  3:[
    {t:'10:00 AM', h:'Rangmanch — Stage Play', d:'Full-length theatre productions.', tag:'Drama'},
    {t:'10:00 AM', h:'Sketch & Paint Off', d:'On-the-spot painting and sketching competition.', tag:'Art'},
    {t:'02:00 PM', h:'Poetry Slam', d:'Spoken word and free verse — three rounds.', tag:'Literary'},
    {t:'05:00 PM', h:'Prize Distribution', d:'Awards, felicitation and closing address.', tag:'Ceremony'},
    {t:'07:00 PM', h:'Closing Concert', d:'Live performance by a celebrated Bollywood artist.', tag:'Music'}
  ]
};

/* ============================================================
   RENDER EVENTS
============================================================ */
const grid = document.getElementById('eventGrid');

function renderEvents(filter){
  filter = filter || 'all';
  const list = filter === 'all' ? EVENTS : EVENTS.filter(e => e.cat === filter);

  grid.innerHTML = list.map(e => `
    <article class="card" style="--accent:${CAT_COLOR[e.cat]}">
      <div class="card-top">
        <span class="badge">${e.cat}</span>
        <span class="day">Day ${e.day}</span>
      </div>
      <h3>${e.title}</h3>
      <p>${e.desc}</p>
      <ul class="meta">
        <li>${e.time}</li>
        <li>${e.venue}</li>
      </ul>
      <div class="card-foot">
        <span class="prize">${e.prize}</span>
        <button class="btn-reg" data-event="${e.title}">Register</button>
      </div>
    </article>
  `).join('');
}
renderEvents('all');

document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('button[data-filter]');
  if(!btn) return;
  document.querySelectorAll('#filters button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderEvents(btn.dataset.filter);
});

/* ============================================================
   RENDER SCHEDULE
============================================================ */
const timeline = document.getElementById('timeline');

function renderDay(day){
  timeline.innerHTML = SCHEDULE[day].map((item, i) => `
    <div class="tl-item" style="animation-delay:${i * 60}ms">
      <div class="tl-time">${item.t}</div>
      <div class="tl-body">
        <h4>${item.h}</h4>
        <p>${item.d}</p>
        <span class="tag">${item.tag}</span>
      </div>
    </div>
  `).join('');
}
renderDay(1);

document.getElementById('dayTabs').addEventListener('click', e => {
  const btn = e.target.closest('button[data-day]');
  if(!btn) return;
  document.querySelectorAll('#dayTabs button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDay(btn.dataset.day);
});

/* ============================================================
   MODAL
============================================================ */
const modal      = document.getElementById('modal');
const eventSel   = document.getElementById('fevent');
const modalLabel = document.getElementById('modalEventName');
const form       = document.getElementById('regForm');

eventSel.innerHTML = '<option value="">— Choose an event —</option>' +
  EVENTS.map(e => `<option value="${e.title}">${e.title}</option>`).join('');

function openModal(eventName){
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  if(eventName){
    eventSel.value = eventName;
    modalLabel.textContent = 'Registering for: ' + eventName;
  } else {
    modalLabel.textContent = 'Fill in your details to confirm your slot.';
  }
  setTimeout(() => document.getElementById('fname').focus(), 320);
}

function closeModal(){
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

grid.addEventListener('click', e => {
  const btn = e.target.closest('.btn-reg');
  if(btn) openModal(btn.dataset.event);
});
document.getElementById('ctaBtn').addEventListener('click', () => openModal(''));
document.getElementById('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

/* ============================================================
   FORM SUBMIT
============================================================ */
const toast    = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
let toastTimer;

function showToast(title, msg){
  toast.querySelector('b').textContent = title;
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const fields = ['fname','femail','fphone','fcollege','fevent'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove('err');
    if(!el.value.trim()){ el.classList.add('err'); valid = false; }
  });

  const email = document.getElementById('femail');
  if(email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){
    email.classList.add('err'); valid = false;
  }

  const phone = document.getElementById('fphone');
  if(phone.value.trim() && !/^[0-9]{10}$/.test(phone.value.replace(/\D/g,''))){
    phone.classList.add('err'); valid = false;
  }

  if(!valid){
    showToast('Check your details', 'Some fields need your attention.');
    return;
  }

  const payload = {
    fullName: document.getElementById('fname').value.trim(),
    email: document.getElementById('femail').value.trim(),
    phone: document.getElementById('fphone').value.trim(),
    college: document.getElementById('fcollege').value.trim(),
    event: eventSel.value
  };

  fetch('/api/registrations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  .then(async response => {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Registration could not be saved.');
    const name = payload.fullName.split(' ')[0];
    closeModal();
    form.reset();
    showToast('Registration saved', `${name}, your registration for ${payload.event} has been saved. We'll contact you shortly.`);
  })
  .catch(error => showToast('Registration not saved', error.message));
});

/* ============================================================
   COUNTDOWN
============================================================ */
const TARGET = new Date('2027-03-13T09:00:00+05:30').getTime();

function tick(){
  const diff = TARGET - Date.now();
  const pad  = n => String(n).padStart(2,'0');

  if(diff <= 0){
    ['cd-d','cd-h','cd-m','cd-s'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff % 86400000 / 3600000);
  const m = Math.floor(diff % 3600000 / 60000);
  const s = Math.floor(diff % 60000 / 1000);

  document.getElementById('cd-d').textContent = pad(d);
  document.getElementById('cd-h').textContent = pad(h);
  document.getElementById('cd-m').textContent = pad(m);
  document.getElementById('cd-s').textContent = pad(s);
}
tick();
setInterval(tick, 1000);

/* ============================================================
   NAV
============================================================ */
const nav      = document.getElementById('nav');
const navLinks = document.getElementById('navLinks');
const burger   = document.getElementById('burger');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, {passive:true});

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.addEventListener('click', e => {
  if(e.target.tagName === 'A'){
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

/* ============================================================
   AUTHENTICATION
============================================================ */
const authModal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
const authBtn = document.getElementById('authBtn');
const authSwitch = document.getElementById('authSwitch');
const navUserName = document.getElementById('navUserName');
let authMode = 'login';
let currentUser = null;

function setAuthenticatedUser(user) {
  currentUser = user;
  authBtn.textContent = user ? 'Sign Out' : 'Sign In';
  navUserName.textContent = user ? user.name : 'Garv Agarwal';
  navUserName.hidden = false;
}

async function loadCurrentUser() {
  try {
    const response = await fetch('/api/auth/me');
    if (response.status === 401) return;
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Could not verify your session.');
    if (!data.user) throw new Error('Could not verify your session.');
    setAuthenticatedUser(data.user);
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Could not verify your session.';
    showToast('Session check failed', detail);
  }
}

function openAuthMode(mode) {
  authMode = mode;
  document.getElementById('authNameField').hidden = mode === 'login';
  document.getElementById('authTitle').textContent = mode === 'login' ? 'Sign In' : 'Create Account';
  document.getElementById('authNote').textContent = mode === 'login'
    ? 'Sign in to receive AI event recommendations.'
    : 'Create an account for ONEIROS registrations.';
  document.getElementById('authSubmit').textContent = mode === 'login' ? 'Sign In' : 'Create Account';
  authSwitch.textContent = mode === 'login' ? 'Create an account' : 'Already have an account? Sign in';
  authModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAuth() {
  authModal.classList.remove('open');
  document.body.style.overflow = '';
}

authBtn.addEventListener('click', async () => {
  if (!currentUser) {
    openAuthMode('login');
    return;
  }

  try {
    const response = await fetch('/api/auth/logout', { method: 'POST' });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Could not sign out.');
    setAuthenticatedUser(null);
    showToast('Signed out', 'You have been signed out.');
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Could not sign out.';
    showToast('Sign out failed', detail);
  }
});
authSwitch.addEventListener('click', () => openAuthMode(authMode === 'login' ? 'register' : 'login'));
document.getElementById('closeAuthModal').addEventListener('click', closeAuth);
authModal.addEventListener('click', e => { if (e.target === authModal) closeAuth(); });

authForm.addEventListener('submit', async e => {
  e.preventDefault();
  const email = document.getElementById('authEmail').value.trim();
  const password = document.getElementById('authPassword').value;
  const name = document.getElementById('authName').value.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    showToast('Check your details', 'Enter a valid email and a password of at least 8 characters.');
    return;
  }
  if (authMode === 'register' && name.length < 2) {
    showToast('Check your details', 'Enter your full name.');
    return;
  }

  const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
  const payload = authMode === 'login' ? { email, password } : { name, email, password };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Authentication failed.');

    setAuthenticatedUser(data.user);
    authForm.reset();
    closeAuth();
    showToast(authMode === 'login' ? 'Signed in' : 'Account created', `Welcome, ${data.user.name}.`);

    const interests = window.prompt('What festival interests you? (dance, music, drama, literary or art)');
    if (interests) {
      const aiResponse = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interests })
      });
      const aiData = await aiResponse.json().catch(() => ({}));
      showToast('AI Event Recommendations', aiData.recommendation || aiData.error || 'No recommendation available.');
    }
  } catch (error) {
    showToast('Authentication failed', error.message);
  }
});

loadCurrentUser();

/* ============================================================
   REVEAL ON SCROLL
============================================================ */
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, {threshold:0.12, rootMargin:'0px 0px -60px 0px'});

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ============================================================
   AI CHAT
============================================================ */
const chatPanel = document.getElementById('chatPanel');
const chatToggle = document.getElementById('chatToggle');
const chatClose = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatHistory = [];

function setChatOpen(open) {
  chatPanel.hidden = !open;
  chatToggle.setAttribute('aria-expanded', String(open));
  if (open) chatInput.focus();
}

function addChatMessage(text, role, isError) {
  const message = document.createElement('p');
  message.className = `chat-message ${role}${isError ? ' error' : ''}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatToggle.addEventListener('click', () => setChatOpen(chatPanel.hidden));
chatClose.addEventListener('click', () => setChatOpen(false));

chatForm.addEventListener('submit', async event => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  addChatMessage(message, 'user', false);
  chatInput.value = '';
  chatInput.disabled = true;
  chatSend.disabled = true;

  const pendingMessage = document.createElement('p');
  pendingMessage.className = 'chat-message assistant';
  pendingMessage.textContent = 'Thinking...';
  chatMessages.appendChild(pendingMessage);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history: chatHistory.slice(-10) })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = response.status === 401
        ? 'Please sign in using the button at the top right, then try again.'
        : data.error || 'The assistant could not respond.';
      throw new Error(error);
    }

    pendingMessage.remove();
    addChatMessage(data.reply, 'assistant', false);
    chatHistory.push({ role: 'user', text: message }, { role: 'model', text: data.reply });
    if (chatHistory.length > 10) chatHistory.splice(0, chatHistory.length - 10);
  } catch (error) {
    pendingMessage.remove();
    const detail = error instanceof Error ? error.message : 'The assistant could not respond.';
    addChatMessage(detail, 'assistant', true);
  } finally {
    chatInput.disabled = false;
    chatSend.disabled = false;
    chatInput.focus();
  }
});