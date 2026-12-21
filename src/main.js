// Khởi chạy Game Ác Nô Lấn Chủ: Giết Chóc Hệ Thống
import Phaser from 'phaser';
import './styles/main.css';
import { SideScrollScene } from './game/SideScrollScene.js';
import { SystemUI } from './ui/SystemUI.js';
import {
  createInitialPlayerState,
  loadGameState,
  saveGameState,
  unlockCodexEntry
} from './db/database.js';
import { soundEngine } from './audio/soundEngine.js';

async function bootstrap() {
  let state = await loadGameState('autosave');
  if (!state) {
    state = createInitialPlayerState();
    await saveGameState(state, 'autosave', 'Tự Động Lưu (Hiện Tại)');
  }

  const ui = new SystemUI(state);
  const stageEl = document.getElementById('phaser-stage');

  const bridge = {
    onSceneReady: (scene) => {
      ui.init(scene);
    },
    onHudUpdate: (hud) => {
      ui.updateHud(hud);
    },
    onNpcTalk: (npcId, line) => {
      ui.playDialogue([{ speaker: npcId, text: line }]);
    },
    onUsePortal: (targetActId) => {
      ui.enterActById(targetActId);
    },
    onWaveUpdate: (label, cur, total) => {
      const el = document.getElementById('hud-wave');
      if (el) el.textContent = `${label} (${cur}/${total})`;
    },
    onKillEnemy: (cfg, kp) => {
      ui.state.totalKills += 1;
      ui.addKillingPoints(kp);
      if (cfg.isBoss) {
        ui.logChronicle(`Trảm sát Boss [${cfg.name}], nhận +${kp} Điểm Giết Chóc!`, 'kill');
      }
      if (ui.state.currentActId === 'endless' && ui.scene?.endlessWave > ui.state.endlessBestWave) {
        ui.state.endlessBestWave = ui.scene.endlessWave;
      }
    },
    onCollectKp: (amount) => {
      ui.addKillingPoints(amount);
    },
    onTreasureFound: (kpBonus, revealed) => {
      ui.addKillingPoints(kpBonus);
      if (revealed && Math.random() < 0.45) {
        ui.addItem('hoi_huyet_dan', 1);
        ui.showSystemToast(`Bảo rương chứa +${kpBonus} Điểm & Hồi Huyết Đan x1!`, 'gold');
      } else {
        ui.showSystemToast(`Mở Bảo Rương thu hoạch +${kpBonus} Điểm Giết Chóc!`, 'gold');
      }
      ui.logChronicle(`Khai quật Bảo Rương: +${kpBonus} Điểm Giết Chóc.`, 'item');
    },
    onScanProfiles: (ids) => {
      ids.forEach((id) => {
        ui.unlockedCodex.add(id);
        unlockCodexEntry(id);
      });
      if (ui.activeTab === 'codex') ui.renderTabContent();
    },
    onActCleared: (act) => {
      ui.handleActCleared(act);
    },
    onPlayerDefeated: () => {
      ui.handlePlayerDefeated();
    }
  };

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: stageEl,
    width: stageEl.clientWidth || 860,
    height: stageEl.clientHeight || 640,
    backgroundColor: '#0b0f19',
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 0 },
        debug: false
      }
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: []
  });

  game.scene.add('SideScrollScene', SideScrollScene, true, { bridge });

  // Sync Phaser canvas cleanly on iOS Safari orientation / toolbar collapse
  const syncResize = () => {
    const w = stageEl.clientWidth || window.innerWidth;
    const h = stageEl.clientHeight || window.innerHeight;
    if (w > 0 && h > 0) {
      game.scale.resize(w, h);
    }
  };
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncResize).observe(stageEl);
  }
  window.visualViewport?.addEventListener('resize', syncResize);

  // Unlock Web Audio on first user interaction (iOS Safari requires touchend/touchstart)
  const unlockAudio = () => soundEngine.ensureCtx();
  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('touchstart', unlockAudio, { passive: true });
  window.addEventListener('touchend', unlockAudio, { passive: true });

  // Chặn triệt để Zoom trên Safari iPhone (Pinch & Double-tap zoom)
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
    document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
  });
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 320) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });
  document.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 1) e.preventDefault();
  }, { passive: false });
}

bootstrap();
