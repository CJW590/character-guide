/* =========================================================================
 * PVE 角色图鉴
 * 纯原生 JS，无框架。角色数据集中在此，换图只需改路径。
 * ========================================================================= */

const CHARACTERS = [
  {
    id: 'erin',
    name: '控球后卫 · 器材搭配',
    role: '《篮球少女：飞跃巅峰》· 9 名角色方案',
    element: '控',
    avatar: 'images/avatar1.jpg',
    detail: 'images/detail1.jpg',
    c1: '#ff8a3d',
    c2: '#b23a0d'
  },
  {
    id: 'center',
    name: '中锋 · 器材搭配',
    role: '《篮球少女：飞跃巅峰》· 8 名角色方案',
    element: '中',
    avatar: 'images/avatar2.jpg',
    detail: 'images/detail2.jpg',
    c1: '#ff9a4a',
    c2: '#a8350c'
  },
  {
    id: 'pf',
    name: '大前 · 器材搭配',
    role: '《篮球少女：飞跃巅峰》· 7 名角色方案',
    element: '大',
    avatar: 'images/avatar3.jpg',
    detail: 'images/detail3.jpg',
    c1: '#ff9f43',
    c2: '#93330a'
  },
  {
    id: 'sf',
    name: '小前 · 器材搭配',
    role: '《篮球少女：飞跃巅峰》· 7 名角色方案',
    element: '小',
    avatar: 'images/avatar4.jpg',
    detail: 'images/detail4.jpg',
    c1: '#ffa94d',
    c2: '#8a2f08'
  },
  {
    id: 'sg',
    name: '分卫 · 器材搭配',
    role: '《篮球少女：飞跃巅峰》· 6 名角色方案',
    element: '分',
    avatar: 'images/avatar5.jpg',
    detail: 'images/detail5.jpg',
    c1: '#ffb35c',
    c2: '#83300d'
  },
  {
    id: 'snowcup',
    name: '大雪杯 · 推荐干员',
    role: '活动攻略 · 阵容思路',
    element: '雪',
    avatar: 'images/avatar6.jpg',
    detail: 'images/detail6.jpg',
    c1: '#5aa9d6',
    c2: '#1b4a6b'
  },
  {
    id: 'shiya',
    name: '希雅 · 圣山模拟战',
    role: '活动推荐 · 装备思路',
    element: '山',
    avatar: 'images/avatar7.jpg',
    detail: 'images/detail7.jpg',
    c1: '#7b68ee',
    c2: '#2b1f5c'
  },
  {
    id: 'uegami',
    name: '野上 · 圣山模拟战',
    role: '活动推荐 · 装备思路',
    element: '山',
    avatar: 'images/avatar8.jpg',
    detail: 'images/detail8.jpg',
    c1: '#7b68ee',
    c2: '#2b1f5c'
  },
  {
    id: 'dewa',
    name: '出羽 · 圣山模拟战',
    role: '活动推荐 · 装备思路',
    element: '山',
    avatar: 'images/avatar9.jpg',
    detail: 'images/detail9.jpg',
    c1: '#7b68ee',
    c2: '#2b1f5c'
  },
  {
    id: 'shirakami',
    name: '白神 · 圣山模拟战',
    role: '活动推荐 · 装备思路',
    element: '山',
    avatar: 'images/avatar10.jpg',
    detail: 'images/detail10.jpg',
    c1: '#7b68ee',
    c2: '#2b1f5c'
  }
];

/* ---------------------------- DOM ---------------------------- */
const grid = document.getElementById('characterGrid');
const emptyState = document.getElementById('emptyState');
const footCount = document.getElementById('footCount');

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalRole = document.getElementById('modalRole');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const viewer = document.getElementById('viewer');
const stage = document.getElementById('stage');
const viewerHint = document.getElementById('viewerHint');
const viewerLoader = document.getElementById('viewerLoader');

