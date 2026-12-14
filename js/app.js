/* React app: components, 3D robot (Three.js), cursor, animations. Data lives in data.js */
const { useState, useEffect, useRef } = React;
const html = htm.bind(React.createElement);

const P = {
  gh: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  li: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  ml: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  cd: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  ig: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  bag: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
};
const Ic = ({ k }) =>
  html`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    dangerouslySetInnerHTML=${{ __html: P[k] }}
  />`;
const uri = (x) => "data:image/svg+xml;utf8," + encodeURIComponent(x);
const AV = uri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2150"/><stop offset="1" stop-color="#4a2a7a"/></linearGradient></defs><rect width="200" height="200" fill="url(#b)"/><path d="M28 200c0-46 32-66 72-66s72 20 72 66z" fill="#00c8d8"/><rect x="88" y="112" width="24" height="30" rx="10" fill="#c28660"/><ellipse cx="100" cy="82" rx="36" ry="42" fill="#d29a73"/><path d="M62 80c-6-40 22-52 40-52s46 12 38 52c-6-14-12-24-38-24s-34 10-40 24z" fill="#14141c"/><circle cx="86" cy="86" r="4" fill="#14141c"/><circle cx="114" cy="86" r="4" fill="#14141c"/><path d="M88 108q12 9 24 0" stroke="#7a3f33" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
);
const COL = [
  ["00f0ff", "7b5cff"],
  ["ff2bd6", "7b5cff"],
  ["7b5cff", "00f0ff"],
  ["00f0ff", "ff2bd6"],
];
const ph = (i, p) => {
  const c = COL[i % 4];
  return uri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#${c[0]}"/><stop offset="1" stop-color="#${c[1]}"/></linearGradient></defs><rect width="400" height="220" fill="#0b0e24"/><rect x="36" y="26" width="328" height="168" rx="14" fill="url(#g)" opacity=".22"/><rect x="36" y="26" width="328" height="28" rx="14" fill="url(#g)" opacity=".7"/><circle cx="56" cy="40" r="4" fill="#fff"/><circle cx="70" cy="40" r="4" fill="#fff" opacity=".6"/><rect x="56" y="76" width="130" height="14" rx="7" fill="#fff" opacity=".5"/><rect x="56" y="100" width="200" height="8" rx="4" fill="#fff" opacity=".25"/><rect x="56" y="118" width="170" height="8" rx="4" fill="#fff" opacity=".25"/><rect x="56" y="146" width="80" height="26" rx="13" fill="url(#g)"/><rect x="250" y="76" width="94" height="96" rx="10" fill="url(#g)" opacity=".5"/><text x="200" y="212" font-size="13" fill="#fff" opacity=".6" text-anchor="middle" font-family="sans-serif">Project image placeholder: ${p.t}</text></svg>`,
  );
};

