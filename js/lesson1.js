// 1차시 숨은그림찾기: 보이는 블록과 안내 단계
// 안내는 '지금 화살표가 가리키는 곳 하나'만 짧게 말한다 (1학년도 읽을 수 있게)
(function () {
  const ICON = {
    plus: '<svg viewBox="0 0 20 20"><path d="M10 3v14M3 10h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>',
    stop: '<svg viewBox="0 0 20 20"><rect x="4" y="4" width="12" height="12" rx="2" fill="currentColor"/></svg>',
    full: '<svg viewBox="0 0 20 20"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M7 9V6a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };
  // 문장 속에 실제 버튼과 같은 모양을 넣는다
  const chip = (cls, text, icon) => `<span class="chip ${cls}">${icon ? ICON[icon] : ''}${text || ''}</span>`;
  const ADD = chip('c-add', '오브젝트 추가하기', 'plus');
  const PICK = chip('c-add', '추가하기');
  const TAB = t => chip('c-tab', t);
  const LOCK = chip('c-lock', '', 'lock');
  const HANDLE = '<span class="chip c-handle"></span>';
  const DONE = chip('c-done', '다 했어요');
  const RUN = chip('c-run', '시작하기', 'play');
  const STOP = chip('c-stop', '정지하기', 'stop');
  const FULL = chip('c-full', '크게 보기', 'full');
  const CAT = (cls, t) => chip('c-cat ' + cls, t);
  const DROP = chip('c-drop', '색깔 ▾');
  const pill = (cls, t) => `<span class="blk ${cls}">${t}</span>`;
  const B = {
    when_object_click: pill('start', '오브젝트를 클릭했을 때'),
    repeat_basic: pill('flow', '10 번 반복하기'),
    change_size: pill('looks', '크기를 10 만큼 바꾸기'),
    add_effect: pill('looks', '색깔 효과를 10 만큼 주기'),
    rotate_by: pill('move', '방향을 10 도 회전하기'),
    wait_secs: pill('flow', '0.1 초 기다리기')
  };
  const BASE = { start: ['when_object_click'], flow: ['repeat_basic'], looks: ['change_size', 'add_effect'] };
  const EXT = { start: ['when_object_click'], flow: ['repeat_basic', { type: 'wait_secs', fields: { SEC: 0.1 } }], move: ['rotate_by'], looks: ['change_size', 'add_effect'] };
  const ORD = ['첫 번째', '두 번째', '세 번째'];
  const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return (c >= 0 && c < 11172 && c % 28) ? a : b; };
  const dots = (n, total = 3) => `<span class="dots">${[...Array(total)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

  // 오브젝트 코드 살펴보기
  function analyze(o) {
    const r = { hat: false, repeat: false, size: false, effect: false, effectT: false };
    const tops = (o && o.script && o.script.blocks && o.script.blocks.blocks) || [];
    const hat = tops.find(b => b.type === 'when_object_click');
    if (!hat) return r;
    r.hat = true;
    const rep = hat.next && hat.next.block;
    if (!rep || rep.type !== 'repeat_basic') return r;
    r.repeat = true;
    let b = rep.inputs && rep.inputs.DO && rep.inputs.DO.block;
    while (b) {
      if (b.type === 'change_size') r.size = true;
      if (b.type === 'add_effect') { r.effect = true; if (b.fields && b.fields.EFFECT === 'transparency') r.effectT = true; }
      b = b.next && b.next.block;
    }
    return r;
  }

  function steps(app) {
    const sp = i => app.sprites()[i];
    const fs = () => !!document.fullscreenElement;
    // 그림 이름 앞에 작은 그림을 붙인다
    const who = (i, a, b) => { const o = sp(i); if (!o) return '그림' + a; return `<img class="msg-thumb" src="${ASSETS[o.asset].url}" alt=""><b>${o.name}</b>${josa(o.name, a, b)}`; };

    // 실행 중에는 팝업이 안 뜨므로 먼저 정지하기를 알려 준다
    const CARD = c => ({ card: c, manual: true, msg: () => app.running ? `${STOP}를 눌러요.` : `안내를 읽고 <b>${c.ok || '알겠어요!'}</b>를 눌러요.`, glow: () => app.running ? ['stop'] : [] });
    const S = [
      CARD({ bg: 'bg_candy', sprites: [['cookie', 30, 62, 9], ['lollipop', 70, 58, 8]], badge: '오늘 할 일', title: '숨은그림찾기를 만들어요!', text: '배경 속에 그림을 <b>숨기고</b>, 찾으면 커지면서 사라지게 해요.', ok: '시작!' }),
      { // 배경 고르기
        modal: true,
        msg: () => {
          const m = app.modal();
          if (!m.open) return `${ADD}를 눌러요.`;
          if (m.tab !== 'bg') return `${TAB('배경')}을 눌러요.`;
          return m.picks.length ? `${PICK}를 눌러요.` : `마음에 드는 <b>배경</b>을 하나 골라요.`;
        },
        check: () => app.objects.some(o => o.kind === 'bg'),
        glow: () => { const m = app.modal(); return !m.open ? ['add'] : m.tab !== 'bg' ? ['tab:bg'] : m.picks.length ? ['pick'] : []; }
      },
      { // 배경 잠그기
        msg: () => `${LOCK}를 눌러서 배경을 <b>잠가요</b>.`,
        check: () => { const b = app.objects.filter(o => o.kind === 'bg'); return b.length && b.every(o => o.locked); },
        glow: () => app.objects.filter(o => o.kind === 'bg' && !o.locked).map(o => 'lock:' + o.id)
      },
      { // 그림 3개 고르기
        modal: true,
        msg: () => {
          const m = app.modal(), n = Math.min(3, app.sprites().length + m.picks.length);
          if (!m.open) return `${ADD}를 눌러요.`;
          if (m.tab !== 'sprite') return `${TAB('그림')}을 눌러요.`;
          return n >= 3 ? `${PICK}를 눌러요.` : `숨길 그림을 <b>3개</b> 골라요. ${dots(n)}`;
        },
        check: () => app.sprites().length >= 3,
        glow: () => {
          const m = app.modal(), n = app.sprites().length + m.picks.length;
          return !m.open ? ['add'] : m.tab !== 'sprite' ? ['tab:sprite'] : n >= 3 ? ['pick'] : [];
        }
      },
      { // 작게 만들기
        msg: () => { const n = app.sprites().slice(0, 3).filter(o => o.size < 80).length; return `${HANDLE}를 끌어서 그림을 <b>작게</b> 만들어요. ${dots(n)}`; },
        check: () => app.sprites().slice(0, 3).every(o => o.size < 80)
      },
      { // 숨기기
        msg: () => `그림을 끌어서 배경 속에 <b>숨겨요</b>. 다 하면 ${DONE}를 눌러요.`,
        manual: true, glow: () => ['done']
      },
      CARD({ bg: 'bg_candy', sprites: [['donut', 50, 60, 10]], badge: '잘했어요!', title: '그림을 숨겼어요', text: '이제 그림을 <b>클릭하면</b> 커지면서 사라지게 해요!' })
    ];

    for (let k = 0; k < 3; k++) {
      const first = k === 0, last = k === 2;
      const g = list => (last ? [] : list); // 세 번째 그림은 반짝임 없이 스스로
      const cur = () => analyze(sp(k));
      // 꾸러미가 닫혀 있으면 꾸러미를, 열려 있으면 블록을 안내한다
      const blockStep = (cat, catName, type, after, why, check) => ({
        msg: () => app.openCat() === cat
          ? `${B[type]} 블록을 ${after}`
          : `${first && why ? why + ' ' : ''}${CAT(cat, catName)}${josa(catName, '을', '를')} 눌러요.`,
        check,
        glow: () => g(app.openCat() === cat ? ['block:' + type] : ['cat:' + cat])
      });
      S.push(
        {
          msg: () => `${ORD[k]} 그림 ${who(k, '을', '를')} 눌러요.`,
          check: () => sp(k) && app.selectedId === sp(k).id, glow: () => sp(k) ? ['item:' + sp(k).id] : []
        },
        blockStep('start', '시작', 'when_object_click', '끌어 와요.', '그림을 클릭하면 움직이게 해요.', () => cur().hat),
        blockStep('flow', '흐름', 'repeat_basic', '아래에 <b>딱</b> 붙여요.', '그림이 <b>10번</b> 커져요.', () => cur().repeat),
        blockStep('looks', '생김새', 'change_size', '반복하기 <b>안에</b> 넣어요.', '', () => cur().size),
        blockStep('looks', '생김새', 'add_effect', '크기 블록 <b>아래</b>에 붙여요.', '점점 사라지게 해요.', () => cur().effect),
        {
          msg: () => app.menuOpen() ? `<b>투명도</b>를 골라요.` : `${DROP}을 눌러요.`,
          check: () => cur().effectT, glow: () => g(['field:add_effect.EFFECT', 'menu:투명도'])
        }
      );
      if (first) S.push(
        {
          msg: () => app.running ? `${who(0, '을', '를')} 클릭해 봐요!` : `${RUN}를 눌러요.`,
          check: () => app.running && app.runtime.log.some(e => e.type === 'done' && sp(0) && e.id === sp(0).id),
          glow: () => app.running ? [] : ['run']
        },
        {
          msg: () => `${STOP}를 눌러요.`,
          check: () => !app.running, glow: () => ['stop']
        },
        CARD({ bg: 'bg_candy', sprites: [['cupcake', 50, 56, 12]], badge: '잘했어요!', title: '첫 번째 그림 완성', text: '나머지 그림도 <b>똑같이</b> 만들어 봐요!' })
      );
    }
    S.push(
      CARD({ bg: 'bg_candy', sprites: [['cookie', 26, 62, 8], ['donut', 50, 60, 8], ['cupcake', 74, 58, 8]], badge: '다 만들었어요!', title: '세 그림 모두 완성', text: '이제 <b>크게 보기</b>로 숨은그림을 찾아 봐요!' }),
      {
        msg: () => app.running ? `숨은그림을 찾아요! ${dots(found())}` : fs() ? `${RUN}를 눌러요.` : `${FULL}를 눌러요.`,
        check: () => app.running && found() >= 3,
        glow: () => app.running ? [] : (fs() ? ['run'] : ['full'])
      },
      CARD({ bg: 'bg_candy', sprites: [['lollipop', 30, 56, 8, -10], ['cupcake', 70, 58, 9, 8]], badge: '숨은그림찾기 완성!', title: '숨은그림을 다 찾았어요', text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      {
        // 마지막: 내 생각을 더해 바꿔 보기 (블록이 더 생기고, 생각 단추로 힌트를 본다)
        final: true, toolbox: EXT,
        msg: () => {
          const i = IDEAS[app.idea];
          return i ? i.msg() : `<b>완성!</b> 이제 <b>내 생각</b>을 더해서 바꿔 봐요.`;
        },
        ideas: () => IDEAS.map(i => i.name),
        glow: () => { const i = IDEAS[app.idea]; return i && i.glow ? i.glow() : []; }
      }
    );
    const catThen = (cat, type) => () => app.openCat() === cat ? ['block:' + type] : ['cat:' + cat];
    const IDEAS = [
      { name: '숫자 바꾸기', msg: () => `<b>10</b>을 다른 숫자로 바꿔 봐요. 2? 30?` },
      { name: '빙글빙글 돌기', msg: () => app.openCat() === 'move' ? `${B.rotate_by} 블록을 반복하기 <b>안에</b> 넣어 봐요.` : `${CAT('move', '움직임')}을 눌러요.`, glow: catThen('move', 'rotate_by') },
      { name: '천천히 사라지기', msg: () => app.openCat() === 'flow' ? `${B.wait_secs} 블록을 반복하기 <b>안에</b> 넣어 봐요.` : `${CAT('flow', '흐름')}을 눌러요.`, glow: catThen('flow', 'wait_secs') },
      { name: '그림 더 숨기기', msg: () => `${ADD}로 그림을 <b>더</b> 넣고 똑같이 만들어 봐요.`, glow: () => ['add'] },
      { name: '내 생각대로', msg: () => `어떤 숨은그림찾기를 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!` }
    ];
    function found() {
      const ids = new Set(app.sprites().slice(0, 3).map(o => o.id));
      return new Set(app.runtime.log.filter(e => e.type === 'done' && ids.has(e.id)).map(e => e.id)).size;
    }
    return S;
  }

  window.LESSON = {
    id: 'lesson1', title: '숨은그림찾기',
    toolbox: BASE,
    hunt: true, // 마지막 단계 실행 중: 찾은 그림 수 + 틀리면 X·삑 (stage.js)
    steps, analyze
  };
})();
