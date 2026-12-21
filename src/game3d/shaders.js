// Shader material cho nhân vật billboard và hiệu ứng (slash, lửa hào quang, sóng xung kích, cột sáng, cổng xoáy, sương mù, bầu trời).
import * as THREE from 'three';
import { noiseTexture } from './textures.js';

const OUTPUT_CHUNKS = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

const BASIC_VERT = `
  #include <common>
  #include <fog_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const VFX_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Chèn tone mapping + chuyển không gian màu trước dấu } cuối của main().
function withOutput(src) {
  const idx = src.lastIndexOf('}');
  return `${src.slice(0, idx)}${OUTPUT_CHUNKS}\n}${src.slice(idx + 1)}`;
}

// Additive blending của three là (SRC_ALPHA, ONE): shader trả màu chưa nhân alpha.
function vfxMaterial(uniforms, fragmentShader, { blending = THREE.AdditiveBlending, side = THREE.DoubleSide, depthTest = true } = {}) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VFX_VERT,
    fragmentShader: withOutput(fragmentShader),
    transparent: true,
    depthWrite: false,
    depthTest,
    blending,
    side
  });
}

// ===== Nhân vật sprite sheet trên plane dựng đứng =====
export function createCharacterMaterial({ additive = false } = {}) {
  const uniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      map: { value: null },
      noiseMap: { value: null },
      uvRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      flip: { value: 0 },
      flashColor: { value: new THREE.Color(1, 1, 1) },
      flashAmount: { value: 0 },
      tint: { value: new THREE.Color(1, 1, 1) },
      opacity: { value: 1 },
      emissive: { value: 0 },
      dissolve: { value: 0 },
      dissolveColor: { value: new THREE.Color(1.0, 0.35, 0.55) }
    }
  ]);
  uniforms.noiseMap.value = noiseTexture();
  const fragmentShader = `
    #include <common>
    #include <fog_pars_fragment>
    uniform sampler2D map;
    uniform sampler2D noiseMap;
    uniform vec4 uvRect;
    uniform float flip;
    uniform vec3 flashColor;
    uniform float flashAmount;
    uniform vec3 tint;
    uniform float opacity;
    uniform float emissive;
    uniform float dissolve;
    uniform vec3 dissolveColor;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      if (flip > 0.5) uv.x = 1.0 - uv.x;
      vec4 c = texture2D(map, uvRect.xy + uv * uvRect.zw);
      vec3 col = c.rgb * tint * (1.0 + emissive);
      float a = c.a;
      if (dissolve > 0.0) {
        float n = texture2D(noiseMap, vUv * 1.6).r;
        float edge = n - dissolve;
        if (edge < 0.0) discard;
        col = mix(col, dissolveColor * 4.0, smoothstep(0.09, 0.0, edge));
      }
      ${additive ? `
        gl_FragColor = vec4(col, a * opacity);
      ` : `
        if (a < 0.45) discard;
        col = mix(col, flashColor, flashAmount);
        gl_FragColor = vec4(col, opacity);
      `}
      ${OUTPUT_CHUNKS}
      #include <fog_fragment>
    }
  `;
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: BASIC_VERT,
    fragmentShader,
    fog: true,
    transparent: additive,
    depthWrite: !additive,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    side: THREE.DoubleSide
  });
}

// ===== Vệt chém dạng cung (uv.x chạy dọc cung, uv.y từ mép trong ra mép ngoài) =====
export function createArcMaterial() {
  return vfxMaterial({
    progress: { value: 0 },
    tail: { value: 0.55 },
    symmetric: { value: 0 },
    color: { value: new THREE.Color(0.2, 0.75, 1) },
    core: { value: new THREE.Color(1, 1, 1) },
    opacity: { value: 1 },
    intensity: { value: 2.2 }
  }, `
    uniform float progress;
    uniform float tail;
    uniform float symmetric;
    uniform vec3 color;
    uniform vec3 core;
    uniform float opacity;
    uniform float intensity;
    varying vec2 vUv;
    void main() {
      float d = progress - vUv.x;
      float trail;
      if (symmetric > 0.5) {
        trail = pow(sin(vUv.x * 3.14159265), 0.7);
      } else {
        if (d < 0.0) discard;
        trail = 1.0 - smoothstep(0.0, tail, d);
      }
      float across = smoothstep(0.0, 0.45, vUv.y) * (1.0 - smoothstep(0.8, 1.0, vUv.y));
      float edge = smoothstep(0.35, 0.92, vUv.y);
      vec3 col = mix(color, core, edge * trail);
      float a = trail * across * opacity;
      gl_FragColor = vec4(col * intensity * (0.6 + trail), a);
    }
  `);
}

// ===== Lửa hào quang / ngọn đèn (billboard) =====
export function createFlameMaterial() {
  return vfxMaterial({
    time: { value: 0 },
    speed: { value: 0.9 },
    color: { value: new THREE.Color(0.2, 0.7, 1) },
    core: { value: new THREE.Color(1, 1, 1) },
    intensity: { value: 1 },
    noiseMap: { value: noiseTexture() }
  }, `
    uniform float time;
    uniform float speed;
    uniform vec3 color;
    uniform vec3 core;
    uniform float intensity;
    uniform sampler2D noiseMap;
    varying vec2 vUv;
    void main() {
      float n1 = texture2D(noiseMap, vec2(vUv.x * 1.2, vUv.y * 0.8 - time * speed)).r;
      float n2 = texture2D(noiseMap, vec2(vUv.x * 2.4 + 0.37, vUv.y * 1.6 - time * speed * 1.7)).g;
      float n = n1 * 0.62 + n2 * 0.38;
      float x = abs(vUv.x - 0.5) * 2.0;
      float h = vUv.y;
      float width = mix(0.92, 0.08, pow(h, 0.85));
      float shape = 1.0 - smoothstep(width * 0.45, width, x + (n - 0.5) * 0.42);
      float vertical = smoothstep(0.0, 0.16, h) * (1.0 - smoothstep(0.45 + n * 0.4, 1.0, h));
      float f = shape * vertical;
      float flame = smoothstep(0.12, 0.7, f * (0.55 + n * 0.95));
      float coreMask = smoothstep(0.5, 1.0, f * (0.45 + n * 1.05));
      vec3 col = mix(color, core, coreMask);
      float a = flame * intensity;
      gl_FragColor = vec4(col * (1.0 + coreMask * 0.7), a);
    }
  `);
}

// ===== Sóng xung kích / vòng cảnh báo trên mặt đất =====
export function createRingMaterial() {
  return vfxMaterial({
    radius: { value: 0.1 },
    width: { value: 0.08 },
    fill: { value: 0.12 },
    color: { value: new THREE.Color(0.3, 0.8, 1) },
    opacity: { value: 1 },
    intensity: { value: 2.0 }
  }, `
    uniform float radius;
    uniform float width;
    uniform float fill;
    uniform vec3 color;
    uniform float opacity;
    uniform float intensity;
    varying vec2 vUv;
    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      if (r > 1.0) discard;
      float ring = 1.0 - smoothstep(0.0, width, abs(r - radius));
      float inner = (1.0 - smoothstep(0.0, radius + 0.001, r)) * fill;
      float a = clamp(ring + inner, 0.0, 1.0) * opacity;
      gl_FragColor = vec4(color * intensity, a);
    }
  `);
}

// ===== Cột sáng (đột phá, kiếm trời giáng xuống, rương báu) =====
export function createPillarMaterial() {
  return vfxMaterial({
    time: { value: 0 },
    color: { value: new THREE.Color(0.3, 0.85, 1) },
    opacity: { value: 1 },
    intensity: { value: 2.4 },
    noiseMap: { value: noiseTexture() }
  }, `
    uniform float time;
    uniform vec3 color;
    uniform float opacity;
    uniform float intensity;
    uniform sampler2D noiseMap;
    varying vec2 vUv;
    void main() {
      float n = texture2D(noiseMap, vec2(vUv.x * 3.0, vUv.y * 0.7 - time * 1.4)).r;
      float top = 1.0 - smoothstep(0.45, 1.0, vUv.y);
      float bottom = smoothstep(0.0, 0.04, vUv.y);
      float a = opacity * top * bottom * (0.3 + 0.7 * n);
      vec3 col = mix(color, vec3(1.0), 0.15 * n + 0.08 * (1.0 - vUv.y));
      gl_FragColor = vec4(col * intensity, a);
    }
  `);
}

// ===== Cổng dịch chuyển xoáy =====
export function createPortalMaterial() {
  return vfxMaterial({
    time: { value: 0 },
    color: { value: new THREE.Color(0.2, 0.9, 0.6) },
    color2: { value: new THREE.Color(0.6, 1, 1) },
    opacity: { value: 1 },
    swirl: { value: 1.6 },
    spin: { value: 0.25 },
    noiseMap: { value: noiseTexture() }
  }, `
    uniform float time;
    uniform vec3 color;
    uniform vec3 color2;
    uniform float opacity;
    uniform float swirl;
    uniform float spin;
    uniform sampler2D noiseMap;
    varying vec2 vUv;
    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      if (r > 1.0) discard;
      float ang = atan(p.y, p.x) / 6.2831853;
      float n = texture2D(noiseMap, vec2(ang + r * swirl - time * spin, r * 0.7 - time * 0.12)).r;
      float n2 = texture2D(noiseMap, vec2(ang * 2.0 - r * swirl * 0.6 + time * spin * 0.7, r)).g;
      float rim = smoothstep(1.0, 0.84, r) * smoothstep(0.55, 0.92, r);
      float body = smoothstep(1.0, 0.2, r);
      float core = smoothstep(0.42, 0.0, r);
      vec3 col = mix(color, color2, n) * (1.0 + core * 0.5);
      float a = clamp(rim * 0.9 + body * (0.2 + n * 0.45) * (0.6 + n2 * 0.6) + core * 0.3, 0.0, 1.0) * opacity;
      gl_FragColor = vec4(col * 0.95, a);
    }
  `);
}

// ===== Sương mù trôi =====
export function createMistMaterial() {
  const uniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      time: { value: 0 },
      color: { value: new THREE.Color(0.6, 0.7, 0.9) },
      opacity: { value: 0.3 },
      scale: { value: new THREE.Vector2(2, 1) },
      speed: { value: 0.01 },
      noiseMap: { value: null }
    }
  ]);
  uniforms.noiseMap.value = noiseTexture();
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: BASIC_VERT,
    fragmentShader: `
      #include <common>
      #include <fog_pars_fragment>
      uniform float time;
      uniform vec3 color;
      uniform float opacity;
      uniform vec2 scale;
      uniform float speed;
      uniform sampler2D noiseMap;
      varying vec2 vUv;
      void main() {
        float n = texture2D(noiseMap, vUv * scale + vec2(time * speed, 0.0)).r;
        float n2 = texture2D(noiseMap, vUv * scale * 1.9 - vec2(time * speed * 0.6, time * 0.004)).g;
        float m = smoothstep(0.38, 0.9, n * 0.7 + n2 * 0.5);
        float edge = smoothstep(0.0, 0.3, vUv.y) * (1.0 - smoothstep(0.5, 1.0, vUv.y))
          * smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(color, m * edge * opacity);
        ${OUTPUT_CHUNKS}
        #include <fog_fragment>
      }
    `,
    fog: true,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// ===== Cờ chiến bay phấp phới =====
export function createBannerMaterial(colorHex) {
  const uniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      time: { value: 0 },
      color: { value: new THREE.Color(colorHex) },
      trim: { value: new THREE.Color('#fde68a') }
    }
  ]);
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      #include <common>
      #include <fog_pars_vertex>
      uniform float time;
      varying vec2 vUv;
      varying float vShade;
      void main() {
        vUv = uv;
        vec3 p = position;
        float w = sin(p.y * 2.2 + time * 3.0 + p.x * 0.8) * 0.12 * (1.0 - uv.y * 0.2) * uv.x;
        p.z += w;
        vShade = 0.75 + w * 2.0;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 color;
      uniform vec3 trim;
      varying vec2 vUv;
      varying float vShade;
      void main() {
        float border = step(vUv.x, 0.08) + step(0.92, vUv.x) + step(vUv.y, 0.06) + step(0.94, vUv.y);
        vec3 col = mix(color, trim, clamp(border, 0.0, 1.0)) * vShade;
        gl_FragColor = vec4(col, 1.0);
        ${OUTPUT_CHUNKS}
        #include <fog_fragment>
      }
    `,
    fog: true,
    side: THREE.DoubleSide
  });
}