function Reveal({ as = "div", cls = "", d = 0, fx = "u", children, ...r }) {
  const ref = useRef();
  const F = {
    l: "translateX(-110px) rotate(-2deg)",
    r: "translateX(110px) rotate(2deg)",
    z: "scale(.6) translateY(40px)",
    u: "translateY(70px) scale(.95)",
  };
  useEffect(() => {
    const el = ref.current;
    const o = new IntersectionObserver(
      (e) => {
        const x = e[0];
        if (x.isIntersecting) {
          el.classList.add("in");
          el.classList.remove("gone");
        } else {
          el.classList.remove("in");
          el.classList.toggle("gone", x.boundingClientRect.top < 0);
        }
      },
      { threshold: 0.12, rootMargin: "-4% 0px -4% 0px" },
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return React.createElement(
    as,
    {
      ref,
      className: "rv " + cls,
      style: { transitionDelay: d + "ms", "--from": F[fx], ...(r.style || {}) },
      ...r,
    },
    children,
  );
}

function Scene() {
  const ref = useRef();
  useEffect(() => {
    let R;
    try {
      R = new THREE.WebGLRenderer({
        canvas: ref.current,
        alpha: true,
        antialias: true,
      });
    } catch (e) {
      return;
    }
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const S = new THREE.Scene(),
      C = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    C.position.z = 9;
    const shapes = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(
        i % 2
          ? new THREE.OctahedronGeometry(0.3)
          : new THREE.BoxGeometry(0.4, 0.4, 0.4),
        new THREE.MeshBasicMaterial({
          color: i % 3 ? 0x7b5cff : 0xff2bd6,
          wireframe: true,
        }),
      );
      m.position.set(
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 8 - 3,
      );
      m.userData.s = Math.random() * 0.02 + 0.005;
      shapes.push(m);
      S.add(m);
    }
    const N = 900,
      pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 36;
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(
      pg,
      new THREE.PointsMaterial({
        color: 0x8fa4ff,
        size: 0.05,
        transparent: true,
        opacity: 0.8,
      }),
    );
    S.add(pts);
    const mouse = { x: 0, y: 0 };
    let sy = 0;
    const rs = () => {
      R.setSize(innerWidth, innerHeight, false);
      C.aspect = innerWidth / innerHeight;
      C.updateProjectionMatrix();
    };
    const mv = (e) => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1;
      mouse.y = (e.clientY / innerHeight) * 2 - 1;
    };
    const sc = () => {
      sy = scrollY;
    };
    rs();
    addEventListener("resize", rs);
    addEventListener("pointermove", mv);
    addEventListener("scroll", sc, { passive: true });
    let id,
      t = 0;
    const loop = () => {
      id = requestAnimationFrame(loop);
      t += 0.01;
      shapes.forEach((m) => {
        m.rotation.x += m.userData.s;
        m.rotation.y += m.userData.s * 1.4;
        m.position.y += Math.sin(t + m.position.x) * 0.004;
      });
      pts.rotation.y = t * 0.03 + mouse.x * 0.1;
      pts.rotation.x = mouse.y * 0.05;
      pts.position.y = sy * 0.003;
      R.render(S, C);
    };
    loop();
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", rs);
      removeEventListener("pointermove", mv);
      removeEventListener("scroll", sc);
      R.dispose();
    };
  }, []);
  return html`<canvas id="cv" ref=${ref} />`;
}

