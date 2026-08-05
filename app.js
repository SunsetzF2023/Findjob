// EdCity Interview Prep — App logic
const CAT_META = {
  self:  { label: 'Self-Intro / 自我介绍', cls: 'cat-self' },
  tech:  { label: 'Technical / 技术', cls: 'cat-tech' },
  net:   { label: 'Networking / 网络', cls: 'cat-net' },
  gap:   { label: 'Gap / 差距坦诚', cls: 'cat-gap' },
  behav: { label: 'Behavioral / 综合', cls: 'cat-behav' },
};

let current = 0;
let flipped = false;
const total = QUESTIONS.length;

const el = {
  card: document.getElementById('card'),
  qEn: document.getElementById('qEn'),
  qCn: document.getElementById('qCn'),
  aEn: document.getElementById('aEn'),
  aCn: document.getElementById('aCn'),
  badgeCat: document.getElementById('badgeCat'),
  badgeCatBack: document.getElementById('badgeCatBack'),
  progressFill: document.getElementById('progressFill'),
  progressLabel: document.getElementById('progressLabel'),
  catLabel: document.getElementById('catLabel'),
  totalLabel: document.getElementById('totalLabel'),
  jumpInput: document.getElementById('jumpInput'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  flipBtn: document.getElementById('flipBtn'),
};

el.totalLabel.textContent = total;
el.jumpInput.max = total;

function render() {
  const item = QUESTIONS[current];
  const meta = CAT_META[item.category] || { label: item.category, cls: '' };

  el.qEn.textContent = item.qEn;
  el.qCn.textContent = item.qCn;
  el.aEn.textContent = item.aEn;
  el.aCn.textContent = item.aCn;

  el.badgeCat.textContent = meta.label;
  el.badgeCat.className = 'badge ' + meta.cls;
  el.badgeCatBack.textContent = meta.label;
  el.badgeCatBack.className = 'badge ' + meta.cls;

  el.progressLabel.textContent = (current + 1) + ' / ' + total;
  el.catLabel.textContent = meta.label;
  el.progressFill.style.width = ((current + 1) / total * 100) + '%';
  el.jumpInput.value = current + 1;

  el.prevBtn.disabled = current === 0;
  el.nextBtn.textContent = current === total - 1 ? 'Restart ⟲' : 'Next ▶';

  // reset flip state on navigation
  flipped = false;
  el.card.classList.remove('flipped');

  // scroll faces to top
  document.querySelectorAll('.face').forEach(f => f.scrollTop = 0);
}

function goTo(idx) {
  if (idx < 0) idx = 0;
  if (idx > total - 1) idx = total - 1;
  current = idx;
  render();
}

function next() {
  if (current === total - 1) {
    goTo(0);
  } else {
    goTo(current + 1);
  }
}

function prev() {
  goTo(current - 1);
}

function flip() {
  flipped = !flipped;
  el.card.classList.toggle('flipped', flipped);
}

el.card.addEventListener('click', flip);
el.flipBtn.addEventListener('click', (e) => { e.stopPropagation(); flip(); });
el.nextBtn.addEventListener('click', (e) => { e.stopPropagation(); next(); });
el.prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prev(); });

el.jumpInput.addEventListener('change', () => {
  const v = parseInt(el.jumpInput.value, 10);
  if (!isNaN(v)) goTo(v - 1);
});

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') { e.preventDefault(); flip(); }
  else if (e.code === 'ArrowRight') next();
  else if (e.code === 'ArrowLeft') prev();
});

render();
