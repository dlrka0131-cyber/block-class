// 3차시 이상한 나라의 엔트리봇: 방향키로 움직이기, 만일 ~에 닿았다면, 효과 (색깔·투명도·지우기), 회전
(function () {
  const TB = {
    start: ['when_run', 'when_key'], flow: ['repeat_forever', 'if_then'], move: ['change_x', 'change_y', 'rotate_by'],
    looks: ['set_costume', 'add_effect', 'erase_effects'], judge: ['touching']
  };
  const EXT = { ...TB, flow: ['wait_secs', 'repeat_forever', 'if_then'], looks: ['set_costume', 'add_effect', 'erase_effects', 'change_size', 'show', 'hide'] };
  const DIRS = [['right', 'change_x', 10, '오른쪽으로 가게 해요.'], ['left', 'change_x', -10, '왼쪽으로 가게 해요.'], ['up', 'change_y', 10, '위로 가게 해요.'], ['down', 'change_y', -10, '아래로 가게 해요.']];

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, add, lock, card, run, stop, final, idea, tops, pill } = g;
    const r = () => obj('robot', 0);
    const IF = n => ['when_run#' + n, 'repeat_forever', '/DO', 'if_then'];
    const keyLog = k => app.runtime.log.some(e => e.type === 'key' && e.key === k);
    // 만일 ~에 닿았다면 묶음 (n번째 시작 블록)
    const touchIf = (n, asset, why) => [
      blk(r, ['when_run#' + n], { n, why }),
      blk(r, ['when_run#' + n, 'repeat_forever']),
      blk(r, IF(n)),
      blk(r, [...IF(n), '=COND', 'touching']),
      drop(r, [...IF(n), '=COND', 'touching'], 'WHAT', () => obj(asset, 0) && obj(asset, 0).id, () => obj(asset, 0) ? obj(asset, 0).name : ASSETS[asset].name)
    ];

    const S = [
      card({ bg: 'bg_wonder', sprites: [['robot', 34, 62, 11], ['gapple', 66, 64, 8], ['carrot', 82, 40, 5, 12]], badge: '오늘 할 일', title: '이상한 나라에 왔어요!',
        text: '로봇이 <b>무엇에 닿느냐</b>에 따라 신기한 일이 일어나요.', ok: '시작!' }),
      add('bg_wonder', 0), lock('bg_wonder', 0), add('robot', 0),
      card({ bg: 'bg_wonder', sprites: [['robot', 50, 60, 12]], badge: '먼저 할 일', title: '화살표로 로봇을 움직여요',
        text: '방향키 <b>← → ↑ ↓</b>를 누르면 로봇이 걸어가게 만들어요.', ok: '알겠어요!' })
    ];
    DIRS.forEach(([k, mv, v, why], di) => {
      if (di === 2) S.push(card({ bg: 'bg_wonder', sprites: [['robot', 50, 60, 12]], badge: '다음에 할 일', title: '위아래로도 걸어가요',
        text: '이번에는 <b>↑ ↓</b> 키도 똑같이 만들어요.' }));
      const has = () => !!g.P(r(), 'when_key?KEY=' + k);
      const fresh = () => tops(r()).find(b => b.type === 'when_key' && (b.fields.KEY === k || b.fields.KEY === 'space'));
      S.push(
        blk(r, ['when_key'], { why, check: () => has() || !!fresh() }),
        drop(r, ['when_key'], 'KEY', k, KEY_NAMES[k], { block: fresh, check: has }),
        blk(r, ['when_key?KEY=' + k, mv])
      );
      if (v !== 10) S.push(num(r, ['when_key?KEY=' + k, mv], 'N', v));
      S.push(blk(r, ['when_key?KEY=' + k, mv, 'set_costume'], { why: '걸을 때 모양이 바뀌어요.' }));
    });
    S.push(
      run(() => `방향키 ${C.KEY('left')} ${C.KEY('right')} ${C.KEY('up')} ${C.KEY('down')}로 로봇을 움직여 봐요.`, () => new Set(app.runtime.log.filter(e => e.type === 'key').map(e => e.key)).size >= 3), stop(),
      card({ bg: 'bg_wonder', sprites: [['robot', 36, 60, 11], ['gapple', 64, 62, 9]], badge: '잘했어요!', title: '황금사과가 나타났어요',
        text: '로봇이 <b>황금사과에 닿으면</b> 색깔이 바뀌게 해요!' }),
      add('gapple', 0, '황금사과를 넣어요.'),
      ...touchIf(1, 'gapple', '황금사과에 닿으면 색깔이 바뀌게 해요.'),
      blk(r, [...IF(1), '/DO', 'add_effect']),
      run(() => '로봇을 움직여서 <b>황금사과</b>에 닿아 봐요.', () => r() && r().effects.color !== 0), stop(),
      card({ bg: 'bg_wonder', sprites: [['robot', 36, 60, 11], ['carrot', 66, 58, 6, 10]], badge: '잘했어요!', title: '이번에는 당근이에요',
        text: '로봇이 <b>당근에 닿으면</b> 점점 투명해지게 해요!' }),
      add('carrot', 0, '당근을 넣어요.'),
      ...touchIf(2, 'carrot', '당근에 닿으면 투명해지게 해요.'),
      blk(r, [...IF(2), '/DO', 'add_effect']),
      drop(r, [...IF(2), '/DO', 'add_effect'], 'EFFECT', 'transparency', '투명도'),
      num(r, [...IF(2), '/DO', 'add_effect'], 'N', 1, { why: '조금씩 흐려져요.' }),
      run(() => '로봇을 움직여서 <b>당근</b>에 닿아 봐요.', () => r() && r().effects.transparency > 0), stop(),
      card({ bg: 'bg_wonder', sprites: [['robot', 50, 60, 11]], badge: '앗, 사라졌어요!', title: '사라진 로봇을 살려요',
        text: '<b>스페이스 키</b>를 누르면 효과가 모두 지워지게 해요.' }),
      blk(r, ['when_key?KEY=space'], { why: '스페이스 키를 누르면 원래대로 돌아와요.', check: () => !!g.P(r(), 'when_key?KEY=space') }),
      blk(r, ['when_key?KEY=space', 'erase_effects']),
      run(() => `당근에 닿아 흐려지면, 당근이 없는 곳에서 ${C.KEY('space')} 키를 눌러요.`, () => keyLog('space')), stop(),
      card({ bg: 'bg_wonder', sprites: [['robot', 36, 60, 11], ['strawberry', 66, 40, 8, 20]], badge: '도전!', title: '딸기에 닿으면 빙글빙글',
        text: '로봇이 <b>딸기에 닿으면</b> 빙글빙글 돌게 해요!' }),
      add('strawberry', 0, '딸기를 넣어요.'),
      ...touchIf(3, 'strawberry', '딸기에 닿으면 빙글빙글 돌게 해요.'),
      blk(r, [...IF(3), '/DO', 'rotate_by']),
      num(r, [...IF(3), '/DO', 'rotate_by'], 'DEG', 3, { why: '천천히 돌아요.' }),
      run(() => '로봇을 움직여서 <b>딸기</b>에 닿아 봐요.', () => r() && r().rotation !== 0), stop(),
      card({ bg: 'bg_wonder', sprites: [['robot', 30, 60, 11, -10], ['gapple', 56, 66, 7], ['carrot', 72, 44, 5, 12], ['strawberry', 84, 66, 6]], badge: '완성!', title: '이상한 나라를 탐험했어요',
        text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('이상한 나라의 엔트리봇', [
        idea('브로콜리 넣기', () => `${C.ADD}로 <b>브로콜리</b>를 넣고, 닿으면 ${pill('change_size')} 블록으로 커지게 해 봐요.`),
        idea('밝기 효과', () => `황금사과의 <b>색깔</b>을 <b>밝기</b>로 바꿔 봐요.`),
        idea('더 빨리 걷기', () => `방향키의 <b>10</b>을 <b>20</b>으로 바꿔 봐요.`),
        idea('거꾸로 돌기', () => `딸기의 <b>3</b>을 <b>-3</b>으로 바꿔 봐요.`),
        idea('내 생각대로', () => `닿으면 또 어떤 신기한 일이 일어나면 좋을까요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    );
    return S;
  }

  window.LESSON = { id: 'lesson3', title: '이상한 나라의 엔트리봇', toolbox: TB, kit: ['bg_wonder', 'robot', 'gapple', 'carrot', 'strawberry', 'broccoli'], steps };
})();