function Person() {
  const box = useRef(),
    cv = useRef();
  useEffect(() => {
    let R;
    try {
      R = new THREE.WebGLRenderer({
        canvas: cv.current,
        alpha: true,
        antialias: true,
      });
    } catch (e) {
      return;
    }
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const S = new THREE.Scene(),
      C = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    S.add(new THREE.HemisphereLight(0xdfe6ff, 0x1a1030, 1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(2, 4, 6);
    const rc = new THREE.PointLight(0x00f0ff, 2.2, 14);
    rc.position.set(-4, 1, 3);
    const rm = new THREE.PointLight(0xff2bd6, 1, 14);
    rm.position.set(4, 0, -1);
    S.add(key, rc, rm);
    const M = (c, r, m, e) =>
      new THREE.MeshStandardMaterial({
        color: c,
        roughness: r,
        metalness: m || 0,
        emissive: e || 0,
        emissiveIntensity: 0.6,
      });
    const wh = M(0xf2f5f9, 0.22, 0.05),
      tl = M(0x14b8b0, 0.3, 0.1, 0x0a6e6a),
      dk = M(0x2a2f3a, 0.5, 0.3),
      vz = M(0x070a12, 0.08, 0.7);
    const add = (g, m, x, y, z, p, sc) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(x, y, z);
      if (sc) o.scale.set(sc[0], sc[1], sc[2]);
      p.add(o);
      return o;
    };
    const root = new THREE.Group(),
      body = new THREE.Group(),
      headG = new THREE.Group();
    S.add(root);
    root.add(body);
    body.add(headG);
    headG.position.y = 1.4;
    // head
    add(
      new THREE.SphereGeometry(0.85, 48, 36),
      wh,
      0,
      0,
      0,
      headG,
      [1.05, 0.95, 0.95],
    );
    const seam = add(
      new THREE.TorusGeometry(0.815, 0.006, 6, 72),
      new THREE.MeshBasicMaterial({ color: 0xb7c0cc }),
      0,
      0,
      0,
      headG,
    );
    seam.rotation.y = Math.PI / 2;
    add(
      new THREE.SphereGeometry(1, 40, 28),
      vz,
      0,
      -0.02,
      0.6,
      headG,
      [0.7, 0.47, 0.32],
    );
    [-1, 1].forEach((k) => {
      const e = add(
        new THREE.CylinderGeometry(0.2, 0.2, 0.14, 28),
        tl,
        k * 0.93,
        -0.02,
        0,
        headG,
      );
      e.rotation.z = Math.PI / 2;
    });
    // face screen texture
    const fc = document.createElement("canvas");
    fc.width = 512;
    fc.height = 256;
    const fx = fc.getContext("2d");
    const tex = new THREE.CanvasTexture(fc);
    add(
      new THREE.PlaneGeometry(1.1, 0.55),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
      0,
      -0.02,
      0.925,
      headG,
    );
    const face = (mood, gx, gy, bk, T) => {
      fx.clearRect(0, 0, 512, 256);
      const h = Math.max(0, mood),
        s = Math.max(0, -mood);
      const col = `rgb(${(25 + s * 60) | 0},${(211 - s * 60) | 0},${(197 + s * 10) | 0})`;
      fx.shadowColor = col;
      fx.shadowBlur = 26;
      [-1, 1].forEach((k) => {
        const r = 62;
        fx.save();
        fx.translate(256 + k * 118, 100);
        fx.scale(1, Math.max(0.08, 1 - bk));
        fx.beginPath();
        if (s > 0.02) {
          const dr = s * r * 1.2,
            ox = k * r * 1.2,
            ix = -k * r * 1.2;
          fx.moveTo(ox, -r * 1.3 + dr);
          fx.lineTo(ix, -r * 1.3);
          fx.lineTo(ix, r * 1.5);
          fx.lineTo(ox, r * 1.5);
          fx.closePath();
        } else fx.rect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.8);
        fx.clip();
        if (h > 0.02) {
          fx.beginPath();
          fx.rect(
            -r * 1.4,
            -r * 1.4,
            r * 2.8,
            r * 1.4 + r * (1.3 - 1.4 * h) * 1,
          );
          fx.clip();
        }
        const g = fx.createRadialGradient(0, 0, r * 0.3, 0, 0, r);
        g.addColorStop(0, "#0b2a33");
        g.addColorStop(0.45, col);
        g.addColorStop(1, "#0a8f8a");
        fx.fillStyle = g;
        fx.beginPath();
        fx.arc(0, 0, r, 0, 7);
        fx.fill();
        fx.shadowBlur = 0;
        fx.fillStyle = "#04141a";
        fx.beginPath();
        fx.arc(gx * r * 0.3, gy * r * 0.3, r * 0.42, 0, 7);
        fx.fill();
        fx.fillStyle = "#fff";
        fx.beginPath();
        fx.arc(gx * r * 0.3 - r * 0.18, gy * r * 0.3 - r * 0.2, r * 0.14, 0, 7);
        fx.fill();
        fx.restore();
        fx.shadowBlur = 26;
      });
      fx.strokeStyle = col;
      fx.lineWidth = 8;
      fx.lineCap = "round";
      const w = 26 + h * 22,
        c = (h - s) * 26;
      fx.beginPath();
      fx.moveTo(256 - w, 205 - c * 0.3);
      fx.quadraticCurveTo(256, 205 + c * 1.6, 256 + w, 205 - c * 0.3);
      fx.stroke();
      if (s > 0.5) {
        const ty = (T * 70) % 70;
        fx.shadowBlur = 0;
        fx.globalAlpha = 1 - ty / 70;
        fx.fillStyle = "#8fd3ff";
        fx.beginPath();
        fx.ellipse(256 - 118 - 30, 175 + ty, 7, 11, 0, 0, 7);
        fx.fill();
        fx.globalAlpha = 1;
      }
      tex.needsUpdate = true;
    };
    // torso
    add(
      new THREE.CylinderGeometry(0.5, 0.45, 0.9, 28),
      wh,
      0,
      0,
      0,
      body,
      [1, 1, 0.75],
    );
    add(
      new THREE.CylinderGeometry(0.505, 0.47, 0.24, 28),
      tl,
      0,
      -0.33,
      0,
      body,
      [1, 1, 0.77],
    );
    add(
      new THREE.CylinderGeometry(0.1, 0.1, 0.2, 12),
      tl,
      0,
      0.12,
      0.36,
      body,
    ).rotation.x = Math.PI / 2;
    add(new THREE.CylinderGeometry(0.13, 0.15, 0.22, 16), dk, 0, 0.55, 0, body);
    add(
      new THREE.SphereGeometry(0.3, 24, 16),
      dk,
      0,
      -0.55,
      0,
      body,
      [1, 0.8, 0.8],
    );
    // arms
    const arms = [];
    [-1, 1].forEach((k) => {
      const a = new THREE.Group();
      a.position.set(k * 0.62, 0.3, 0);
      body.add(a);
      arms.push([a, k]);
      add(new THREE.SphereGeometry(0.2, 20, 16), wh, 0, 0, 0, a);
      add(new THREE.SphereGeometry(0.14, 16, 12), tl, k * 0.1, 0.02, 0, a);
      add(new THREE.CylinderGeometry(0.12, 0.1, 0.5, 18), wh, 0, -0.28, 0, a);
      add(new THREE.SphereGeometry(0.11, 14, 12), dk, 0, -0.55, 0, a);
      add(new THREE.CylinderGeometry(0.11, 0.09, 0.45, 18), wh, 0, -0.82, 0, a);
      add(new THREE.SphereGeometry(0.13, 16, 14), wh, 0, -1.1, 0, a);
      const l = new THREE.Group();
      l.position.set(k * 0.25, -0.7, 0);
      body.add(l);
      add(new THREE.CylinderGeometry(0.16, 0.14, 0.45, 18), wh, 0, -0.25, 0, l);
      add(new THREE.SphereGeometry(0.16, 16, 12), tl, 0, -0.5, 0.02, l);
      add(new THREE.CylinderGeometry(0.2, 0.17, 0.6, 18), wh, 0, -0.9, 0, l);
      add(
        new THREE.SphereGeometry(0.28, 20, 14),
        wh,
        0,
        -1.32,
        0.1,
        l,
        [1, 0.6, 1.4],
      );
      add(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 18), tl, 0, -1.12, 0, l);
    });
    // floor
    const fl = add(
      new THREE.CircleGeometry(1.5, 40),
      new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.35,
      }),
      0,
      -2.2,
      0,
      root,
    );
    fl.rotation.x = -Math.PI / 2;
    const r1 = add(
      new THREE.TorusGeometry(1.25, 0.02, 8, 70),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff }),
      0,
      -2.19,
      0,
      root,
    );
    r1.rotation.x = Math.PI / 2;
    const r2 = add(
      new THREE.TorusGeometry(0.9, 0.015, 8, 70),
      new THREE.MeshBasicMaterial({ color: 0xff2bd6 }),
      0,
      -2.19,
      0,
      root,
    );
    r2.rotation.x = Math.PI / 2;
    // cursor tracking
    const m = { x: -0.5, y: 0, d: 1e4, moved: false },
      cl = (v, a) => Math.max(-a, Math.min(a, v));
    const mv = (e) => {
      const r = cv.current.getBoundingClientRect(),
        cx = r.left + r.width / 2,
        cy = r.top + r.height * 0.3;
      m.x = ((e.clientX - cx) / innerWidth) * 2.4;
      m.y = ((e.clientY - cy) / innerHeight) * 2.4;
      m.moved = true;
      m.d = Math.hypot(e.clientX - cx, e.clientY - (r.top + r.height * 0.5));
      m.w = r.width;
    };
    const lv = () => {
      m.d = 1e4;
    };
    addEventListener("pointermove", mv);
    addEventListener("pointerdown", mv);
    document.documentElement.addEventListener("mouseleave", lv);
    const rs = () => {
      const w = box.current.clientWidth,
        h = box.current.clientHeight;
      if (!w || !h) return;
      R.setSize(w, h, false);
      C.aspect = w / h;
      C.position.set(0, -0.05, 8.8 * Math.max(1, 0.68 / (w / h)));
      C.lookAt(0, -0.05, 0);
      C.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(rs);
    ro.observe(box.current);
    rs();
    let id,
      nb = 2,
      bl = 0,
      mood = 0;
    const loop = () => {
      id = requestAnimationFrame(loop);
      const T = performance.now() / 1000;
      const near = (m.w || 400) * 0.95,
        far = near * 2;
      const t2 = Math.min(1, Math.max(0, (m.d - near) / (far - near)));
      const target = m.moved ? 1 - 2 * t2 : 0;
      mood += (target - mood) * 0.05;
      const h = Math.max(0, mood),
        s = Math.max(0, -mood);
      const yaw = cl(m.x * 0.7, 0.7) * (1 - s * 0.4),
        pit = cl(m.y * 0.5, 0.35) + s * 0.32;
      headG.rotation.y += (yaw - headG.rotation.y) * 0.08;
      headG.rotation.x += (pit - headG.rotation.x) * 0.08;
      headG.rotation.z = -headG.rotation.y * 0.05 + Math.sin(T * 8) * 0.04 * h;
      if (T > nb) {
        bl = T;
        nb = T + 2 + Math.random() * 3;
      }
      const k = T - bl,
        bk = k < 0.16 ? Math.sin((k / 0.16) * Math.PI) : 0;
      face(
        mood,
        cl(m.x * 1.4 - headG.rotation.y, 1),
        cl(m.y * 1.2 - headG.rotation.x, 1),
        bk,
        T,
      );
      body.rotation.y += (yaw * 0.2 - body.rotation.y) * 0.06;
      body.rotation.x = s * 0.1;
      body.position.y =
        Math.sin(T * 1.6) * 0.02 -
        s * 0.08 +
        Math.abs(Math.sin(T * 5)) * 0.14 * h;
      arms.forEach(([a, k]) => {
        const tgt =
          k * (0.12 + h * 1.5 - s * 0.07) +
          (k > 0 ? Math.sin(T * 9) * 0.28 * h : 0);
        a.rotation.z += (tgt - a.rotation.z) * 0.12;
      });
      r1.rotation.z = T;
      r2.rotation.z = -T * 1.4;
      R.render(S, C);
    };
    loop();
    return () => {
      cancelAnimationFrame(id);
      ro.disconnect();
      removeEventListener("pointermove", mv);
      removeEventListener("pointerdown", mv);
      document.documentElement.removeEventListener("mouseleave", lv);
      R.dispose();
    };
  }, []);
  return html`<div class="stage" ref=${box}>
    <div class="orb"></div>
    <canvas ref=${cv}></canvas>
  </div>`;
}