/* ------------------------- 占位图兜底 ------------------------- */
/** 图片加载失败时，生成一个同色系的 SVG 占位图，保证交互不被破坏。 */
function placeholder(char, w, h, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${char.c1}"/>
        <stop offset="1" stop-color="${char.c2}"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="50%" fill="rgba(255,255,255,.85)" font-size="${Math.round(Math.min(w, h) * 0.12)}"
          font-family="PingFang SC, Microsoft YaHei, sans-serif" font-weight="700"
          text-anchor="middle" dominant-baseline="middle">${label}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/* --------------------------- 渲染卡片 --------------------------- */
function renderCards(list) {
  grid.innerHTML = '';

  if (!list.length) {
    emptyState.hidden = false;
    footCount.textContent = '0 位角色';
    return;
  }
  emptyState.hidden = true;
  footCount.textContent = `${list.length} 位角色`;

  const frag = document.createDocumentFragment();

  list.forEach((char) => {
    const li = document.createElement('li');
    li.className = 'card';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'card__btn';
    btn.dataset.id = char.id;
    btn.style.setProperty('--c1', char.c1);
    btn.style.setProperty('--c2', char.c2);
    btn.setAttribute('aria-label', `查看 ${char.name} 的详情`);

    const media = document.createElement('span');
    media.className = 'card__media';

    const initial = document.createElement('span');
    initial.className = 'card__initial';
    initial.textContent = char.element;
    initial.setAttribute('aria-hidden', 'true');

    const img = document.createElement('img');
    img.className = 'card__img';
    img.src = char.avatar;
    img.alt = char.name;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;

    img.addEventListener('load', () => {
      img.classList.add('is-ready');
      initial.classList.add('is-hidden');
    });
    img.addEventListener('error', () => {
      img.src = placeholder(char, 400, 400, char.element);
      img.classList.add('is-ready');
      initial.classList.add('is-hidden');
    });

    const tag = document.createElement('span');
    tag.className = 'card__tag';
    tag.textContent = char.element;
    tag.style.setProperty('--tag', char.c1);

    media.append(initial, img, tag);

    const meta = document.createElement('span');
    meta.className = 'card__meta';

    const name = document.createElement('span');
    name.className = 'card__name';
    name.textContent = char.name;

    const role = document.createElement('span');
    role.className = 'card__role';
    role.textContent = char.role;

    meta.append(name, role);
    btn.append(media, meta);
    li.append(btn);
    frag.append(li);
  });

  grid.append(frag);
}

/* =========================================================================
 * 详情查看器：单指拖动 / 双击放大 / 双指缩放 / 滚轮缩放
 * 用 translate3d + scale 自行做变换，便于同时控制「长图纵向浏览」和「放大后自由平移」。
 * ========================================================================= */
const MIN_SCALE = 1;
const MAX_SCALE = 5;

const view = {
  baseW: 0,      // 图片在 scale = 1 时的布局宽度
  baseH: 0,      // 图片在 scale = 1 时的布局高度
  scale: 1,
  x: 0,
  y: 0,
  ready: false
};

const pointers = new Map();
let gesture = null;      // 双指手势的起始快照
let lastTap = { t: 0, x: 0, y: 0 };
let moved = false;
let activeChar = null;

function applyTransform() {
  stage.style.transform =
    `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`;
}

/** 边界约束：图比容器小时居中，比容器大时不许拖出空白。 */
function clampView() {
  const vw = viewer.clientWidth;
  const vh = viewer.clientHeight;
  const w = view.baseW * view.scale;
  const h = view.baseH * view.scale;

  if (w <= vw) {
    view.x = (vw - w) / 2;
  } else {
    view.x = Math.min(0, Math.max(vw - w, view.x));
  }

  if (h <= vh) {
    view.y = (vh - h) / 2;
  } else {
    view.y = Math.min(0, Math.max(vh - h, view.y));
  }
}

function layoutImage() {
  const vw = viewer.clientWidth;
  const vh = viewer.clientHeight;
  const iw = modalImage.naturalWidth;
  const ih = modalImage.naturalHeight;
  if (!vw || !vh || !iw || !ih) return;

  // 宽度由 CSS 撑满容器，这里只读取布局尺寸并推算等比例高度，
  // 避免依赖图片 onload 与首帧渲染的先后顺序。
  view.baseW = modalImage.offsetWidth || vw;
  view.baseH = view.baseW * (ih / iw);

  view.ready = true;
  clampView();
  applyTransform();
}

function resetView() {
  view.scale = 1;
  view.x = 0;
  view.y = 0;
  layoutImage();
}

/** 以容器坐标 (px, py) 为锚点缩放到 target。 */
function zoomAt(px, py, target) {
  const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, target));
  if (next === view.scale) return;

  const cx = (px - view.x) / view.scale;
  const cy = (py - view.y) / view.scale;

  view.scale = next;
  view.x = px - cx * next;
  view.y = py - cy * next;

  clampView();
  applyTransform();
  hideHint();
}

