// Quản lý Giao Diện "Giết Chóc Hệ Thống", Cốt Truyện, Rút Thưởng & IndexedDB
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import {
  MAJOR_REALMS,
  BONE_ROOT_TIERS,
  getRealmInfo,
  getNextRealmCost,
  computeRealmStats,
  computeCombatPower
} from '../data/realms.js';
import { SKILLS_CATALOG, MASTERY_TIERS, getSkillUpgradeCost } from '../data/skills.js';
import {
  WEAPONS,
  ITEMS_CATALOG,
  GACHA_POOL_STANDARD,
  GACHA_POOL_ELITE
} from '../data/items.js';
import { STORY_ACTS, CHARACTER_PROFILES } from '../data/story.js';
import {
  createInitialPlayerState,
  saveGameState,
  loadGameState,
  listSaveSlots,
  deleteSaveSlot,
  unlockCodexEntry,
  getUnlockedCodexIds,
  addChronicle,
  getRecentChronicles
} from '../db/database.js';
import { soundEngine } from '../audio/soundEngine.js';
import { renderPortraitSvg } from './portraits.js';
import { getHeroRealmStyle } from '../game/SpriteFactory.js';

export class SystemUI {
  constructor(initialState) {
    this.state = initialState;
    this.scene = null;
    this.activeTab = 'status';
    this.dialogueQueue = [];
    this.dialogueOnDone = null;
    this.unlockedCodex = new Set();
    this.chronicles = [];
    this.gachaSpinning = false;
    this.pendingSkillSelect = null; // for Viên Mãn Võ Kỹ Thẻ
    this.lastHud = { hp: 120, maxHp: 120, mp: 100, maxMp: 100, cooldowns: {} };
  }

  async init(scene) {
    this.scene = scene;
    const codexIds = await getUnlockedCodexIds();
    codexIds.forEach((id) => this.unlockedCodex.add(id));
    await unlockCodexEntry('tham_duc');
    this.unlockedCodex.add('tham_duc');
    this.chronicles = await getRecentChronicles(40);

    this.bindGlobalEvents();
    this.renderAll();

    // Auto-save every 10s + immediately on iOS Safari pagehide / tab switch
    setInterval(() => {
      saveGameState(this.state, 'autosave', 'Tự Động Lưu (Hiện Tại)').catch(() => {});
    }, 10000);
    window.addEventListener('pagehide', () => {
      saveGameState(this.state, 'autosave', 'Tự Động Lưu (Hiện Tại)').catch(() => {});
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        saveGameState(this.state, 'autosave', 'Tự Động Lưu (Hiện Tại)').catch(() => {});
      }
    });

