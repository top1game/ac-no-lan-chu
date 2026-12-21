// Lớp DOM phủ lên canvas 3D: số sát thương, thanh máu địch, nhãn tên, gợi ý [F], thẻ tên Hồi, banner boss,
// màn chuyển cảnh, chớp sáng, viền đỏ khi máu thấp, nút chất lượng đồ họa và cần điều khiển ảo.
import * as THREE from 'three';

const _v = new THREE.Vector3();

function el(tag, cls, parent, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}

export class Overlay3D {
  constructor(host, engine) {
    this.engine = engine;
    this.root = el('div', 'g3d-overlay');
    host.insertBefore(this.root, host.querySelector('#touch-controls'));
    this.barsLayer = el('div', 'g3d-layer', this.root);
    this.textLayer = el('div', 'g3d-layer', this.root);
    this.prompt = el('div', 'g3d-prompt hidden', this.root);
    this.vignette = el('div', 'g3d-vignette', this.root);
    this.flashEl = el('div', 'g3d-flash', this.root);
    this.title = el('div', 'g3d-title', this.root);
    this.boss = el('div', 'g3d-boss', this.root);
    this.curtain = el('div', 'g3d-curtain', this.root);
    this.curtain.style.opacity = '1';
    this.covered = true;
    this.texts = [];
    this.toolbar = el('div', 'g3d-toolbar', host);
  }

  addToolbarButton(label, title, onClick) {
    const b = el('button', 'g3d-tool-btn', this.toolbar, label);
    b.title = title;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick(b);
    });
    return b;
  }

  project(world, out) {
    _v.copy(world).project(this.engine.camera);
    out.visible = _v.z < 1 && _v.x > -1.3 && _v.x < 1.3 && _v.y > -1.3 && _v.y < 1.3;
    out.x = ((_v.x + 1) / 2) * this.engine.width;
    out.y = ((1 - _v.y) / 2) * this.engine.height;
    return out;
  }

  // ===== Số bay / chữ nổi =====
  addText(worldPos, text, color = '#ffffff', size = 13, { crit = false, life = 0.9, rise = 42 } = {}) {
    if (this.texts.length > 60) {
      const old = this.texts.shift();
      old.el.remove();
    }
    const e = el('div', `g3d-text${crit ? ' crit' : ''}`, this.textLayer, text);
    e.style.color = color;
    e.style.fontSize = `${size}px`;
    this.texts.push({ el: e, pos: worldPos.clone(), t: 0, life, rise, crit, jitter: (Math.random() - 0.5) * 14 });
  }

  createBar({ width = 40, color = '#ef4444', boss = false }) {
    const wrap = el('div', `g3d-bar${boss ? ' boss' : ''}`, this.barsLayer);
    wrap.style.width = `${width}px`;
    const lag = el('div', 'g3d-bar-lag', wrap);
    const fill = el('div', 'g3d-bar-fill', wrap);
    fill.style.background = color;
    let shown = 1;
    let lagV = 1;
    return {
      setRatio(r) { shown = Math.max(0, Math.min(1, r)); fill.style.transform = `scaleX(${shown})`; },
      tick(dt) {
        lagV += (shown - lagV) * Math.min(1, dt * 4);
        lag.style.transform = `scaleX(${lagV})`;
      },
      place(x, y, vis) {
        wrap.style.display = vis ? 'block' : 'none';
        if (vis) wrap.style.transform = `translate3d(${x - width / 2}px, ${y}px, 0)`;
      },
      dispose() { wrap.remove(); }
    };
  }

  createLabel(text, cls = '') {
    const e = el('div', `g3d-label ${cls}`, this.barsLayer, text);
    return {
      el: e,
      setText(t) { e.textContent = t; },
      setClass(c) { e.className = `g3d-label ${c}`; },
      place(x, y, vis) {
        e.style.display = vis ? 'block' : 'none';
        if (vis) e.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
      },
      dispose() { e.remove(); }
    };
  }

  setPrompt(text, screen) {
    if (!text || !screen || !screen.visible) {
      this.prompt.classList.add('hidden');
      return;
    }
    if (this.prompt.textContent !== text) this.prompt.textContent = text;
    this.prompt.classList.remove('hidden');
    this.prompt.style.transform = `translate3d(${screen.x}px, ${screen.y}px, 0) translate(-50%, -100%)`;
  }

  showTitle(kicker, title, sub) {
    this.title.innerHTML = '';
    el('div', 'g3d-title-kicker', this.title, kicker);
    el('div', 'g3d-title-main', this.title, title);
    if (sub) el('div', 'g3d-title-sub', this.title, sub);
    this.title.classList.remove('show');
    void this.title.offsetWidth;
    this.title.classList.add('show');
  }

  showBossBanner(name) {
    this.boss.innerHTML = '';
    el('div', 'g3d-boss-kicker', this.boss, '⚔ CƯỜNG ĐỊCH XUẤT HIỆN ⚔');
    el('div', 'g3d-boss-name', this.boss, name);
    this.boss.classList.remove('show');
    void this.boss.offsetWidth;
    this.boss.classList.add('show');
  }

  flash(color = '#ffffff', alpha = 0.3, ms = 180) {
    const f = this.flashEl;
    f.style.transition = 'none';
    f.style.background = color;
    f.style.opacity = String(alpha);
    void f.offsetWidth;
    f.style.transition = `opacity ${ms}ms ease-out`;
    f.style.opacity = '0';
  }

  setVignette(v) {
    this.vignette.style.opacity = String(Math.max(0, Math.min(1, v)));
  }

  cover(ms = 400, color = '#02040c') {
    this.curtain.style.background = `radial-gradient(circle at 50% 55%, ${color} 0%, #02040c 75%)`;
    this.curtain.style.transition = `opacity ${ms}ms ease-in`;
    this.curtain.style.opacity = '1';
    this.covered = true;
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  reveal(ms = 700) {
    this.curtain.style.transition = `opacity ${ms}ms ease-out`;
    this.curtain.style.opacity = '0';
    this.covered = false;
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  update(dt) {
    const out = { x: 0, y: 0, visible: false };
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const t = this.texts[i];
      t.t += dt;
      const k = t.t / t.life;
      if (k >= 1) {
        t.el.remove();
        this.texts.splice(i, 1);
        continue;
      }
      this.project(t.pos, out);
      const rise = (1 - Math.pow(1 - k, 3)) * t.rise;
      const pop = t.crit ? (k < 0.15 ? 1.6 - k * 4 : 1) : k < 0.12 ? 1.25 - k * 2 : 1;
      t.el.style.opacity = out.visible ? String(1 - k * k) : '0';
      t.el.style.transform = `translate3d(${out.x + t.jitter * k}px, ${out.y - rise}px, 0) translate(-50%, -50%) scale(${pop})`;
    }
  }

  clearTransient() {
    this.texts.forEach((t) => t.el.remove());
    this.texts = [];
    this.prompt.classList.add('hidden');
  }
}