function Cursor() {
  const a = useRef(),
    b = useRef();
  useEffect(() => {
    document.body.classList.add("cx");
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      id;
    const mv = (e) => {
      x = e.clientX;
      y = e.clientY;
      a.current.style.transform = `translate(${x}px,${y}px)`;
      b.current.classList.toggle(
        "hv",
        !!e.target.closest("a,button,.card,input,textarea"),
      );
      const m = e.target.closest(".btn");
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(x - r.left - r.width / 2) * 0.2}px,${(y - r.top - r.height / 2) * 0.3}px)`;
      }
    };
    const lv = (e) => {
      const m = e.target.closest && e.target.closest(".btn");
      if (m) m.style.transform = "";
    };
    const dn = (e) => {
      const s = document.createElement("span");
      s.className = "rp";
      s.style.left = e.clientX + "px";
      s.style.top = e.clientY + "px";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 700);
    };
    const loop = () => {
      id = requestAnimationFrame(loop);
      rx += (x - rx) * 0.15;
      ry += (y - ry) * 0.15;
      b.current.style.transform = `translate(${rx}px,${ry}px)`;
    };
    loop();
    addEventListener("pointermove", mv);
    document.addEventListener("pointerout", lv);
    addEventListener("pointerdown", dn);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("pointermove", mv);
      document.removeEventListener("pointerout", lv);
      removeEventListener("pointerdown", dn);
    };
  }, []);
  return html`<div class="cur" ref=${a}></div>
    <div class="ring" ref=${b}></div>`;
}

function Progress() {
  const r = useRef();
  useEffect(() => {
    const f = () => {
      r.current.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
    };
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return html`<div id="bar" ref=${r}></div>`;
}

function Typing({ words }) {
  const [t, setT] = useState("");
  useEffect(() => {
    let w = 0,
      c = 0,
      del = false,
      id;
    const step = () => {
      const s = words[w];
      c += del ? -1 : 1;
      setT(s.slice(0, c));
      let n = del ? 35 : 80;
      if (!del && c === s.length) {
        del = true;
        n = 1400;
      } else if (del && c === 0) {
        del = false;
        w = (w + 1) % words.length;
        n = 300;
      }
      id = setTimeout(step, n);
    };
    step();
    return () => clearTimeout(id);
  }, []);
  return html`<div class="role">${t}<i></i></div>`;
}

/* Makes links safe: "github.com/x" becomes "https://github.com/x" */
const U = (u) => {
  u = (u || "").trim();
  if (!u) return "";
  return /^(https?:|mailto:|tel:|#|\/)/i.test(u) ? u : "https://" + u;
};
/* Click handler: opens the link in a new tab (falls back to same tab if blocked) */
const go = (e, u) => {
  e.preventDefault();
  e.stopPropagation();
  const w = window.open(U(u), "_blank");
  if (w) w.opener = null;
  else window.location.href = U(u);
};

function Tilt({ children, d }) {
  const ref = useRef();
  const mv = (e) => {
    const r = ref.current.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--mx", x * 100 + "%");
    ref.current.style.setProperty("--my", y * 100 + "%");
  };
  const lv = () => {
    ref.current.style.transform = "";
  };
  return html`<${Reveal} d=${d} fx="z"
    ><div
      class="glass card"
      ref=${ref}
      onPointerMove=${mv}
      onPointerLeave=${lv}
    >
      ${children}
    </div><//
  >`;
}

function Head({ t, s }) {
  return html`<${Reveal}
    ><h2>${t}</h2>
    <p class="sub">${s}</p><//
  >`;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ n: "", e: "", m: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return html`<div class="contact">
    <${Reveal} cls="glass" fx="l"
      ><div>
        <div class="ci"><em>✉️</em>${D.email}</div>
        ${D.phone && html`<div class="ci"><em>📞</em>${D.phone}</div>`}
        <div class="ci"><em>📍</em>${D.loc}</div>
        <div class="soc">
          ${D.social.map((s) => html`<a href=${s.u}>${s.n}</a>`)}
        </div>
      </div><//
    >
    <${Reveal} cls="glass" fx="r" d=${150}
      ><div>
        <input placeholder="Your name" value=${f.n} onInput=${set("n")} />
        <input placeholder="Your email" value=${f.e} onInput=${set("e")} />
        <textarea
          rows="4"
          placeholder="Your message"
          value=${f.m}
          onInput=${set("m")}
        ></textarea>
        <button class="btn" onClick=${() => f.n && f.e && f.m && setSent(true)}>
          Send message
        </button>
        ${sent &&
        html`<div class="ok">
          Thanks ${f.n}, your message is ready to send. Connect a form service
          to deliver it.
        </div>`}
      </div><//
    >
  </div>`;
}

function App() {
  const pos = [
    ["8%", "22%"],
    ["38%", "14%"],
    ["62%", "70%"],
    ["12%", "74%"],
    ["44%", "86%"],
  ];
  return html`<${React.Fragment}>
    <${Scene} /><${Cursor} /><${Progress} />
    <nav>
      <a class="logo" href="#top"
        ><span class="av"><img src=${D.photo || AV} alt=${D.name} /></span
        >${D.name.split(" ")[0].toLowerCase()}.dev</a
      >
      <div class="ls">
        ${["About", "Skills", "Projects", "Experience", "Contact"].map(
          (n) => html`<a href=${"#" + n.toLowerCase()}>${n}</a>`,
        )}
      </div>
    </nav>
    <main id="top">
      <section id="hero">
        ${D.chips.map(
          (c, i) =>
            html`<span
              class="chip"
              style=${{
                left: pos[i][0],
                top: pos[i][1],
                animationDelay: i * 0.8 + "s",
              }}
              >${c}</span
            >`,
        )}
        <${Reveal}
          ><div>
            <p class="tag" style=${{ margin: 0 }}>Hello, I’m</p>
            <h1><span>${D.name}</span></h1>
            <${Typing} words=${D.roles} />
            <p class="tag">${D.tagline}</p>
            <div class="info">
              <div class="glass ib" style=${{ "--i": 0 }}>
                <${Ic} k="pin" /><small>Location</small><b>${D.loc}</b>
              </div>
              <div class="glass ib" style=${{ "--i": 1 }}>
                <${Ic} k="bag" /><small>Expertise</small><b>${D.expertise}</b>
              </div>
            </div>
            <div class="conn">CONNECT</div>
            <div class="icons">
              ${D.social.map(
                (s, i) =>
                  html`<a
                    class="sic"
                    href=${s.u}
                    target=${s.u[0] == "#" ? "_self" : "_blank"}
                    rel="noopener"
                    aria-label=${s.n}
                    style=${{ "--i": i, "--ac": s.c }}
                    ><span class="bi"><${Ic} k=${s.k} /></span
                    ><em class="tip">${s.n}</em></a
                  >`,
              )}
            </div>
          </div><//
        >
        <${Reveal} fx="r"><${Person} /><//>
        <div class="scroll"><b></b>Scroll to explore</div>
      </section>
      <section id="about">
        <${Head} t="About me" s="A little about who I am and what I do." />
        <div class="about">
          <${Reveal} cls="glass" fx="l"
            ><div>${D.about.map((p) => html`<p>${p}</p>`)}</div><//
          >
          <div class="stats">
            ${D.stats.map(
              (s, i) =>
                html`<${Reveal} cls="glass stat" fx="r" d=${i * 100}
                  ><div><b>${s[0]}</b><span>${s[1]}</span></div><//
                >`,
            )}
          </div>
        </div>
      </section>
      <section id="skills">
        <${Head} t="Skills" s="Tools and technologies I use to build things." />
        <div class="skills">
          ${D.skills.map(
            (s, i) =>
              html`<${Reveal} cls="sk" fx=${i % 2 ? "r" : "l"} d=${i * 90}
                ><div>
                  <div class="row">
                    <span>${s[0]}</span><span>${s[1]}%</span>
                  </div>
                  <div class="tr">
                    <div class="fi" style=${{ "--w": s[1] + "%" }}></div>
                  </div></div
              ><//>`,
          )}
        </div>
      </section>
      <section id="projects">
        <${Head}
          t="Projects"
          s="Selected work. Hover a card to zoom in on the details."
        />
        <div class="grid">
          ${D.projects.map(
            (p, i) =>
              html`<${Tilt} d=${(i % 3) * 120}
                ><div class="pimg">
                  <img src=${p.img || ph(i, p)} alt=${p.t + " preview"} /><span
                    class="bd"
                    >${p.i}</span
                  >
                </div>
                <div class="cb">
                  <h3>${p.t}</h3>
                  <p>${p.d}</p>
                  <div class="tags">
                    ${p.g.map((t) => html`<span>${t}</span>`)}
                  </div>
                  <div class="links">
                    ${p.live && html`<a class="pbtn live" href=${U(p.live)} target="_blank" rel="noopener noreferrer" onClick=${(e) => go(e, p.live)}><${Ic} k="ext" />Live demo<b>→</b></a>`}
                    ${p.code && html`<a class="pbtn code" href=${U(p.code)} target="_blank" rel="noopener noreferrer" onClick=${(e) => go(e, p.code)}><${Ic} k="gh" />Source code<b>→</b></a>`}
                  </div>
                </div><//
              >`,
          )}
        </div>
      </section>
      <section id="experience">
        <${Head}
          t="Experience and education"
          s="Where I’ve worked and what I’ve studied."
        />
        <div class="tl">
          ${D.exp.map(
            (x, i) =>
              html`<${Reveal} cls="glass it" fx="l" d=${i * 100}
                ><div>
                  <h3>${x[0]}</h3>
                  <div class="when">${x[1]}</div>
                  <p>${x[2]}</p>
                </div><//
              >`,
          )}
        </div>
        <div class="tl" style=${{ marginTop: "40px" }}>
          ${D.edu.map(
            (x, i) =>
              html`<${Reveal} cls="glass it" fx="r" d=${i * 100}
                ><div>
                  <h3>${x[0]}</h3>
                  <div class="when">${x[1]}</div>
                  <p>${x[2]}</p>
                </div><//
              >`,
          )}
        </div>
      </section>
      <section id="contact">
        <${Head}
          t="Let’s work together"
          s="Have a project in mind or just want to say hi? Send me a message."
        /><${Contact} />
      </section>
    </main>
    <footer>© 2026 ${D.name}. Built with React and Three.js.</footer>
  <//>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
