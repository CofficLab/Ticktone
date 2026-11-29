/* Ticktone marketing mockup builder — injects the app UI into #app.
   Shared by mac / ios / ipad posters, zh-Hans, zh-Hant and en. */

(function () {
  const IS_MAC = document.body.classList.contains('mac');
  const IS_IPAD = document.body.classList.contains('ipad');

  const PACKS = {
    zh: {
      appName: '节拍匠',
      start: '开始', stop: '停止',
      dotsNote: '点按拍点：强 / 普通 / 静音',
      tempo: '速度', signature: '拍号', subdivision: '细分', sound: '音色',
      options: '选项', practice: '练习辅助', presets: '预设',
      active: '已启用', commonSig: '常用拍号', running: '进行中',
      subdivisionItems: ['无', '八分', '三连音', '十六分'],
      soundItems: ['经典', '电子', '木鱼'],
      muteVisual: '静音（只保留视觉）', haptics: '触觉反馈',
      perfLock: '演出锁定（播放中锁定速度与拍号）',
      countIn: '开始前预备拍',
      countInItems: ['关闭', '1 小节', '2 小节'],
      tempoTraining: '变速训练', targetTempo: '目标速度',
      everyMeasures: (n) => `每 ${n} 小节`,
      stepPer: (n) => `每次调整 ${n} BPM`,
      hint: (bpm, per, step, target) => `从 ${bpm} BPM 起，每 ${per} 小节 +${step}，至 ${target} BPM。`,
      saveCurrent: '保存当前',
      presetCount: (n) => `${n} 个`,
      emptyPresets: '还没有预设，调好速度后点「保存当前」。',
    },
    hant: {
      appName: '節拍匠',
      start: '開始', stop: '停止',
      dotsNote: '點按拍點：強 / 一般 / 靜音',
      tempo: '速度', signature: '拍號', subdivision: '細分', sound: '音色',
      options: '選項', practice: '練習輔助', presets: '預設',
      active: '已啟用', commonSig: '常用拍號', running: '進行中',
      subdivisionItems: ['無', '八分', '三連音', '十六分'],
      soundItems: ['經典', '電子', '木魚'],
      muteVisual: '靜音（只保留視覺）', haptics: '觸覺回饋',
      perfLock: '演出鎖定（播放中鎖定速度與拍號）',
      countIn: '開始前預備拍',
      countInItems: ['關閉', '1 小節', '2 小節'],
      tempoTraining: '變速訓練', targetTempo: '目標速度',
      everyMeasures: (n) => `每 ${n} 小節`,
      stepPer: (n) => `每次調整 ${n} BPM`,
      hint: (bpm, per, step, target) => `從 ${bpm} BPM 起，每 ${per} 小節 +${step}，至 ${target} BPM。`,
      saveCurrent: '儲存目前',
      presetCount: (n) => `${n} 個`,
      emptyPresets: '還沒有預設，調好速度後點「儲存目前」。',
    },
    ja: {
      appName: 'Ticktone',
      start: '開始', stop: '停止',
      dotsNote: '拍をタップ：アクセント / 通常 / ミュート',
      tempo: 'テンポ', signature: '拍子', subdivision: '分割', sound: '音色',
      options: 'オプション', practice: '練習サポート', presets: 'プリセット',
      active: '有効', commonSig: '定番', running: '実行中',
      subdivisionItems: ['なし', '8分', '3連符', '16分'],
      soundItems: ['クラシック', 'エレクトロニック', 'ウッド'],
      muteVisual: 'ミュート（視覚のみ）', haptics: '触覚フィードバック',
      perfLock: 'パフォーマンスロック（再生中固定）',
      countIn: 'カウントイン',
      countInItems: ['オフ', '1 小節', '2 小節'],
      tempoTraining: 'テンポトレーニング', targetTempo: '目標テンポ',
      everyMeasures: (n) => `${n} 小節ごと`,
      stepPer: (n) => `1回ごとに ${n} BPM`,
      hint: (bpm, per, step, target) => `${bpm} BPM から ${per} 小節ごとに +${step}、${target} BPM まで。`,
      saveCurrent: '設定を保存',
      presetCount: (n) => `${n} 件`,
      emptyPresets: 'プリセットはまだありません。テンポを設定してから「設定を保存」をタップ。',
    },
    en: {
      appName: 'Ticktone',
      start: 'Start', stop: 'Stop',
      dotsNote: 'Tap dots: Accent / Normal / Mute',
      tempo: 'Tempo', signature: 'Time Signature', subdivision: 'Subdivision', sound: 'Sound',
      options: 'Options', practice: 'Practice Aids', presets: 'Presets',
      active: 'Active', commonSig: 'Common', running: 'Running',
      subdivisionItems: ['None', 'Eighth', 'Triplet', 'Sixteenth'],
      soundItems: ['Classic', 'Electronic', 'Wood'],
      muteVisual: 'Mute (Visual Only)', haptics: 'Haptics',
      perfLock: 'Performance Lock (freezes BPM & meter)',
      countIn: 'Count-In',
      countInItems: ['Off', '1 Measure', '2 Measures'],
      tempoTraining: 'Tempo Training', targetTempo: 'Target Tempo',
      everyMeasures: (n) => `Every ${n} measures`,
      stepPer: (n) => `${n} BPM per step`,
      hint: (bpm, per, step, target) => `Starting at ${bpm} BPM, +${step} every ${per} measures, to ${target} BPM.`,
      saveCurrent: 'Save Current',
      presetCount: (n) => `${n} saved`,
      emptyPresets: 'No presets yet. Set a tempo, then tap Save Current.',
    },
  };

  const pack = (cfg) => {
    if (cfg.lang === 'en') return PACKS.en;
    if (cfg.lang === 'hant') return PACKS.hant;
    if (cfg.lang === 'ja') return PACKS.ja;
    return PACKS.zh;
  };

  const ICON = {
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.03c.12.64.7 1.03 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></svg>',
    chevron: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a2957f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    speaker: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="#837765" stroke-width="2" stroke-linecap="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7L6 7zm3-3h6l1 3H8l1-3z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
    stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  };

  function pendulum() {
    const pivot = { x: 300, y: 26 };
    const len = 250;
    const angle = (-19 * Math.PI) / 180;
    const tip = { x: pivot.x + Math.sin(angle) * len, y: pivot.y + Math.cos(angle) * len };
    const a0 = ((90 + 32) * Math.PI) / 180;
    const a1 = ((90 - 32) * Math.PI) / 180;
    const p0 = { x: pivot.x + Math.cos(a0) * len, y: pivot.y + Math.sin(a0) * len };
    const p1 = { x: pivot.x + Math.cos(a1) * len, y: pivot.y + Math.sin(a1) * len };
    return `<svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg">
      <path d="M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A${len} ${len} 0 0 0 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}"
            fill="none" stroke="rgba(150,140,122,0.32)" stroke-width="2"/>
      <line x1="${pivot.x}" y1="${pivot.y}" x2="${tip.x.toFixed(1)}" y2="${tip.y.toFixed(1)}"
            stroke="#9b9080" stroke-width="5" stroke-linecap="round"/>
      <circle cx="${tip.x.toFixed(1)}" cy="${tip.y.toFixed(1)}" r="18" fill="#ef4444"/>
      <circle cx="${pivot.x}" cy="${pivot.y}" r="9" fill="#9b9080"/>
    </svg>`;
  }

  function dots(cfg) {
    const accents = cfg.accents || [];
    const beats = cfg.beats || accents.length || 4;
    let out = '';
    for (let i = 0; i < beats; i++) {
      const state = accents[i] || 'normal';
      const lit = cfg.playing && cfg.litBeat === i ? ' lit' : '';
      out += `<span class="dot ${state}${i === 0 ? ' first' : ''}${lit}"></span>`;
    }
    return out;
  }

  function playButton(cfg, t) {
    return `<button class="play">${cfg.playing ? ICON.stop + t.stop : ICON.play + t.start}</button>`;
  }

  function stage(cfg, t, withPlay) {
    const focusDots = cfg.focus === 'dots';
    return `
      <div class="readout">
        <div class="bpm">${cfg.bpm}</div>
        <div class="marking">BPM · ${cfg.marking}</div>
        <div class="measure">${cfg.measure || '&nbsp;'}</div>
      </div>
      <div class="pendulum">${pendulum()}</div>
      <div class="${focusDots ? 'dots-focus-wrap' : ''}">
        <div class="dots">${dots(cfg)}</div>
        ${focusDots ? `<div class="dots-note">${t.dotsNote}</div>` : ''}
      </div>
      ${withPlay ? playButton(cfg, t) : ''}`;
  }

  function head(title, summary, badge, green) {
    return `<div class="sec-head"><h3>${title}</h3>${
      badge ? `<span class="badge${green ? ' green' : ''}">${badge}</span>` : ''
    }${summary ? `<span class="summary">${summary}</span>` : ''}</div>`;
  }

  function sliderRow(cfg, opts) {
    const pct = opts.pct;
    return `
      <div class="slider-row">
        <button class="iconbtn">−</button>
        <div class="slider"><span class="fill" style="width:${pct}%"></span><span class="thumb" style="left:${pct}%"></span></div>
        <button class="iconbtn">+</button>
        ${opts.tap ? '<button class="tap">Tap</button>' : ''}
      </div>`;
  }

  function secTempo(cfg, t) {
    return `<section class="sec${cfg.focus === 'tempo' ? ' focus' : ''}">
      ${head(t.tempo, `${cfg.bpm} BPM · ${cfg.marking}`, cfg.focus === 'tempo' ? t.active : '')}
      ${sliderRow(cfg, { pct: cfg.tempoPct != null ? cfg.tempoPct : Math.round(((cfg.bpm - 30) / 270) * 100), tap: true })}
    </section>`;
  }

  function secSignature(cfg, t) {
    return `<section class="sec${cfg.focus === 'signature' ? ' focus' : ''}">
      ${head(t.signature, '', cfg.focus === 'signature' ? t.commonSig : '')}
      <div class="menu-picker"><span>${cfg.beats}/${cfg.unit}</span>${ICON.chevron}</div>
    </section>`;
  }

  function secSubdivision(cfg, t) {
    return `<section class="sec${cfg.focus === 'subdivision' ? ' focus' : ''}">
      ${head(t.subdivision, '')}
      <div class="segmented">${t.subdivisionItems
        .map((v, i) => `<span class="${i === cfg.subdivision ? 'on' : ''}">${v}</span>`)
        .join('')}</div>
    </section>`;
  }

  function secSound(cfg, t) {
    return `<section class="sec">
      ${head(t.sound, '')}
      <div class="segmented">${t.soundItems
        .map((v, i) => `<span class="${i === cfg.soundSet ? 'on' : ''}">${v}</span>`)
        .join('')}</div>
    </section>`;
  }

  function secOptions(cfg, t) {
    const pct = cfg.volume != null ? cfg.volume : 80;
    return `<section class="sec">
      ${head(t.options, '')}
      <div class="volume-row">${ICON.speaker}
        <div class="slider"><span class="fill" style="width:${pct}%"></span><span class="thumb" style="left:${pct}%"></span></div>
      </div>
      <div class="toggle-row"><span>${t.muteVisual}</span><span class="switch"></span></div>
      ${IS_MAC ? '' : `<div class="toggle-row"><span>${t.haptics}</span><span class="switch on"></span></div>`}
      <div class="toggle-row"><span>${t.perfLock}</span><span class="switch"></span></div>
    </section>`;
  }

  function secPractice(cfg, t) {
    const countIn = cfg.countIn != null ? cfg.countIn : 0;
    const target = cfg.target || 132;
    const step = cfg.step || 5;
    const per = cfg.per || 4;
    return `<section class="sec${cfg.focus === 'practice' ? ' focus' : ''}">
      ${head(t.practice, '', cfg.focus === 'practice' ? t.running : '', true)}
      <div class="field-label">${t.countIn}</div>
      <div class="segmented">${t.countInItems
        .map((v, i) => `<span class="${i === countIn ? 'on' : ''}">${v}</span>`)
        .join('')}</div>
      <div class="toggle-row"><span>${t.tempoTraining}</span><span class="switch${cfg.training ? ' on' : ''}"></span></div>
      <div class="mini-row"><span>${t.targetTempo}</span><b>${target} BPM</b></div>
      <div class="slider"><span class="fill" style="width:${Math.round(((target - 30) / 270) * 100)}%"></span><span class="thumb" style="left:${Math.round(((target - 30) / 270) * 100)}%"></span></div>
      <div class="mini-row"><span>${t.everyMeasures(per)}</span><span class="stepper"><span class="st-btn">−</span><span class="st-val">${per}</span><span class="st-btn">+</span></span></div>
      <div class="mini-row"><span>${t.stepPer(step)}</span><span class="stepper"><span class="st-btn">−</span><span class="st-val">${step}</span><span class="st-btn">+</span></span></div>
      ${cfg.training ? `<div class="hint">${t.hint(cfg.bpm, per, step, target)}</div>` : ''}
    </section>`;
  }

  function secPresets(cfg, t) {
    const presets = cfg.presets || [];
    const rows = presets.length
      ? presets
          .map(
            (p) => `<div class="preset"><div><b>${p.name}</b><span>${p.bpm} BPM · ${p.sig}</span></div>${ICON.trash}</div>`
          )
          .join('')
      : `<div class="empty-presets">${t.emptyPresets}</div>`;
    return `<section class="sec${cfg.focus === 'presets' ? ' focus' : ''}">
      <div class="sec-head"><h3>${t.presets}</h3>${cfg.focus === 'presets' ? `<span class="badge">${t.presetCount(presets.length)}</span>` : ''}<span class="link">${t.saveCurrent}</span></div>
      ${rows}
    </section>`;
  }

  function panel(cfg, t, hidden) {
    const hiddenSet = new Set(hidden || []);
    const secs = [
      ['tempo', () => secTempo(cfg, t)],
      ['signature', () => secSignature(cfg, t)],
      ['subdivision', () => secSubdivision(cfg, t)],
      ['sound', () => secSound(cfg, t)],
      ['options', () => secOptions(cfg, t)],
      ['practice', () => secPractice(cfg, t)],
      ['presets', () => secPresets(cfg, t)],
    ];
    return `<div class="panel">${secs
      .filter(([id]) => !hiddenSet.has(id))
      .map(([, fn]) => fn())
      .join('')}</div>`;
  }

  function macApp(cfg, t) {
    return `<div class="window">
      <div class="titlebar">
        <div class="traffic"><i class="r"></i><i class="y"></i><i class="g"></i></div>
        <div class="title">${t.appName}</div>
        <div class="tb-actions">${ICON.gear}</div>
      </div>
      <div class="window-body">
        <div class="stage">${stage(cfg, t, true)}</div>
        ${panel(cfg, t, [])}
      </div>
    </div>
    ${cfg.toast ? `<div class="toast"><span class="dot-amber"></span>${cfg.toast}</div>` : ''}`;
  }

  function statusbar() {
    return `<div class="statusbar">
      <span>9:41</span>
      <span class="sb-right">
        <svg width="30" height="22" viewBox="0 0 24 18"><path d="M12 15.5a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2zm0-4.4c1.9 0 3.6.7 4.9 1.9l-1.7 1.7a4.5 4.5 0 00-6.4 0l-1.7-1.7a7.3 7.3 0 014.9-1.9zm0-4.6c3.3 0 6.4 1.3 8.7 3.4l-1.7 1.7a10.6 10.6 0 00-14 0L3.3 9.9A12.6 12.6 0 0112 6.5z"/></svg>
        <svg width="34" height="24" viewBox="0 0 40 24" fill="none"><rect x="1" y="4" width="34" height="16" rx="4" stroke="currentColor" stroke-width="2" opacity=".45"/><rect x="4" y="7" width="26" height="10" rx="2" fill="currentColor"/><path d="M38 9v6a3 3 0 000-6z" fill="currentColor" opacity=".5"/></svg>
      </span>
    </div>`;
  }

  function mobileApp(cfg, t) {
    const hidden = cfg.mobileHide || [];
    const actions = `<div class="nav-actions">${ICON.gear}${cfg.playing ? ICON.stop : ICON.play}</div>`;
    return `<div class="device"><div class="screen">
      <div class="island"></div>
      <div class="app-frame"><div class="app-wrap app-shell">
        ${statusbar()}
        <div class="navbar"><span class="nav-title">${t.appName}</span>${actions}</div>
        <div class="app-scroll">
          ${stage(cfg, t, false)}
          ${playButton(cfg, t)}
          ${panel(cfg, t, hidden)}
        </div>
      </div>
      </div>
      <div class="home-indicator"></div>
    </div></div>`;
  }

  window.renderTicktone = function (cfg) {
    const host = document.getElementById('app');
    if (!host) return;
    const t = pack(cfg);
    host.innerHTML = IS_MAC ? macApp(cfg, t) : mobileApp(cfg, t);
  };
})();