// Cần điều khiển ảo cho điện thoại: trả về vector (x sang phải, z hướng về phía camera).
export class TouchJoystick {
  constructor(host, onChange) {
    this.onChange = onChange;
    this.base = document.createElement('div');
    this.base.className = 'g3d-joy';
    this.knob = el('div', 'g3d-joy-knob', this.base);
    host.insertBefore(this.base, host.firstChild);
    this.pointerId = null;
    const radius = 46;
    const update = (e) => {
      const r = this.base.getBoundingClientRect();
      let dx = e.clientX - (r.left + r.width / 2);
      let dy = e.clientY - (r.top + r.height / 2);
      const len = Math.hypot(dx, dy);
      if (len > radius) {
        dx = (dx / len) * radius;
        dy = (dy / len) * radius;
      }
      this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
      let x = dx / radius;
      let z = dy / radius;
      if (Math.hypot(x, z) < 0.15) { x = 0; z = 0; }
      this.onChange(x, z);
    };
    const end = (e) => {
      if (this.pointerId !== e.pointerId) return;
      this.pointerId = null;
      this.base.classList.remove('active');
      this.knob.style.transform = 'translate(0px, 0px)';
      this.onChange(0, 0);
    };
    this.base.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.pointerId = e.pointerId;
      try { this.base.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ }
      this.base.classList.add('active');
      update(e);
    }, { passive: false });
    this.base.addEventListener('pointermove', (e) => {
      if (this.pointerId === e.pointerId) update(e);
    });
    this.base.addEventListener('pointerup', end);
    this.base.addEventListener('pointercancel', end);
    this.base.addEventListener('lostpointercapture', end);
  }

  reset() {
    this.pointerId = null;
    this.base.classList.remove('active');
    this.knob.style.transform = 'translate(0px, 0px)';
    this.onChange(0, 0);
  }
}