function hideHint() {
  if (viewerHint) viewerHint.classList.add('is-gone');
}

function localPoint(ev) {
  const r = viewer.getBoundingClientRect();
  return { x: ev.clientX - r.left, y: ev.clientY - r.top };
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

/* ---------------------------- 指针事件 ---------------------------- */
viewer.addEventListener('pointerdown', (ev) => {
  // 图片已就绪但布局没跑（例如 load 事件被跳过）：这里补一次，避免查看器“卡死”
  if (!view.ready && modalImage.complete && modalImage.naturalWidth) {
    layoutImage();
  }
  if (!view.ready) return;
  // 某些环境（合成事件、指针已被释放）会抛错，不能让它中断整个手势流程
  try {
    viewer.setPointerCapture(ev.pointerId);
  } catch (_) { /* ignore */ }
  pointers.set(ev.pointerId, localPoint(ev));
  moved = false;
  viewer.classList.add('is-dragging');

  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    gesture = {
      scale: view.scale,
      x: view.x,
      y: view.y,
      dist: distance(a, b) || 1,
      mid: midpoint(a, b)
    };
  }
  hideHint();
});

viewer.addEventListener('pointermove', (ev) => {
  if (!view.ready || !pointers.has(ev.pointerId)) return;
  const prev = pointers.get(ev.pointerId);
  const now = localPoint(ev);
  pointers.set(ev.pointerId, now);

  if (pointers.size >= 2 && gesture) {
    const [a, b] = [...pointers.values()];
    const mid = midpoint(a, b);
    const nextScale = Math.min(
      MAX_SCALE,
      Math.max(MIN_SCALE, gesture.scale * (distance(a, b) / gesture.dist))
    );
    const ratio = nextScale / gesture.scale;

    view.scale = nextScale;
    view.x = mid.x - (gesture.mid.x - gesture.x) * ratio;
    view.y = mid.y - (gesture.mid.y - gesture.y) * ratio;

    clampView();
    applyTransform();
    moved = true;
    return;
  }

  // 单指：拖动（未放大时即为长图上下滚动）
  const dx = now.x - prev.x;
  const dy = now.y - prev.y;
  if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;

  view.x += dx;
  view.y += dy;
  clampView();
  applyTransform();
});

function endPointer(ev) {
  if (!pointers.has(ev.pointerId)) return;
  const point = pointers.get(ev.pointerId);
  pointers.delete(ev.pointerId);

  if (pointers.size < 2) gesture = null;
  if (pointers.size === 0) viewer.classList.remove('is-dragging');

  // 双击 / 双指轻点：在 1x 与 2.5x 之间切换
  if (ev.type === 'pointerup' && !moved) {
    const now = performance.now();
    const isDouble = now - lastTap.t < 320 &&
                     Math.hypot(point.x - lastTap.x, point.y - lastTap.y) < 30;

    if (isDouble) {
      lastTap.t = 0;
      if (view.scale > 1.05) {
        view.scale = 1;
        view.x = 0;
        view.y = 0;
        clampView();
        applyTransform();
      } else {
        zoomAt(point.x, point.y, 2.5);
      }
    } else {
      lastTap = { t: now, x: point.x, y: point.y };
    }
  }
}

viewer.addEventListener('pointerup', endPointer);
viewer.addEventListener('pointercancel', endPointer);

