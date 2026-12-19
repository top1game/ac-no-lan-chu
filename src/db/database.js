// Dexie.js IndexedDB Database Layer cho Game Ác Nô Lấn Chủ
import Dexie from 'dexie';

export const db = new Dexie('Top1Game_AcNoLanChu_DB');

db.version(1).stores({
  saves: 'id, updatedAt, majorRealm, subRealm',
  codex: 'id, unlockedAt',
  chronicles: '++id, timestamp, type',
  settings: 'key'
});

export function createInitialPlayerState() {
  return {
    id: 'autosave',
    slotName: 'Tự Động Lưu (Hiện Tại)',
    updatedAt: Date.now(),
    name: 'Thẩm Dục',
    age: 14,
    majorRealm: 0, // Đoán Thể Cảnh
    subRealm: 2,   // Tam Trọng (Chương 1 khởi đầu)
    boneRootIdx: 0, // Hạ Phẩm
    killingPoints: 0,
    totalKills: 0,
    totalKpEarned: 0,
    gold: 120,
    equippedWeapon: 'pham_kiem',
    unlockedWeapons: ['pham_kiem'],
    starterOpened: false,
    systemUpgraded: false,
    // Skill mastery tiers (0 = chưa học, 1 = Nhập Môn .. 5 = Viên Mãn)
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
    ...structuredClone(state),
    id: slotId,
    slotName: slotName || state.slotName || slotId,
    updatedAt: Date.now()
  };
  await db.saves.put(payload);
  return payload;
}

export async function loadGameState(slotId = 'autosave') {
  const record = await db.saves.get(slotId);
  if (!record) return null;
  // Merge with defaults to remain forward-compatible
  const defaults = createInitialPlayerState();
  return {
    ...defaults,
    ...record,
    skills: { ...defaults.skills, ...(record.skills || {}) },
    inventory: { ...defaults.inventory, ...(record.inventory || {}) }
  };
}

export async function listSaveSlots() {
  return db.saves.orderBy('updatedAt').reverse().toArray();
}

export async function deleteSaveSlot(slotId) {
  await db.saves.delete(slotId);
}

export async function unlockCodexEntry(profileId) {
  if (!profileId) return;
  const existing = await db.codex.get(profileId);
  if (!existing) {
    await db.codex.put({ id: profileId, unlockedAt: Date.now() });
  }
}

export async function getUnlockedCodexIds() {
  const rows = await db.codex.toArray();
  return rows.map((r) => r.id);
}

export async function addChronicle(message, type = 'system') {
  await db.chronicles.add({
    timestamp: Date.now(),
    type,
    message
  });
  // Keep latest 120 logs
  const count = await db.chronicles.count();
  if (count > 120) {
    const oldest = await db.chronicles.orderBy('id').limit(count - 120).toArray();
    await db.chronicles.bulkDelete(oldest.map((o) => o.id));
  }
}

export async function getRecentChronicles(limit = 50) {
  const rows = await db.chronicles.orderBy('id').reverse().limit(limit).toArray();
  return rows;
}

export async function getSetting(key, fallback = null) {
  const row = await db.settings.get(key);
  return row ? row.value : fallback;
}

export async function setSetting(key, value) {
  await db.settings.put({ key, value });
}