    // If all story acts cleared and left on act_7, wake up safely in Thẩm Phủ Sanctuary
    if (this.state.clearedActs.includes('act_7') && this.state.currentActId === 'act_7') {
      this.state.currentActId = 'act_1';
    }
    const act = STORY_ACTS.find((a) => a.id === this.state.currentActId) || STORY_ACTS[0];
    const showIntro = !this.state.starterOpened && (this.state.totalKills || 0) === 0;
    this.launchAct(act, showIntro);
  }

  bindGlobalEvents() {
    document.querySelectorAll('.sys-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab;
        document.querySelectorAll('.sys-tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        this.renderTabContent();
      });
    });

    document.getElementById('btn-toggle-pause')?.addEventListener('click', () => {
      if (!this.scene) return;
      const next = !this.scene.isPaused;
      this.scene.setPaused(next);
      this.updatePauseBtn();
    });

    document.getElementById('btn-toggle-sound')?.addEventListener('click', (e) => {
      const nextMuted = !soundEngine.muted;
      soundEngine.setMuted(nextMuted);
      e.currentTarget.textContent = nextMuted ? '🔇' : '🔊';
    });

    document.getElementById('btn-toggle-bgm')?.addEventListener('click', (e) => {
      const on = soundEngine.toggleAmbience();
      e.currentTarget.textContent = on ? '🎵 Nhạc Cổ Phong: BẬT' : '🎵 Nhạc Cổ Phong: TẮT';
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      document.getElementById('help-modal').classList.remove('hidden');
      this.scene?.setPaused(true);
    });

    document.getElementById('btn-close-help')?.addEventListener('click', () => {
      document.getElementById('help-modal').classList.add('hidden');
      if (document.getElementById('dialogue-overlay').classList.contains('hidden')) {
        this.scene?.setPaused(false);
      }
    });

    document.getElementById('btn-dialogue-next')?.addEventListener('click', () => this.advanceDialogue());
    document.getElementById('btn-dialogue-skip')?.addEventListener('click', () => {
      this.dialogueQueue = [];
      this.advanceDialogue();
    });

    // Mobile System Drawer Toggle & Backdrop
    const sysPanel = document.getElementById('system-panel');
    const toggleDrawer = (open) => {
      if (!sysPanel) return;
      const shouldOpen = open !== undefined ? open : !sysPanel.classList.contains('drawer-open');
      sysPanel.classList.toggle('drawer-open', shouldOpen);
      document.getElementById('drawer-backdrop')?.classList.toggle('hidden', !shouldOpen);
    };
    document.getElementById('btn-toggle-sys-drawer')?.addEventListener('click', () => toggleDrawer());
    document.getElementById('btn-close-sys-drawer')?.addEventListener('click', () => toggleDrawer(false));
    document.getElementById('drawer-backdrop')?.addEventListener('click', () => toggleDrawer(false));

    // Toggle Touch Controls manually if needed
    document.getElementById('btn-toggle-touch')?.addEventListener('click', () => {
      document.getElementById('touch-controls')?.classList.toggle('force-show');
    });

    // Bind Multi-Touch Dragon-Boy Controls via unified Pointer Events (no double-fire, zero stuck keys!)
    const bindHoldBtn = (id, keyName, tapHandler = null) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      const start = (e) => {
        e.preventDefault();
        e.stopPropagation();
        soundEngine.ensureCtx();
        btn.classList.add('pressed');
        try { btn.setPointerCapture(e.pointerId); } catch {}
        this.scene?.setTouchInput(keyName, true);
        if (tapHandler) tapHandler();
      };
      const end = (e) => {
        e.preventDefault();
        btn.classList.remove('pressed');
        try { if (btn.hasPointerCapture(e.pointerId)) btn.releasePointerCapture(e.pointerId); } catch {}
        this.scene?.setTouchInput(keyName, false);
      };
      btn.addEventListener('pointerdown', start, { passive: false });
      btn.addEventListener('pointerup', end, { passive: false });
      btn.addEventListener('pointercancel', end, { passive: false });
      btn.addEventListener('lostpointercapture', end);
    };

    bindHoldBtn('tc-left', 'left');
    bindHoldBtn('tc-right', 'right');
    bindHoldBtn('tc-charge', 'charge');
    bindHoldBtn('tc-melee', 'meleeHold', () => this.scene?.tryMeleeAttack());
    bindHoldBtn('tc-ki', 'kiHold', () => this.scene?.tryKiBlast());

    const bindTapBtn = (id, handler) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        soundEngine.ensureCtx();
        btn.classList.add('pressed');
        setTimeout(() => btn.classList.remove('pressed'), 120);
        handler();
      }, { passive: false });
    };

    bindTapBtn('tc-jump', () => this.scene?.tryJump());
    bindTapBtn('tc-dash', () => this.scene?.tryDash());
    bindTapBtn('tc-talk', () => this.scene?.tryTalkNpc());
    bindTapBtn('tc-portal', () => this.scene?.tryUsePortal());

    const clearAllTouch = () => {
      document.querySelectorAll('.tc-btn.pressed').forEach((b) => b.classList.remove('pressed'));
      this.scene?.resetTouchInputs();
    };
    window.addEventListener('blur', clearAllTouch);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearAllTouch();
    });

    // Hotkey H for Hồi Huyết Đan & Tab to pulse System
    window.addEventListener('keydown', (e) => {
      if (e.key === 'h' || e.key === 'H') {
        if ((this.state.inventory.hoi_huyet_dan || 0) > 0) {
          this.useItem('hoi_huyet_dan');
        }
      } else if (e.key === 'Enter' && !document.getElementById('dialogue-overlay').classList.contains('hidden')) {
        this.advanceDialogue();
      }
    });

    // Instant PointerDown response on skill hotbar buttons (no 300ms click delay on iOS!)
    document.querySelectorAll('.hotbar-slot[data-action]').forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        soundEngine.ensureCtx();
        const act = el.dataset.action;
        if (!this.scene) return;
        if (act === 'melee') this.scene.tryMeleeAttack();
        else if (act === 'kiBlast') this.scene.tryKiBlast();
        else if (act === 'dash') this.scene.tryDash();
        else if (act === 'skill1') this.scene.trySkill1();
        else if (act === 'skill2') this.scene.trySkill2();
        else if (act === 'skill3') this.scene.trySkill3();
        else if (act === 'eye') this.scene.tryEyeOfInsight();
        else if (act === 'treasure') this.scene.tryTreasureSeek();
        else if (act === 'stealth') this.scene.tryStealth();
        else if (act === 'heal') this.useItem('hoi_huyet_dan');
      }, { passive: false });
    });
  }

  updatePauseBtn() {
    const btn = document.getElementById('btn-toggle-pause');
    if (btn && this.scene) {
      btn.textContent = this.scene.isPaused ? '▶' : '⏸';
    }
  }

  async logChronicle(msg, type = 'system') {
    await addChronicle(msg, type);
    this.chronicles = await getRecentChronicles(40);
    if (this.activeTab === 'codex') {
      this.renderTabContent();
    }
  }

  showSystemToast(msg, variant = 'cyan') {
    const host = document.getElementById('toast-container');
    if (!host) return;
    const el = document.createElement('div');
    el.className = `sys-toast sys-toast-${variant}`;
    el.innerHTML = `<span class="toast-dot">◈</span><span>${msg}</span>`;
    host.appendChild(el);
    gsap.fromTo(el, { y: -16, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.25 });
    setTimeout(() => {
      gsap.to(el, {
        y: -12,
        opacity: 0,
        duration: 0.25,
        onComplete: () => el.remove()
      });
    }, 3200);
  }

  // ===== STORY & CUTSCENES =====
  launchAct(act, showIntro = true, opts = {}) {
    this.state.currentActId = act.id;
    document.getElementById('hud-act-title').textContent = `${act.title} (${act.chapterRange})`;
    document.getElementById('hud-location').textContent = act.location;

    if (this.scene) {
      this.scene.syncPlayerState(this.state, true);
      this.scene.startAct(act, opts);
    }

    if (showIntro && act.introDialogue && act.introDialogue.length > 0) {
      this.playDialogue(act.introDialogue, () => {
        if (act.id === 'act_1' && !this.state.starterOpened) {
          this.showSystemToast('Nhấn vào "Mở Tân Thủ Gói Quà" trong Nhẫn Trữ Vật hoặc tab Thuộc Tính!', 'gold');
        }
      });
    }
    this.renderAll();
  }

  enterActById(actId) {
    const act = STORY_ACTS.find((a) => a.id === actId);
    if (!act) return;
    const isCleared = this.state.clearedActs.includes(act.id);
    const shouldIntro = !isCleared && !act.isEndless;
    this.launchAct(act, shouldIntro, { forceCombat: false });
  }

  playDialogue(lines, onDone = null) {
    if (!lines || lines.length === 0) {
      if (onDone) onDone();
      return;
    }
    this.dialogueQueue = [...lines];
    this.dialogueOnDone = onDone;
    this.scene?.setPaused(true);
    this.updatePauseBtn();
    document.getElementById('dialogue-overlay').classList.remove('hidden');
    this.advanceDialogue();
  }

  advanceDialogue() {
    if (this.dialogueQueue.length === 0) {
      document.getElementById('dialogue-overlay').classList.add('hidden');
      this.scene?.setPaused(false);
      this.updatePauseBtn();
      const cb = this.dialogueOnDone;
      this.dialogueOnDone = null;
      if (cb) cb();
      return;
    }

    const line = this.dialogueQueue.shift();
    const profile = CHARACTER_PROFILES[line.speaker];
    const name = line.speaker === 'system' ? 'GIẾT CHÓC HỆ THỐNG' : (profile?.name || 'Nhân Vật');
    const role = line.speaker === 'system' ? 'Bàn Tay Vàng Kí Chủ' : (profile?.role || '');

    document.getElementById('dialogue-portrait').innerHTML = renderPortraitSvg(line.speaker);
    document.getElementById('dialogue-speaker').textContent = name;
    document.getElementById('dialogue-role').textContent = role;
    document.getElementById('dialogue-text').textContent = line.text;

    if (profile && !this.unlockedCodex.has(line.speaker)) {
      this.unlockedCodex.add(line.speaker);
      unlockCodexEntry(line.speaker);
    }

    gsap.fromTo('#dialogue-box', { y: 12, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.2 });
  }

  showChoiceModal(choiceEvent) {
    this.scene?.setPaused(true);
    const modal = document.getElementById('choice-modal');
    document.getElementById('choice-title').textContent = choiceEvent.title;
    document.getElementById('choice-desc').textContent = choiceEvent.desc;
    const list = document.getElementById('choice-buttons');
    list.innerHTML = '';

    choiceEvent.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.className = 'btn-gold choice-btn';
      btn.textContent = ch.label;
      btn.addEventListener('click', async () => {
        modal.classList.add('hidden');
        this.addKillingPoints(ch.kp || 0);
        if (ch.item) this.addItem(ch.item, 1);
        soundEngine.playSystemPing();
        this.showSystemToast(ch.log, 'gold');
        await this.logChronicle(ch.log, 'story');
        this.scene?.setPaused(false);
        this.updatePauseBtn();
        this.showSystemToast('Cửa Chuyển Cảnh phía phải đã mở! Chạy qua cửa [F] hoặc vào tab Cốt Truyện để đi tiếp.', 'cyan');
      });
      list.appendChild(btn);
    });

    modal.classList.remove('hidden');
  }

  async handleActCleared(act) {
    if (!this.state.clearedActs.includes(act.id)) {
      this.state.clearedActs.push(act.id);
    }

    // Rewards
    if (act.rewards?.kp) this.addKillingPoints(act.rewards.kp);
    if (act.rewards?.items) {
      act.rewards.items.forEach((it) => this.addItem(it.id, it.qty));
    }
    if (act.rewards?.weaponUnlock && !this.state.unlockedWeapons.includes(act.rewards.weaponUnlock)) {
      this.state.unlockedWeapons.push(act.rewards.weaponUnlock);
      this.state.equippedWeapon = act.rewards.weaponUnlock;
    }
    if (act.rewards?.systemUpgrade && !this.state.systemUpgraded) {
      this.state.systemUpgraded = true;
      soundEngine.playBreakthrough();
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
    if (act.rewards?.unlockCodex) {
      act.rewards.unlockCodex.forEach((cid) => {
        this.unlockedCodex.add(cid);
        unlockCodexEntry(cid);
      });
    }

    await this.logChronicle(`Hoàn thành [${act.title}]! Nhận +${act.rewards?.kp || 0} Điểm Giết Chóc.`, 'story');
    await saveGameState(this.state, 'autosave');
    this.renderAll();

    this.playDialogue(act.outroDialogue, () => {
      if (act.choiceEvent) {
        this.showChoiceModal(act.choiceEvent);
      } else {
        this.showSystemToast('✓ Đã thông quan! Hãy đi vào Cửa Phải [F] để sang hồi tiếp theo hoặc Cửa Trái về Thẩm Phủ!', 'gold');
      }
    });
  }

  advanceToNextAct(currentId) {
    const idx = STORY_ACTS.findIndex((a) => a.id === currentId);
    const next = STORY_ACTS[idx + 1];
    if (next) {
      this.launchAct(next, true);
    }
  }

  handlePlayerDefeated() {
    const modal = document.getElementById('defeat-modal');
    modal.classList.remove('hidden');
    document.getElementById('btn-revive').onclick = () => {
      modal.classList.add('hidden');
      const act = STORY_ACTS.find((a) => a.id === this.state.currentActId) || STORY_ACTS[0];
      this.launchAct(act, false);
    };
  }

  // ===== SYSTEM MECHANICS: KP, REALM [+], SKILLS [+], ITEMS, GACHA =====
  addKillingPoints(amount) {
    const rounded = Math.round(amount * 10) / 10;
    this.state.killingPoints = Math.round((this.state.killingPoints + rounded) * 10) / 10;
    this.state.totalKpEarned = Math.round((this.state.totalKpEarned + rounded) * 10) / 10;
    this.renderTopBar();
    if (this.activeTab === 'status' || this.activeTab === 'gacha') {
      this.renderTabContent();
    }
  }

  addItem(itemId, qty = 1) {
    const item = ITEMS_CATALOG[itemId];
    if (!item) return;

    // Auto-handle skill books if already learned
    if (item.type === 'book' && item.skillId) {
      const cur = this.state.skills[item.skillId] || 0;
      if (cur === 0) {
        this.state.skills[item.skillId] = 1;
        this.showSystemToast(`Lĩnh ngộ thành công ${item.name} (Nhập Môn)!`, 'cyan');
        this.scene?.syncPlayerState(this.state, false);
        return;
      }
    }

    this.state.inventory[itemId] = (this.state.inventory[itemId] || 0) + qty;
  }

  upgradeRealm() {
    const cost = getNextRealmCost(this.state.majorRealm, this.state.subRealm);
    if (this.state.killingPoints < cost || cost === Infinity) return;

    const prevStats = this.scene ? this.scene.getEffectiveStats() : computeRealmStats(this.state.majorRealm, this.state.subRealm, this.state.boneRootIdx);

    this.state.killingPoints = Math.round((this.state.killingPoints - cost) * 10) / 10;
    let isMajorBreak = false;
    if (this.state.subRealm < 8) {
      this.state.subRealm += 1;
    } else if (this.state.majorRealm < MAJOR_REALMS.length - 1) {
      this.state.majorRealm += 1;
      this.state.subRealm = 0;
      isMajorBreak = true;
    }

    const info = getRealmInfo(this.state.majorRealm, this.state.subRealm);
    this.scene?.syncPlayerState(this.state, true);
    const nextStats = this.scene ? this.scene.getEffectiveStats() : computeRealmStats(this.state.majorRealm, this.state.subRealm, this.state.boneRootIdx);
    const dAtk = Math.max(1, nextStats.atk - prevStats.atk);
    const dHp = Math.max(1, nextStats.maxHp - prevStats.maxHp);

    this.scene?.spawnFloatingText(
      this.scene.player.x,
      this.scene.player.y - 60,
      `ĐỘT PHÁ: ${info.fullName} (+${dAtk} Công, +${dHp} HP)!`,
      info.major.color,
      '15px'
    );

    if (isMajorBreak) {
      soundEngine.playBreakthrough();
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.55 } });
      this.showSystemToast(`CHẤN ĐỘNG! Đột phá Đại Cảnh Giới: ${info.fullTitle} (+${dAtk} Công Kích, +${dHp} Sinh Lực)!`, 'gold');
    } else {
      soundEngine.playSystemPing();
      this.showSystemToast(`ĐỐT! Tu vi tăng lên ${info.fullName} (+${dAtk} Công Kích, +${dHp} Sinh Lực)!`, 'cyan');
    }

    this.logChronicle(`Tiêu hao ${cost} điểm, đột phá tới ${info.fullName} (+${dAtk} Công, +${dHp} HP).`, 'realm');
    saveGameState(this.state, 'autosave');
    this.renderAll();
  }

  upgradeSkill(skillId) {
    const tier = this.state.skills[skillId] || 0;
    const cost = getSkillUpgradeCost(skillId, tier);
    if (tier >= 5 || this.state.killingPoints < cost) return;

    this.state.killingPoints = Math.round((this.state.killingPoints - cost) * 10) / 10;
    this.state.skills[skillId] = tier + 1;
    soundEngine.playSystemPing();

    const skill = SKILLS_CATALOG[skillId];
    const tierName = MASTERY_TIERS[tier + 1].name;
    this.showSystemToast(`${skill.name} đạt cảnh giới ${tierName}!`, 'cyan');
    this.logChronicle(`Nâng ${skill.name} lên ${tierName} (-${cost} điểm).`, 'skill');
    this.scene?.syncPlayerState(this.state, false);
    saveGameState(this.state, 'autosave');
    this.renderAll();
  }

  async openStarterPack() {
    if (this.state.starterOpened || (this.state.inventory.tan_thu_goi_qua || 0) <= 0) {
      delete this.state.inventory.tan_thu_goi_qua;
      this.renderAll();
      return;
    }
    delete this.state.inventory.tan_thu_goi_qua;
    this.state.starterOpened = true;
    // Exact Chapter 1 Starter Pack!
    this.addItem('can_cot_dan', 1);
    this.addItem('tu_vi_tang_the', 1);
    this.state.skills.ngu_thuy_dan_cong = Math.max(1, this.state.skills.ngu_thuy_dan_cong || 0);
    if (!this.state.unlockedWeapons.includes('chan_thuy_cuu_kiem')) {
      this.state.unlockedWeapons.push('chan_thuy_cuu_kiem');
    }
    this.state.equippedWeapon = 'chan_thuy_cuu_kiem';

    soundEngine.playBreakthrough();
    confetti({ particleCount: 80, spread: 65, origin: { y: 0.6 } });
    this.showSystemToast(
      'ĐỐT! Mở Tân Thủ Gói Quà: Nhận Căn Cốt Đan, Nhẫn Trữ Vật 1000m³, «Ngự Thủy Đan Công», Chân Thủy Chín Kiếm & Tu Vi Tăng Lên Thẻ!',
      'gold'
    );
    this.logChronicle('Mở Tân Thủ Gói Quà Lớn: trang bị Linh Binh Chân Thủy Chín Kiếm!', 'item');
    this.scene?.syncPlayerState(this.state, false);
    await saveGameState(this.state, 'autosave', 'Tự Động Lưu (Hiện Tại)');
    this.renderAll();
  }

  useItem(itemId) {
    if (itemId === 'tan_thu_goi_qua') {
      this.openStarterPack();
      return;
    }
    const qty = this.state.inventory[itemId] || 0;
    if (qty <= 0) return;
    const item = ITEMS_CATALOG[itemId];
    if (!item) return;

    if (item.type === 'book' && item.skillId) {
      if ((this.state.skills[item.skillId] || 0) === 0) {
        this.state.skills[item.skillId] = 1;
        this.consumeItem(itemId);
        soundEngine.playSystemPing();
        this.showSystemToast(`Lĩnh ngộ ${item.name} (Nhập Môn)!`, 'cyan');
        this.scene?.syncPlayerState(this.state, false);
      } else {
        this.showSystemToast('Kỹ năng đã học, dùng tab Thuộc Tính để nâng cấp!', 'cyan');
      }
      this.renderAll();
      return;
    }

    if (itemId === 'can_cot_dan') {
      if (this.state.boneRootIdx < BONE_ROOT_TIERS.length - 1) {
        this.state.boneRootIdx += 1;
        const b = BONE_ROOT_TIERS[this.state.boneRootIdx];
        this.consumeItem(itemId);
        soundEngine.playBreakthrough();
        this.showSystemToast(`Tẩy tủy thành công! Căn cốt thăng hoa thành ${b.name}!`, 'gold');
        this.scene?.syncPlayerState(this.state, true);
      } else {
        this.addKillingPoints(500);
        this.consumeItem(itemId);
        this.showSystemToast('Căn cốt đã đạt Thần Cốt, chuyển hóa thành +500 Điểm Giết Chóc!', 'cyan');
      }
    } else if (itemId === 'tu_vi_tang_the') {
      this.consumeItem(itemId);
      if (this.state.subRealm < 8) {
        this.state.subRealm = 8; // Nhảy thẳng lên Cửu Trọng đỉnh phong như Chương 1!
      } else if (this.state.majorRealm < MAJOR_REALMS.length - 1) {
        this.state.majorRealm += 1;
        this.state.subRealm = 0;
      }
      const info = getRealmInfo(this.state.majorRealm, this.state.subRealm);
      soundEngine.playBreakthrough();
      confetti({ particleCount: 95, spread: 75, origin: { y: 0.55 } });
      this.showSystemToast(`Thẻ Tu Vi phát động! Cảnh giới nhảy vọt tới ${info.fullName}!`, 'gold');
      this.logChronicle(`Sử dụng Tu Vi Tăng Lên Thẻ -> ${info.fullName}!`, 'realm');
      this.scene?.syncPlayerState(this.state, true);
    } else if (itemId === 'vien_man_vo_ky_the') {
      // Auto-pick best non-maxed learned skill or open selector
      const candidates = Object.keys(SKILLS_CATALOG).filter((sid) => {
        const t = this.state.skills[sid] || 0;
        return t > 0 && t < 5;
      });
      if (candidates.length === 0) {
        this.addKillingPoints(800);
        this.consumeItem(itemId);
        this.showSystemToast('Mọi võ kỹ đã Viên Mãn! Quy đổi +800 Điểm Giết Chóc.', 'cyan');
      } else {
        // Max the highest-value active skill or first candidate
        const pick = candidates.find((c) => c === 'cuu_kiem_tram_thien' || c === 'than_mach_13_kiem' || c === 'luu_van') || candidates[0];
        this.state.skills[pick] = 5;
        this.consumeItem(itemId);
        soundEngine.playBreakthrough();
        this.showSystemToast(`${SKILLS_CATALOG[pick].name} lập tức đạt VIÊN MÃN!`, 'gold');
        this.scene?.syncPlayerState(this.state, false);
      }
    } else if (itemId === 'dia_nguyen_dan') {
      this.consumeItem(itemId);
      this.scene?.healPercent(1.0);
      this.addKillingPoints(350);
      soundEngine.playSystemPing();
      this.showSystemToast('Phục dụng Địa Nguyên Đan: Hồi đầy Sinh Lực & +350 Điểm!', 'cyan');
    } else if (itemId === 'hoi_huyet_dan') {
      this.consumeItem(itemId);
      this.scene?.healPercent(0.6);
      soundEngine.playSystemPing();
    } else if (itemId === 'khi_van_dan') {
      this.consumeItem(itemId);
      this.addKillingPoints(2500);
      soundEngine.playBreakthrough();
      this.showSystemToast('Hấp thu Khí Vận Đan: +2.500 Điểm Giết Chóc!', 'gold');
    }

    saveGameState(this.state, 'autosave');
    this.renderAll();
  }

  consumeItem(itemId) {
    this.state.inventory[itemId] = (this.state.inventory[itemId] || 1) - 1;
    if (this.state.inventory[itemId] <= 0) delete this.state.inventory[itemId];
  }

  rollGacha(poolType = 'standard', times = 1) {
    if (this.gachaSpinning) return;
    const unitCost = poolType === 'elite' ? 1000 : 100;
    const totalCost = times === 10 ? unitCost * 9 : unitCost * times;
    if (this.state.killingPoints < totalCost) {
      this.showSystemToast(`Không đủ Điểm Giết Chóc (cần ${totalCost} điểm)!`, 'red');
      return;
    }

    this.gachaSpinning = true;
    this.state.killingPoints = Math.round((this.state.killingPoints - totalCost) * 10) / 10;

    const pool = poolType === 'elite' ? GACHA_POOL_ELITE : GACHA_POOL_STANDARD;
    const totalWeight = pool.reduce((acc, p) => acc + p.weight, 0);

    const results = [];
    for (let t = 0; t < times; t++) {
      let r = Math.random() * totalWeight;
      let picked = pool[0];
      for (const entry of pool) {
        r -= entry.weight;
        if (r <= 0) {
          picked = entry;
          break;
        }
      }
      const item = ITEMS_CATALOG[picked.itemId];
      // Check if duplicate learned book -> fallback KP
      if (item.type === 'book' && item.skillId && (this.state.skills[item.skillId] || 0) > 0) {
        const kp = picked.fallbackKp || 200;
        this.addKillingPoints(kp);
        results.push({ name: `${item.name} (Đã học → +${kp}đ)`, tier: picked.tier, color: '#38bdf8' });
      } else {
        this.addItem(picked.itemId, picked.qty);
        results.push({ name: `${item.name} x${picked.qty}`, tier: picked.tier, color: item.color });
      }
    }

    // Play quick GSAP tick animation in gacha box
    const box = document.getElementById('gacha-result-box');
    let ticks = 0;
    const iv = setInterval(() => {
      soundEngine.playGachaTick();
      if (box) box.innerHTML = `<div class="gacha-spinning">Đang xoay Chuyển Luân Hệ Thống... ◈</div>`;
      ticks++;
      if (ticks >= 7) {
        clearInterval(iv);
        this.gachaSpinning = false;
        soundEngine.playGachaWin();
        if (box) {
          box.innerHTML = results
            .map(
              (res) => `
              <div class="gacha-card" style="border-color:${res.color}">
                <span class="gacha-tier" style="color:${res.color}">[${res.tier}]</span>
                <span class="gacha-name">${res.name}</span>
              </div>`
            )
            .join('');
          gsap.from('.gacha-card', { scale: 0.7, opacity: 0, stagger: 0.06, duration: 0.25 });
        }
        saveGameState(this.state, 'autosave');
        this.renderTopBar();
      }
    }, 80);
  }

  // ===== RENDERING =====
  renderAll() {
    this.renderTopBar();
    this.renderTabContent();
    this.renderHotbar();
  }

  renderTopBar() {
    const info = getRealmInfo(this.state.majorRealm, this.state.subRealm);
    const bone = BONE_ROOT_TIERS[this.state.boneRootIdx];
    const realmEl = document.getElementById('hud-realm');
    if (realmEl) {
      realmEl.textContent = info.fullName;
      realmEl.style.color = info.major.color;
    }
    const kpEl = document.getElementById('hud-kp');
    if (kpEl) kpEl.textContent = this.state.killingPoints.toLocaleString('vi-VN');

    const boneEl = document.getElementById('hud-bone');
    if (boneEl) {
      boneEl.textContent = bone.name;
      boneEl.style.color = bone.color;
    }

    this.updateHpBar();
  }

  updateHud(hud) {
    this.lastHud = hud;
    this.updateHpBar();
    this.renderHotbarCooldowns(hud);
    const talkBtn = document.getElementById('tc-talk');
    if (talkBtn) {
      talkBtn.classList.toggle('hidden', !hud.hasNearbyNpc || hud.hasUnlockedPortal);
    }
    const portalBtn = document.getElementById('tc-portal');
    if (portalBtn) {
      portalBtn.classList.toggle('hidden', !hud.hasUnlockedPortal);
      if (hud.hasUnlockedPortal) {
        portalBtn.textContent = `🚪 ${hud.nearbyPortalLabel || 'Vào Cửa'}`;
      }
    }
  }

  updateHpBar() {
    const hpFill = document.getElementById('hud-hp-fill');
    const hpTxt = document.getElementById('hud-hp-text');
    if (hpFill && hpTxt) {
      const pct = Math.max(0, Math.min(100, (this.lastHud.hp / Math.max(1, this.lastHud.maxHp)) * 100));
      hpFill.style.width = `${pct}%`;
      hpTxt.textContent = `${this.lastHud.hp} / ${this.lastHud.maxHp}`;
    }
    const mpFill = document.getElementById('hud-mp-fill');
    const mpTxt = document.getElementById('hud-mp-text');
    if (mpFill && mpTxt) {
      const mpPct = Math.max(0, Math.min(100, ((this.lastHud.mp ?? 100) / Math.max(1, this.lastHud.maxMp ?? 100)) * 100));
      mpFill.style.width = `${mpPct}%`;
      mpTxt.textContent = `${this.lastHud.mp ?? 100} / ${this.lastHud.maxMp ?? 100}`;
    }
  }

  renderHotbar() {
    const skills = this.state.skills;
    const map = {
      dash: (skills.luu_van || 0) > 0,
      skill1: (skills.than_mach_13_kiem || 0) > 0,
      skill2: (skills.huyet_thi_trao || 0) > 0,
      skill3: (skills.cuu_kiem_tram_thien || 0) > 0,
      eye: (skills.nhin_ro_chi_nhan || 0) > 0,
      treasure: (skills.tam_bao_than_thong || 0) > 0,
      stealth: (skills.an_khi_quyet || 0) > 0
    };
    Object.entries(map).forEach(([k, unlocked]) => {
      const slot = document.querySelector(`.hotbar-slot[data-action="${k}"]`);
      if (slot) slot.classList.toggle('locked', !unlocked);
    });
    const potCount = this.state.inventory.hoi_huyet_dan || 0;
    const potBadge = document.getElementById('hotbar-heal-count');
    if (potBadge) potBadge.textContent = potCount;
  }

  renderHotbarCooldowns(hud) {
    Object.entries(hud.cooldowns || {}).forEach(([k, ms]) => {
      const slot = document.querySelector(`.hotbar-slot[data-action="${k}"]`);
      if (!slot) return;
      const cdEl = slot.querySelector('.slot-cd');
      if (cdEl) {
        if (ms > 0) {
          cdEl.textContent = `${(ms / 1000).toFixed(1)}s`;
          cdEl.classList.remove('hidden');
        } else {
          cdEl.classList.add('hidden');
        }
      }
    });
  }

  renderTabContent() {
    const body = document.getElementById('sys-panel-body');
    if (!body) return;

    if (this.activeTab === 'status') this.renderStatusTab(body);
    else if (this.activeTab === 'gacha') this.renderGachaTab(body);
    else if (this.activeTab === 'bag') this.renderBagTab(body);
    else if (this.activeTab === 'story') this.renderStoryTab(body);
    else if (this.activeTab === 'codex') this.renderCodexTab(body);
  }

  renderStatusTab(body) {
    const info = getRealmInfo(this.state.majorRealm, this.state.subRealm);
    const bone = BONE_ROOT_TIERS[this.state.boneRootIdx];
    const nextCost = getNextRealmCost(this.state.majorRealm, this.state.subRealm);
    const canUpRealm = this.state.killingPoints >= nextCost && nextCost !== Infinity;
    const stats = this.scene ? this.scene.getEffectiveStats() : computeRealmStats(this.state.majorRealm, this.state.subRealm, this.state.boneRootIdx);
    const weapon = WEAPONS[this.state.equippedWeapon] || WEAPONS.pham_kiem;

    const realmStyle = getHeroRealmStyle(this.state.majorRealm);
    const combatPower = computeCombatPower(stats);

    const starterBanner = !this.state.starterOpened && (this.state.inventory.tan_thu_goi_qua || 0) > 0
      ? `<div class="starter-cta">
          <div>
            <strong>🎁 Tân Thủ Gói Quà Lớn (Chưa Mở!)</strong>
            <div class="muted-sm">Nhận Chân Thủy Chín Kiếm, «Ngự Thủy Đan Công», Căn Cốt Đan & Thẻ Tu Vi!</div>
          </div>
          <button class="btn-gold" id="btn-open-starter-inline">Mở Ngay</button>
        </div>`
      : '';

    const skillsHtml = Object.values(SKILLS_CATALOG).map((sk) => {
      const tier = this.state.skills[sk.id] || 0;
      const tierMeta = MASTERY_TIERS[tier];
      const cost = getSkillUpgradeCost(sk.id, tier);
      const canUp = this.state.killingPoints >= cost && tier < 5;
      return `
        <div class="skill-row ${tier === 0 ? 'skill-unlearned' : ''}">
          <div class="skill-main">
            <div class="skill-title">
              <span>${sk.name}</span>
              ${sk.hotkey ? `<kbd>${sk.hotkey}</kbd>` : ''}
              <span class="tier-pill" style="color:${tierMeta.color}; border-color:${tierMeta.color}">${tierMeta.name}</span>
            </div>
            <div class="muted-sm">${sk.effectPerTier}</div>
          </div>
          <div class="skill-action">
            ${tier >= 5
              ? `<span class="maxed-badge">VIÊN MÃN</span>`
              : `<button class="btn-plus ${canUp ? 'pulse-ready' : ''}" data-up-skill="${sk.id}" ${canUp ? '' : 'disabled'} title="Chi phí: ${cost} Điểm">
                  + <small>${cost}đ</small>
                </button>`
            }
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      ${starterBanner}
      <div class="sys-card">
        <div class="sys-card-head">
          <span>GIẾT CHÓC HỆ THỐNG • BẢNG KÍ CHỦ</span>
          <span class="sys-ver">${this.state.systemUpgraded ? '⚡ Cấp 2 (Đã Thăng Cấp)' : 'Cấp 1'}</span>
        </div>
        <div class="stat-line"><span>Kí chủ:</span><strong>${this.state.name} (${this.state.age} tuổi)</strong></div>
        <div class="stat-line">
          <span>Tu vi:</span>
          <div class="realm-up-wrap">
            <strong style="color:${info.major.color}">${info.fullName}</strong>
            ${nextCost === Infinity
              ? `<span class="maxed-badge">ĐỈNH PHONG</span>`
              : `<button id="btn-up-realm" class="btn-plus ${canUpRealm ? 'pulse-ready' : ''}" ${canUpRealm ? '' : 'disabled'}>
                  + <small>${nextCost.toLocaleString('vi-VN')}đ</small>
                </button>`
            }
          </div>
        </div>
        <div class="stat-line"><span>Căn cốt:</span><strong style="color:${bone.color}">${bone.name}</strong></div>
        <div class="stat-line"><span>Hình thái biến thân:</span><strong style="color:${info.major.color}">${realmStyle.name}</strong></div>
        <div class="stat-line"><span>Tổng Công Lực:</span><strong style="color:#fde047">${combatPower.toLocaleString('vi-VN')}</strong></div>
        <div class="stat-line"><span>Binh khí:</span><strong style="color:${weapon.color}">${weapon.name}</strong></div>
        <div class="stat-line"><span>Điểm Giết Chóc:</span><strong class="kp-num">${this.state.killingPoints.toLocaleString('vi-VN')}</strong></div>
        <div class="mini-stats-grid">
          <div><span>⚔ Công Kích</span><strong>${stats.atk.toLocaleString('vi-VN')}</strong></div>
          <div><span>🛡 Phòng Ngự</span><strong>${stats.def.toLocaleString('vi-VN')}</strong></div>
          <div><span>⚡ Bạo Kích</span><strong>${Math.round((stats.crit || 0.1) * 100)}%</strong></div>
          <div><span>🗡 Phi Kiếm</span><strong>${stats.swordCount} thanh</strong></div>
        </div>
      </div>

      <div class="sys-section-title">Công Pháp • Võ Kỹ • Thần Thông</div>
      <div class="skills-list">${skillsHtml}</div>
    `;

    document.getElementById('btn-open-starter-inline')?.addEventListener('click', () => this.openStarterPack());
    document.getElementById('btn-up-realm')?.addEventListener('click', () => this.upgradeRealm());
    body.querySelectorAll('[data-up-skill]').forEach((b) => {
      b.addEventListener('click', () => this.upgradeSkill(b.dataset.upSkill));
    });
  }

  renderGachaTab(body) {
    const upgraded = this.state.systemUpgraded;
    body.innerHTML = `
      <div class="sys-card">
        <div class="sys-card-head">
          <span>VÒNG QUAY RÚT THƯỞNG HỆ THỐNG</span>
          <span class="kp-num">${this.state.killingPoints.toLocaleString('vi-VN')}đ</span>
        </div>
        <p class="muted-sm">Tiêu hao Điểm Giết Chóc để rút Thần Thông, Bí Tịch Võ Kỹ, Đan Dược và Thẻ Viên Mãn.</p>
        <div class="gacha-btn-row">
          <button class="btn-cyan" id="btn-gacha-1">Rút 1 Lần (100đ)</button>
          <button class="btn-gold" id="btn-gacha-10">Rút x10 (900đ)</button>
        </div>
      </div>

      <div class="sys-card ${upgraded ? '' : 'locked-card'}">
        <div class="sys-card-head">
          <span>BỂ RÚT THƯỞNG CAO CẤP (KHÍ VẬN)</span>
          <span class="sys-ver">${upgraded ? 'ĐÃ MỞ KHÓA' : 'Khóa (Xong Hồi 3)'}</span>
        </div>
        <p class="muted-sm">Tỷ lệ cực cao ra Khí Vận Đan (+2.500đ), Cửu Kiếm Trảm Thiên Trận, Thẻ Tu Vi & Thẻ Viên Mãn!</p>
        <div class="gacha-btn-row">
          <button class="btn-gold" id="btn-gacha-elite" ${upgraded ? '' : 'disabled'}>Rút Cao Cấp (1.000đ)</button>
        </div>
      </div>

      <div id="gacha-result-box" class="gacha-result-box">
        <div class="muted-sm">Kết quả rút thưởng sẽ hiển thị tại đây...</div>
      </div>
    `;

    document.getElementById('btn-gacha-1')?.addEventListener('click', () => this.rollGacha('standard', 1));
    document.getElementById('btn-gacha-10')?.addEventListener('click', () => this.rollGacha('standard', 10));
    document.getElementById('btn-gacha-elite')?.addEventListener('click', () => this.rollGacha('elite', 1));
  }

  renderBagTab(body) {
    const weaponsHtml = this.state.unlockedWeapons.map((wid) => {
      const w = WEAPONS[wid];
      const equipped = this.state.equippedWeapon === wid;
      return `
        <div class="bag-item ${equipped ? 'equipped' : ''}">
          <div>
            <strong style="color:${w.color}">${w.name}</strong>
            <div class="muted-sm">${w.grade} • +${w.atkBonus} Công • +${Math.round(w.critBonus * 100)}% Bạo</div>
          </div>
          <button class="${equipped ? 'btn-muted' : 'btn-cyan'}" data-equip-weapon="${wid}" ${equipped ? 'disabled' : ''}>
            ${equipped ? 'Đang Trang Bị' : 'Trang Bị'}
          </button>
        </div>
      `;
    }).join('');

    const entries = Object.entries(this.state.inventory).filter(([, q]) => q > 0);
    const itemsHtml = entries.length === 0
      ? `<div class="muted-sm" style="padding:12px;">Nhẫn trữ vật (1000m³) hiện đang trống. Hãy chiến đấu hoặc rút thưởng!</div>`
      : entries.map(([id, qty]) => {
          const item = ITEMS_CATALOG[id];
          if (!item) return '';
          return `
            <div class="bag-item">
              <div>
                <strong style="color:${item.color}">${item.name} <span class="qty-pill">x${qty}</span></strong>
                <div class="muted-sm">${item.desc}</div>
              </div>
              <button class="btn-gold" data-use-item="${id}">Sử Dụng</button>
            </div>
          `;
        }).join('');

    body.innerHTML = `
      <div class="sys-card">
        <div class="sys-card-head">
          <span>NHẪN TRỮ VẬT (1.000 MÉT KHỐI)</span>
          <span>💰 ${this.state.gold.toLocaleString('vi-VN')} Lượng</span>
        </div>
      </div>
      <div class="sys-section-title">Binh Khí Đã Sở Hữu</div>
      <div class="bag-list">${weaponsHtml}</div>
      <div class="sys-section-title">Đan Dược • Thẻ Hệ Thống • Bí Tịch</div>
      <div class="bag-list">${itemsHtml}</div>
    `;

    body.querySelectorAll('[data-equip-weapon]').forEach((b) => {
      b.addEventListener('click', () => {
        this.state.equippedWeapon = b.dataset.equipWeapon;
        soundEngine.playSystemPing();
        this.scene?.syncPlayerState(this.state, false);
        saveGameState(this.state, 'autosave');
        this.renderAll();
      });
    });

    body.querySelectorAll('[data-use-item]').forEach((b) => {
      b.addEventListener('click', () => this.useItem(b.dataset.useItem));
    });
  }

  renderStoryTab(body) {
    const actsHtml = STORY_ACTS.map((act) => {
      const isCurrent = this.state.currentActId === act.id;
      const isCleared = this.state.clearedActs.includes(act.id);
      return `
        <div class="act-card ${isCurrent ? 'act-current' : ''}">
          <div class="act-head">
            <span class="act-badge">${act.chapterRange}</span>
            ${isCleared ? '<span class="cleared-pill">✓ Đã Thông Quan</span>' : ''}
          </div>
          <h4>${act.title}</h4>
          <div class="muted-sm">📍 ${act.location} • Khuyên dùng: <b>${act.recommendedRealm}</b></div>
          <p class="act-desc">${act.summary}</p>
          <div class="act-btn-row">
            ${
              isCleared && !act.isEndless
                ? `<button class="btn-cyan" data-visit-act="${act.id}">📍 Khu An Toàn</button>
                   <button class="btn-gold" data-fight-act="${act.id}">⚔ Tái Chiến</button>`
                : `<button class="${isCurrent ? 'btn-gold' : 'btn-cyan'}" data-fight-act="${act.id}">
                     ${act.isEndless ? '🌀 Vào Vô Tận Bí Cảnh' : (isCurrent ? '⚔ Đang Chiến Đấu (Đánh Lại)' : '▶ Tiến Vào Chiến Đấu')}
                   </button>`
            }
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `<div class="acts-list">${actsHtml}</div>`;
    body.querySelectorAll('[data-visit-act]').forEach((b) => {
      b.addEventListener('click', () => {
        const act = STORY_ACTS.find((a) => a.id === b.dataset.visitAct);
        if (act) this.launchAct(act, false, { forceCombat: false });
      });
    });
    body.querySelectorAll('[data-fight-act]').forEach((b) => {
      b.addEventListener('click', () => {
        const act = STORY_ACTS.find((a) => a.id === b.dataset.fightAct);
        if (act) this.launchAct(act, !this.state.clearedActs.includes(act.id), { forceCombat: true });
      });
    });
  }

  async renderCodexTab(body) {
    const saves = await listSaveSlots();
    const profilesHtml = Object.values(CHARACTER_PROFILES).map((p) => {
      const unlocked = this.unlockedCodex.has(p.id);
      return `
        <div class="codex-card ${unlocked ? '' : 'codex-locked'}">
          <div class="codex-portrait">${unlocked ? renderPortraitSvg(p.id) : '<div class="unknown-p">?</div>'}</div>
          <div class="codex-info">
            <strong>${unlocked ? p.name : 'Nhân Vật Chưa Soi Thấu'}</strong>
            <div class="muted-sm">${unlocked ? `${p.realm} • ${p.role}` : 'Dùng [Q] Nhìn Rõ Chi Nhãn hoặc gặp trong cốt truyện'}</div>
            ${unlocked ? `<div class="codex-meta">Căn cốt: ${p.bone} | Hảo cảm: ${p.affinity}</div><p class="codex-bio">${p.bio}</p>` : ''}
          </div>
        </div>
      `;
    }).join('');

    const logsHtml = this.chronicles.slice(0, 15).map((c) => {
      const t = new Date(c.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      return `<div class="log-line"><span class="log-time">[${t}]</span> ${c.message}</div>`;
    }).join('');

    const savesHtml = saves.map((s) => {
      const info = getRealmInfo(s.majorRealm || 0, s.subRealm || 0);
      const dt = new Date(s.updatedAt).toLocaleString('vi-VN');
      return `
        <div class="save-row">
          <div>
            <strong>${s.slotName || s.id}</strong>
            <div class="muted-sm">${info.fullName} • ${(s.killingPoints || 0).toLocaleString('vi-VN')}đ • ${dt}</div>
          </div>
          <div class="save-actions">
            <button class="btn-cyan" data-load-slot="${s.id}">Nạp</button>
            ${s.id !== 'autosave' ? `<button class="btn-danger" data-del-slot="${s.id}">Xóa</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="sys-card">
        <div class="sys-card-head"><span>INDEXED DB • QUẢN LÝ LƯU TRỮ</span></div>
        <div class="save-btn-bar">
          <button class="btn-gold" id="btn-save-manual">💾 Tạo Bản Lưu Mới</button>
          <button class="btn-muted" id="btn-reset-game">↺ Chơi Mới Lại</button>
        </div>
        <div class="saves-list">${savesHtml}</div>
      </div>

      <div class="sys-section-title">Nhật Ký Hệ Thống</div>
      <div class="logs-box">${logsHtml || '<div class="muted-sm">Chưa có ghi chép...</div>'}</div>

      <div class="sys-section-title">Đồ Giám «Nhìn Rõ Chi Nhãn» (${this.unlockedCodex.size}/${Object.keys(CHARACTER_PROFILES).length})</div>
      <div class="codex-list">${profilesHtml}</div>
    `;

    document.getElementById('btn-save-manual')?.addEventListener('click', async () => {
      const id = `slot_${Date.now()}`;
      const info = getRealmInfo(this.state.majorRealm, this.state.subRealm);
      await saveGameState(this.state, id, `Lưu Thủ Công (${info.fullName})`);
      this.showSystemToast('Đã lưu vào IndexedDB thành công!', 'cyan');
      this.renderCodexTab(body);
    });

    document.getElementById('btn-reset-game')?.addEventListener('click', async () => {
      if (!confirm('Khởi tạo lại từ Chương 1 (Đoán Thể Tam Trọng)?')) return;
      this.state = createInitialPlayerState();
      await saveGameState(this.state, 'autosave', 'Tự Động Lưu (Hiện Tại)');
      this.launchAct(STORY_ACTS[0], true);
    });

    body.querySelectorAll('[data-load-slot]').forEach((b) => {
      b.addEventListener('click', async () => {
        const loaded = await loadGameState(b.dataset.loadSlot);
        if (loaded) {
          this.state = loaded;
          const act = STORY_ACTS.find((a) => a.id === loaded.currentActId) || STORY_ACTS[0];
          this.showSystemToast('Đã khôi phục dữ liệu từ IndexedDB!', 'cyan');
          this.launchAct(act, false);
        }
      });
    });

    body.querySelectorAll('[data-del-slot]').forEach((b) => {
      b.addEventListener('click', async () => {
        await deleteSaveSlot(b.dataset.delSlot);
        this.renderCodexTab(body);
      });
    });
  }
}
