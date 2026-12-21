// Vật lý đơn giản cho bản 3D: trọng lực, mặt đất y = 0, bệ hộp có thể đứng lên và chặn ngang khi thấp hơn mặt bệ.
import * as THREE from 'three';
import { WORLD, clamp } from './constants.js';

const STEP = 0.35;

export function createBody(x, y, z, { radius = 0.4, gravity = true } = {}) {
  return {
    pos: new THREE.Vector3(x, y, z),
    vel: new THREE.Vector3(),
    radius,
    gravity,
    onGround: false,
    wasOnGround: false,
    supportY: 0,
    landSpeed: 0,
    blockedX: false
  };
}

function inside(p, x, z, r) {
  return x > p.minX - r && x < p.maxX + r && z > p.minZ - r && z < p.maxZ + r;
}

export function supportAt(x, z, footY, platforms, r = 0.3) {
  let s = 0;
  const inset = r * 0.5;
  for (let i = 0; i < platforms.length; i++) {
    const p = platforms[i];
    if (footY >= p.top - STEP && x >= p.minX - inset && x <= p.maxX + inset && z >= p.minZ - inset && z <= p.maxZ + inset) {
      if (p.top > s) s = p.top;
    }
  }
  return s;
}

export function stepBody(b, dt, platforms, gravity = WORLD.gravity) {
  b.wasOnGround = b.onGround;
  b.landSpeed = 0;
  b.blockedX = false;
  if (b.gravity) b.vel.y -= gravity * dt;

  const footY = b.pos.y;
  let nx = b.pos.x + b.vel.x * dt;
  for (let i = 0; i < platforms.length; i++) {
    const p = platforms[i];
    if (footY >= p.top - STEP) continue;
    if (inside(p, nx, b.pos.z, b.radius) && !inside(p, b.pos.x, b.pos.z, b.radius)) {
      nx = b.vel.x > 0 ? p.minX - b.radius - 0.001 : p.maxX + b.radius + 0.001;
      b.vel.x = 0;
      b.blockedX = true;
    }
  }
  const minX = 0.6;
  const maxX = WORLD.width - 0.6;
  if (nx <= minX || nx >= maxX) b.blockedX = true;
  b.pos.x = clamp(nx, minX, maxX);

  let nz = b.pos.z + b.vel.z * dt;
  for (let i = 0; i < platforms.length; i++) {
    const p = platforms[i];
    if (footY >= p.top - STEP) continue;
    if (inside(p, b.pos.x, nz, b.radius) && !inside(p, b.pos.x, b.pos.z, b.radius)) {
      nz = b.vel.z > 0 ? p.minZ - b.radius - 0.001 : p.maxZ + b.radius + 0.001;
      b.vel.z = 0;
    }
  }
  b.pos.z = clamp(nz, WORLD.zMin, WORLD.zMax);

  const support = supportAt(b.pos.x, b.pos.z, b.pos.y, platforms, b.radius);
  b.supportY = support;
  let ny = b.pos.y + b.vel.y * dt;
  if (ny <= support && b.vel.y <= 0) {
    if (!b.wasOnGround) b.landSpeed = -b.vel.y;
    ny = support;
    b.vel.y = 0;
    b.onGround = true;
  } else {
    b.onGround = false;
  }
  b.pos.y = ny;
}
