// Chỉ số chiến đấu dùng chung cho bản 3D (giữ đúng công thức của SideScrollScene 2D).
import { computeRealmStats } from '../data/realms.js';
import { WEAPONS } from '../data/items.js';

export function computeEffectiveStats(s) {
  if (!s) return { maxHp: 120, atk: 20, def: 6, speed: 240, crit: 0.1, swordCount: 1, realmScale: 1 };
  const base = computeRealmStats(s.majorRealm, s.subRealm, s.boneRootIdx);
  const weapon = WEAPONS[s.equippedWeapon] || WEAPONS.pham_kiem;

  const tierLietDuong = s.skills.liet_duong_cong || 0;
  const tierNguThuy = s.skills.ngu_thuy_dan_cong || 0;
  const tierLongTuong = s.skills.long_tuong_doan_the || 0;
  const tierLuuVan = s.skills.luu_van || 0;
  const tierDoanThan = s.skills.doan_than_quyet || 0;

  const weaponScale = 1 + s.majorRealm * 0.45 + s.subRealm * 0.08;
  const scaledWeaponAtk = Math.round(weapon.atkBonus * weaponScale);

  const hpMult = 1 + tierLietDuong * 0.1 + tierLongTuong * 0.25;
  const atkMult = 1 + tierLietDuong * 0.12 + tierNguThuy * 0.28;
  const defMult = 1 + tierLongTuong * 0.3;
  const speedBonus = tierLuuVan * 18;
  const crit = Math.min(0.75, 0.08 + weapon.critBonus + tierDoanThan * 0.08);
  const swordCount = Math.min(9, base.swordCount + (tierNguThuy > 0 ? Math.min(4, tierNguThuy) : 0));

  return {
    maxHp: Math.round(base.maxHp * hpMult),
    atk: Math.round((base.atk + scaledWeaponAtk) * atkMult),
    def: Math.round(base.def * defMult),
    speed: Math.min(470, base.speed + 40 + speedBonus),
    crit,
    swordCount,
    realmScale: 1 + s.majorRealm * 0.075
  };
}

export function computeMaxMp(state) {
  return 100 + state.majorRealm * 85 + state.subRealm * 12 + (state.skills.doan_than_quyet || 0) * 35;
}
