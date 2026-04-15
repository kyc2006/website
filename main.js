/* ════════════════════════════════════════
   郭晏丞 個人履歷 · main.js
   ════════════════════════════════════════ */

// ── 資料 ──
const interestData = [
  { name: '企業經營管理', score: 4.40, max: 5, highlight: true },
  { name: '資訊科技',     score: 4.40, max: 5, highlight: true },
  { name: '司法法律公安', score: 4.40, max: 5, highlight: true },
  { name: '教育與訓練',   score: 4.10, max: 5 },
  { name: '金融財務',     score: 4.10, max: 5 },
  { name: '醫療保健',     score: 4.10, max: 5 },
  { name: '行銷與銷售',   score: 4.10, max: 5 },
  { name: '個人社會服務', score: 3.80, max: 5 },
  { name: '建築營造',     score: 3.80, max: 5 },
  { name: '製造',         score: 3.80, max: 5 },
  { name: '天然資源農業', score: 3.20, max: 5 },
  { name: '休閒觀光旅遊', score: 3.20, max: 5 },
  { name: '政府公共事務', score: 3.50, max: 5 },
  { name: '科學技術工程', score: 3.50, max: 5 },
  { name: '物流運輸',     score: 3.50, max: 5 },
  { name: '藝文影音傳播', score: 2.05, max: 5 },
];

const commonSkillData = [
  { name: '創新',       score: 3.50, status: 'mid' },
  { name: '團隊合作',   score: 3.57, status: 'weak' },
  { name: '問題解決',   score: 3.50, status: 'weak' },
  { name: '資訊科技應用', score: 3.50, status: 'weak' },
  { name: '人際互動',   score: 3.50, status: 'weak' },
  { name: '工作責任紀律', score: 3.57, status: 'weak' },
  { name: '溝通表達',   score: 3.00, status: 'weak' },
  { name: '持續學習',   score: 3.00, status: 'weak' },
];

const proSkillData = [
  { name: '執行網路需求分析：分析並確認顧客或組織對網路系統的需求，以設計符合需求的網路。', score: 3.00 },
  { name: '執行網路系統規劃：依網路架構基本瞭解，使用適合技術、工具及標準設計展示。',       score: 3.43 },
  { name: '執行網路系統建置：進行安裝、配置和測試，讓網路系統順利運作。',                   score: 3.67 },
  { name: '執行網路維運與管理：含監控、效能分析、維護與使用者服務。',                       score: 3.50 },
];

// ── 渲染：職業興趣 ──
function renderInterest() {
  const container = document.getElementById('interestChart');
  if (!container) return;

  // 排序 by score 降序
  const sorted = [...interestData].sort((a, b) => b.score - a.score);

  sorted.forEach(item => {
    const row = document.createElement('div');
    row.className = 'interest-row';

    const pct = (item.score / item.max) * 100;

    row.innerHTML = `
      <div class="interest-name">${item.name}</div>
      <div class="interest-track">
        <div class="interest-fill${item.highlight ? ' highlight' : ''}" data-pct="${pct}"></div>
      </div>
      <div class="interest-score">${item.score.toFixed(2)}</div>
    `;
    container.appendChild(row);
  });
}

// ── 渲染：共通職能 ──
function renderCommonSkills() {
  const container = document.getElementById('commonSkills');
  if (!container) return;

  commonSkillData.forEach(sk => {
    const card = document.createElement('div');
    card.className = 'skill-card';

    const circumference = 2 * Math.PI * 30; // r=30 → ≈188.5
    const offset = circumference - (sk.score / 5) * circumference;
    const strokeClass = sk.status === 'mid' ? '' : 'weak';

    card.innerHTML = `
      <div class="skill-name">${sk.name}</div>
      <div class="skill-circle">
        <svg width="72" height="72" viewBox="0 0 72 72">
          <circle class="skill-circle-bg" cx="36" cy="36" r="30"/>
          <circle class="skill-circle-fill ${strokeClass}"
            cx="36" cy="36" r="30"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${circumference}"
            data-offset="${offset}"/>
        </svg>
        <div class="skill-score-inner">${sk.score}</div>
      </div>
      <div class="skill-status ${sk.status}">${sk.status === 'mid' ? '中等能力' : '尚待加強'}</div>
    `;
    container.appendChild(card);
  });
}

// ── 渲染：專業職能 ──
function renderProSkills() {
  const container = document.getElementById('proSkills');
  if (!container) return;

  proSkillData.forEach(sk => {
    const pct = (sk.score / 5) * 100;
    const row = document.createElement('div');
    row.className = 'pro-row';
    row.innerHTML = `
      <div class="pro-label">${sk.name}</div>
      <div class="pro-track">
        <div class="pro-fill" data-pct="${pct}"></div>
      </div>
      <div class="pro-score">${sk.score}</div>
    `;
    container.appendChild(row);
  });
}

// ── Hero 淡入（帶 delay）──
function initHeroReveal() {
  const elements = document.querySelectorAll('.hero .reveal');
  elements.forEach(el => {
    const delay = parseInt(el.dataset.delay || '0');
    setTimeout(() => el.classList.add('visible'), 200 + delay);
  });
}

// ── IntersectionObserver：section 進場 + 動畫觸發 ──
function initObserver() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('visible');

      // 觸發 interest bar
      el.querySelectorAll('.interest-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });

      // 觸發 circle offset
      el.querySelectorAll('.skill-circle-fill').forEach(circle => {
        const offset = parseFloat(circle.dataset.offset);
        circle.style.strokeDashoffset = offset;
      });

      // 觸發 pro bar
      el.querySelectorAll('.pro-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });

      // 觸發 personality bar
      el.querySelectorAll('.p-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });

      io.unobserve(el);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-section').forEach(el => io.observe(el));
}

// ── 游標自訂光暈（桌面）──
function initCursorGlow() {
  if (window.matchMedia('(hover: none)').matches) return;

  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position: 'fixed',
    width: '320px', height: '320px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(200,128,26,.07) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: '998',
    transform: 'translate(-50%,-50%)',
    transition: 'left .18s ease, top .18s ease',
    left: '-999px', top: '-999px',
  });
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

// ── 統計數字跑馬燈 ──
function animateNumber(el, target, duration = 1200) {
  const start = performance.now();
  const isFloat = target % 1 !== 0;

  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const val = target * ease;
    el.textContent = isFloat ? val.toFixed(2) : Math.round(val);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initStatNumbers() {
  const statNums = document.querySelectorAll('.stat-num');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.textContent.trim();
      const num = parseFloat(raw.replace('PR', ''));
      const isFloat = raw.includes('.');
      if (!isNaN(num)) animateNumber(el, num);
      io.unobserve(el);
    });
  }, { threshold: .5 });

  statNums.forEach(el => io.observe(el));
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  renderInterest();
  renderCommonSkills();
  renderProSkills();
  initHeroReveal();
  initObserver();
  initCursorGlow();
  initStatNumbers();
});