/* 滚轮缩放（桌面端） */
viewer.addEventListener('wheel', (ev) => {
  if (!view.ready) return;
  ev.preventDefault();
  const p = localPoint(ev);
  const factor = Math.exp(-ev.deltaY * 0.0016);
  zoomAt(p.x, p.y, view.scale * factor);
}, { passive: false });

/* iOS Safari：阻止页面级双指缩放抢走手势 */
const blockGesture = (e) => e.preventDefault();
document.addEventListener('gesturestart', blockGesture, { passive: false });

/* ------------------------------ 开关弹窗 ------------------------------ */
let lastFocused = null;

/* ---------- 图片格式协商：AVIF > WebP > JPEG ---------- */
/* AVIF 比 WebP 再小约 35%，但老浏览器不认；用 1x1 探针探测一次即可 */
const supportsWebp = (() => {
  try {
    const c = document.createElement('canvas');
    c.width = 1;
    c.height = 1;
    return c.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  } catch (_) {
    return false;
  }
})();

const AVIF_PROBE = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKW1kYXQSAAoIGAAGiAhoNCAyExlHh4Yhh5555oAAAJBAyRxgimo=';

let preferredFormat = supportsWebp ? 'webp' : 'jpg';

(function detectAvif() {
  let settled = false;
  const settle = (ok) => {
    if (settled) return;
    settled = true;
    if (ok) {
      preferredFormat = 'avif';
      setTimeout(prefetchFirst, 1200);   // 探测通过后只预热首张
    }
  };
  const probe = new Image();
  probe.onload = () => settle(probe.width > 0);
  probe.onerror = () => settle(false);
  probe.src = AVIF_PROBE;
  setTimeout(() => settle(false), 1500);   // 兜底，避免探测挂起
})();

function withFormat(path, fmt) {
  return path.replace(/\.(jpe?g|png|webp|avif)$/i, '') + '.' + fmt;
}

/** 按支持度给出候选地址：体积最小的在前，加载失败逐级回退 */
function sourceChain(path) {
  const all = ['avif', 'webp', 'jpg'];
  const start = Math.max(0, all.indexOf(preferredFormat));
  return all
    .slice(start)
    .filter((f) => (f === 'webp' ? supportsWebp : true))
    .map((f) => withFormat(path, f));
}

/** 空闲时只预热第一张卡，避免图鉴变多后首屏被 10 张详情图抢带宽；
 *  其余卡片在手指按下时预热（见 pointerdown）。弱网/省流量模式跳过。 */
function prefetchFirst() {
  const conn = navigator.connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;
  const c = CHARACTERS[0];
  if (!c || !c.detail) return;
  const img = new Image();
  img.decoding = 'async';
  img.src = sourceChain(c.detail)[0];
}

function showLoader() {
  if (viewerLoader) viewerLoader.hidden = false;
}

function hideLoader() {
  if (viewerLoader) viewerLoader.hidden = true;
}