// ===== Bầu trời gradient + sao + trăng =====
export function createSkyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      top: { value: new THREE.Color('#040816') },
      mid: { value: new THREE.Color('#14224a') },
      bottom: { value: new THREE.Color('#0b1226') },
      moonDir: { value: new THREE.Vector3(0.3, 0.35, -1).normalize() },
      moonColor: { value: new THREE.Color('#fff1c1') },
      moonSize: { value: 0.045 },
      starAmount: { value: 1 },
      time: { value: 0 }
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }
    `,
    fragmentShader: `
      uniform vec3 top;
      uniform vec3 mid;
      uniform vec3 bottom;
      uniform vec3 moonDir;
      uniform vec3 moonColor;
      uniform float moonSize;
      uniform float starAmount;
      uniform float time;
      varying vec3 vDir;
      float hash13(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = h > 0.0 ? mix(mid, top, smoothstep(0.0, 0.65, h)) : mix(mid, bottom, smoothstep(0.0, -0.25, h));
        col += mid * 0.35 * (1.0 - smoothstep(0.0, 0.22, abs(h)));
        vec3 sp = d * 320.0;
        vec3 cell = floor(sp);
        float rnd = hash13(cell);
        float dist = length(fract(sp) - 0.5);
        float tw = 0.6 + 0.4 * sin(time * (1.5 + rnd * 3.0) + rnd * 40.0);
        float star = step(0.9965, rnd) * (1.0 - smoothstep(0.08, 0.32, dist)) * tw * smoothstep(0.02, 0.3, h) * starAmount;
        col += vec3(0.85, 0.92, 1.0) * star * 1.6;
        float md = dot(d, normalize(moonDir));
        float disc = smoothstep(cos(moonSize), cos(moonSize * 0.86), md);
        float halo = pow(max(md, 0.0), 90.0) * 0.6 + pow(max(md, 0.0), 10.0) * 0.12;
        col += moonColor * (disc * 2.2 + halo);
        gl_FragColor = vec4(col, 1.0);
        ${OUTPUT_CHUNKS}
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: true
  });
}

// ===== Hạt (particles) dùng Points với màu/alpha/size riêng từng hạt =====
export function createParticleMaterial(texture, { additive = true } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: texture },
      scale: { value: 600 },
      boost: { value: additive ? 1.3 : 1.0 }
    },
    vertexShader: `
      attribute float size;
      attribute vec4 pcolor;
      uniform float scale;
      varying vec4 vColor;
      void main() {
        vColor = pcolor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * scale / max(0.1, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: withOutput(`
      uniform sampler2D map;
      uniform float boost;
      varying vec4 vColor;
      void main() {
        vec4 t = texture2D(map, gl_PointCoord);
        float a = t.a * vColor.a;
        if (a < 0.003) discard;
        gl_FragColor = vec4(vColor.rgb * t.rgb * boost, a);
      }
    `),
    transparent: true,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
  });
}
