// Dexie.js IndexedDB Database Layer (có fallback localStorage cho Safari chế độ riêng tư)
import Dexie from 'dexie';

export const db = new Dexie('Top1Game_AcNoLanChu_DB');

db.version(1).stores({
  saves: 'id, updatedAt, majorRealm, subRealm',
  codex: 'id, unlockedAt',
  chronicles: '++id, timestamp, type',
  settings: 'key'
});

const LS_PREFIX = 't1g_acnolanchu_';

function deepClone(obj) {
  if (typeof structuredClone === 'function') {
    try {
      return structuredClone(obj);
    } catch {
      // fallback
    }
  }
  return JSON.parse(JSON.stringify(obj));
}

function lsGet(key, fallback) {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function lsSet(key, val) {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(val));
  } catch {
    // ignore quota
  }
}

export function createInitialPlayerState() {
  return {
    id: 'autosave',
    slotName: 'Tự Động Lưu (Hiện Tại)',
    updatedAt: Date.now(),
    name: 'Thẩm Dục',
    age: 14,
    majorRealm: 0,
    subRealm: 2,
    boneRootIdx: 0,
    killingPoints: 0,
    totalKills: 0,
    totalKpEarned: 0,
    gold: 120,
    equippedWeapon: 'pham_kiem',
    unlockedWeapons: ['pham_kiem'],
    starterOpened: false,
    systemUpgraded: false,
    skills: {
      liet_duong_cong: 2,
      ngu_thuy_dan_cong: 0,
      long_tuong_doan_the: 0,
      luu_van: 0,
      than_mach_13_kiem: 0,
      huyet_thi_trao: 0,
      cuu_kiem_tram_thien: 0,
      doan_than_quyet: 0,
      an_khi_quyet: 0,
      nhin_ro_chi_nhan: 0,
      tam_bao_than_thong: 0
    },
    inventory: {
      tan_thu_goi_qua: 1,
      hoi_huyet_dan: 2
    },
    clearedActs: [],
    currentActId: 'act_1',
    endlessBestWave: 0,
    achievements: []
  };
}

export async function saveGameState(state, slotId = 'autosave', slotName = null) {
  const payload = {
    ...deepClone(state),
    id: slotId,
    slotName: slotName || state.slotName || slotId,
    updatedAt: Date.now()
  };
  try {
    await db.saves.put(payload);
  } catch {
    const all = lsGet('saves', {});
    all[slotId] = payload;
    lsSet('saves', all);
  }
  return payload;
}

export async function loadGameState(slotId = 'autosave') {
  let record = null;
  try {
    record = await db.saves.get(slotId);
  } catch {
    const all = lsGet('saves', {});
    record = all[slotId] || null;
  }
  if (!record) return null;
  const defaults = createInitialPlayerState();
  const mergedInventory = record.inventory ? { ...record.inventory } : { ...defaults.inventory };
  const alreadyProgressed = Boolean(
    record.starterOpened ||
    (record.majorRealm || 0) > 0 ||
    (record.subRealm || 2) > 2 ||
    (record.clearedActs && record.clearedActs.length > 0)
  );
  if (alreadyProgressed) {
    delete mergedInventory.tan_thu_goi_qua;
  }
  return {
    ...defaults,
    ...record,
    starterOpened: alreadyProgressed ? true : Boolean(record.starterOpened),
    skills: { ...defaults.skills, ...(record.skills || {}) },
    inventory: mergedInventory
  };
}

export async function listSaveSlots() {
  try {
    return await db.saves.orderBy('updatedAt').reverse().toArray();
  } catch {
    const all = lsGet('saves', {});
    return Object.values(all).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
}

export async function deleteSaveSlot(slotId) {
  try {
    await db.saves.delete(slotId);
  } catch {
    const all = lsGet('saves', {});
    delete all[slotId];
    lsSet('saves', all);
  }
}

export async function unlockCodexEntry(profileId) {
  if (!profileId) return;
  try {
    const existing = await db.codex.get(profileId);
    if (!existing) {
      await db.codex.put({ id: profileId, unlockedAt: Date.now() });
    }
  } catch {
    const list = lsGet('codex', []);
    if (!list.includes(profileId)) {
      list.push(profileId);
      lsSet('codex', list);
    }
  }
}

export async function getUnlockedCodexIds() {
  try {
    const rows = await db.codex.toArray();
    return rows.map((r) => r.id);
  } catch {
    return lsGet('codex', []);
  }
}

export async function addChronicle(message, type = 'system') {
  try {
    await db.chronicles.add({ timestamp: Date.now(), type, message });
    const count = await db.chronicles.count();
    if (count > 120) {
      const oldest = await db.chronicles.orderBy('id').limit(count - 120).toArray();
      await db.chronicles.bulkDelete(oldest.map((o) => o.id));
    }
  } catch {
    const logs = lsGet('chronicles', []);
    logs.unshift({ id: Date.now(), timestamp: Date.now(), type, message });
    lsSet('chronicles', logs.slice(0, 60));
  }
}

export async function getRecentChronicles(limit = 50) {
  try {
    return await db.chronicles.orderBy('id').reverse().limit(limit).toArray();
  } catch {
    return lsGet('chronicles', []).slice(0, limit);
  }
}

export async function getSetting(key, fallback = null) {
  try {
    const row = await db.settings.get(key);
    return row ? row.value : fallback;
  } catch {
    return lsGet(`set_${key}`, fallback);
  }
}

export async function setSetting(key, value) {
  try {
    await db.settings.put({ key, value });
  } catch {
    lsSet(`set_${key}`, value);
  }
}