function openModal(char) {
  activeChar = char;
  lastFocused = document.activeElement;

  modalTitle.textContent = char.name;
  modalRole.textContent = char.role;

  view.scale = 1;
  view.x = 0;
  view.y = 0;
  view.ready = false;

  modalImage.alt = char.name;
  modalImage.style.width = '';
  modalImage.style.height = '';
  modalImage.classList.remove('is-ready');

  const chain = sourceChain(char.detail);
  let step = 0;

  showLoader();

  modalImage.onerror = () => {
    // 逐级回退：avif → webp → jpg → 占位图
    step += 1;
    if (step < chain.length) {
      modalImage.src = chain[step];
      return;
    }
    modalImage.onerror = null;
    hideLoader();
    modalImage.src = placeholder(char, 900, 2600, char.name);
  };

  modalImage.onload = () => {
    // 直接同步布局：尺寸由 CSS 决定，无需等待下一帧；
    // 依赖 rAF 会在无绘制的环境里丢帧，导致查看器永久不可交互。
    const reveal = () => {
      hideLoader();
      modalImage.classList.add('is-ready');
      layoutImage();
    };
    // decode() 保证首帧就有像素；否则“已加载未解码”会闪一帧空白
    if (typeof modalImage.decode === 'function') {
      modalImage.decode().then(reveal, reveal);
    } else {
      reveal();
    }
  };

  modalImage.src = chain[0];

  // 缓存命中时 onload 可能已经错过
  if (modalImage.complete && modalImage.naturalWidth) {
    hideLoader();
    modalImage.classList.add('is-ready');
    layoutImage();
  }

  modal.hidden = false;
  document.body.classList.add('is-locked');
  viewerHint.classList.remove('is-gone');

  // 地址栏带上角色 id，便于分享 / 刷新后复现
  try {
    history.replaceState(null, '', '#' + char.id);
  } catch (_) { /* file:// 下个别浏览器会拒绝，忽略即可 */ }

  // 入场后把焦点移入对话框（Tab 可到关闭按钮，Esc 随时可用）
  requestAnimationFrame(() => {
    const frame = document.getElementById('modalFrame');
    if (frame) frame.focus({ preventScroll: true });
  });
}

function closeModal() {
  if (modal.hidden) return;

  modal.hidden = true;
  document.body.classList.remove('is-locked');
  hideLoader();

  view.scale = 1;
  view.x = 0;
  view.y = 0;
  view.ready = false;

  modalImage.removeAttribute('src');
  modalImage.onload = null;
  modalImage.onerror = null;
  activeChar = null;

  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus({ preventScroll: true });
  }

  try {
    history.replaceState(null, '', location.pathname + location.search);
  } catch (_) { /* ignore */ }
}

/* 卡片点击（事件委托） */
grid.addEventListener('click', (ev) => {
  const btn = ev.target.closest('.card__btn');
  if (!btn) return;
  const char = CHARACTERS.find((c) => c.id === btn.dataset.id);
  if (char) openModal(char);
});

/* 手指刚按下卡片就预热详情图：等 click 触发时通常已在下载甚至下完 */
const preloaded = new Set();
grid.addEventListener('pointerdown', (ev) => {
  const btn = ev.target.closest('.card__btn');
  if (!btn) return;
  const char = CHARACTERS.find((c) => c.id === btn.dataset.id);
  if (!char || preloaded.has(char.id)) return;
  preloaded.add(char.id);
  const probe = new Image();
  probe.decoding = 'async';
  probe.src = sourceChain(char.detail)[0];
});

modalClose.addEventListener('click', closeModal);

/* 点击遮罩层关闭 */
modal.querySelectorAll('[data-close]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

/* 点击图片以外的空白区域也关闭（移动端没有可见遮罩，用这个兜底） */
viewer.addEventListener('click', (ev) => {
  if (!view.ready || moved) return;
  if (ev.target === modalImage) return;

  const p = localPoint(ev);
  const w = view.baseW * view.scale;
  const h = view.baseH * view.scale;
  const inside = p.x >= view.x && p.x <= view.x + w &&
                 p.y >= view.y && p.y <= view.y + h;

  if (!inside) closeModal();
});

/* Esc 关闭 */
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && !modal.hidden) {
    ev.preventDefault();
    closeModal();
  }
});

/* 视口变化：重排图片并保持缩放比例 */
let resizeTimer = 0;
window.addEventListener('resize', () => {
  if (modal.hidden) return;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (!view.ready) return;
    const ratio = view.scale;
    layoutImage();
    view.scale = ratio;
    clampView();
    applyTransform();
  }, 120);
});

/* ------------------------------ 启动 ------------------------------ */
renderCards(CHARACTERS);

/** 支持 index.html#erin 这类深链接，直接打开对应角色。 */
function openFromHash() {
  const id = decodeURIComponent(location.hash.replace(/^#/, ''));
  const char = CHARACTERS.find((c) => c.id === id);
  if (char) {
    openModal(char);
  } else if (!modal.hidden) {
    closeModal();
  }
}

window.addEventListener('hashchange', openFromHash);
openFromHash();
