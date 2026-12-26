// 8차시 우주전쟁: 네 방향 이동, 복제본 미사일, 무작위로 날아다니는 외계인, 모든 코드 멈추기
(function () {
  const TB = {
    start: ['when_run'], flow: ['wait_secs', 'repeat_forever', 'repeat_until', 'if_then', 'stop_code', 'create_clone', 'delete_clone', 'when_clone_start'],
    move: ['move_xy_secs', 'change_x', 'change_y'], looks: ['set_size'], judge: ['touching', 'key_pressed'], calc: ['random']
  };
  const EXT = { ...TB, looks: ['set_size', 'show', 'hide', 'add_effect'] };
  const DIRS = [['right', 'change_x', 5], ['left', 'change_x', -5], ['up', 'change_y', 5], ['down', 'change_y', -5]];

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, range, zoomOut, add, lock, card, run, stop, final, idea } = g;
    const j = () => obj('jet', 0), a = () => obj('alien2', 0);
    const keyLog = k => app.runtime.log.some(e => e.type === 'key' && e.key === k);
    const S = [card({ bg: 'bg_deep', sprites: [['alien2', 62, 30, 11, 8], ['jet', 40, 66, 11]], badge: '오늘 할 일', title: '우주전쟁을 만들어요!', text: '우주선을 움직이고 <b>미사일</b>을 쏘면서 외계인을 피해요.', ok: '시작!' }),
      add('bg_deep', 0), lock('bg_deep', 0), add('jet', 0),
      card({ bg: 'bg_deep', sprites: [['jet', 50, 60, 11]], badge: '먼저 할 일', title: '방향키로 우주선을 움직여요', text: '방향키를 누르고 있으면 우주선이 그쪽으로 <b>날아가게</b> 만들어요.' }),
      blk(j, ['when_run'], { why: '방향키로 우주선을 움직여요.' }),
      blk(j, ['when_run', 'repeat_forever'])];
    const WHY = ['오른쪽으로 가게 해요.', '왼쪽으로 가게 해요.', '위로 가게 해요.', '아래로 가게 해요.'];
    DIRS.forEach(([k, mv, v], i) => {
      const IF = ['when_run', 'repeat_forever', '/DO', ...Array(i + 1).fill('if_then')], ng = i >= 2;
      if (i === 2) S.push(card({ bg: 'bg_deep', sprites: [['jet', 50, 50, 12]], badge: '다음에 할 일', title: '위아래로도 날아요',
        text: '이번에는 <b>↑ ↓</b> 키를 <b>스스로</b> 만들어 봐요.' }));
      S.push(
        blk(j, IF, { ...(i ? { where: '만일 <b>아래에</b> 하나 더 붙여요.' } : {}), why: ng ? '이번에는 <b>스스로</b> 해 봐요.' : WHY[i], noGlow: ng }),
        blk(j, [...IF, '=COND', 'key_pressed'], { noGlow: ng }),
        drop(j, [...IF, '=COND', 'key_pressed'], 'KEY', k, KEY_NAMES[k], { noGlow: ng }),
        blk(j, [...IF, '/DO', mv], { noGlow: ng }),
        num(j, [...IF, '/DO', mv], 'N', v, { noGlow: ng })
      );
    });
    const SH = ['when_run#2', 'repeat_forever', '/DO', 'if_then'];
    const MS = ['when_clone_start', 'set_size', 'repeat_until'];
    const AL = ['when_run', 'repeat_forever', '/DO', 'move_xy_secs'];
    const AC = ['when_clone_start', 'set_size', 'repeat_until'];
    const END = ['when_run#3', 'repeat_forever', '/DO', 'if_then'];
    S.push(
      run(() => `방향키 ${C.KEY('left')} ${C.KEY('right')} ${C.KEY('up')} ${C.KEY('down')}로 날아 봐요.`, () => new Set(app.runtime.log.filter(e => e.type === 'key').map(e => e.key)).size >= 3), stop(),
      card({ bg: 'bg_deep', sprites: [['jet', 50, 56, 12, -10]], badge: '잘했어요!', title: '우주선이 날아다녀요', text: '이제 스페이스 키로 <b>미사일</b>을 쏘게 해요!' }),
      zoomOut(j, '코드가 많아져서 자리가 좁아요.'),
      blk(j, ['when_run#2'], { n: 2, why: '스페이스 키로 미사일을 쏴요.' }),
      blk(j, ['when_run#2', 'repeat_forever']),
      blk(j, SH),
      blk(j, [...SH, '=COND', 'key_pressed']),
      blk(j, [...SH, '/DO', 'create_clone'], { why: '우주선 복제본이 미사일이 돼요.' }),
      blk(j, [...SH, '/DO', 'create_clone', 'wait_secs']),
      num(j, [...SH, '/DO', 'create_clone', 'wait_secs'], 'SEC', 0.3, { why: '미사일이 너무 많이 나가지 않게 잠깐 쉬어요.' }),
      card({ bg: 'bg_deep', sprites: [['jet', 50, 72, 10], ['jet', 50, 40, 4], ['jet', 50, 20, 4]], badge: '다음에 할 일', title: '복제본이 미사일이 돼요', text: '우주선 <b>복제본</b>을 작게 만들어서 위로 쏘아 올려요.' }),
      blk(j, ['when_clone_start'], { why: '복제본은 작은 미사일이 돼요.' }),
      blk(j, ['when_clone_start', 'set_size']),
      num(j, ['when_clone_start', 'set_size'], 'N', 16),
      blk(j, MS, { why: '위쪽 벽에 닿을 때까지 계속 되풀이해요.' }),
      blk(j, [...MS, '=COND', 'touching']),
      drop(j, [...MS, '=COND', 'touching'], 'WHAT', 'wall_up', '위쪽 벽'),
      blk(j, [...MS, '/DO', 'change_y']),
      num(j, [...MS, '/DO', 'change_y'], 'N', 3, { why: '위로 천천히 날아가요.' }),
      blk(j, [...MS, 'delete_clone'], { where: '반복하기 <b>아래에</b> 붙여요.', why: '위쪽 벽에 닿은 미사일은 사라져요.' }),
      run(() => `${C.KEY('space')} 키로 미사일을 쏴 봐요!`, () => app.runtime.log.some(e => e.type === 'clone') && keyLog('space') && app.runtime.elapsed() > 2), stop(),
      card({ bg: 'bg_deep', sprites: [['jet', 50, 70, 10], ['jet', 50, 30, 4]], badge: '잘했어요!', title: '미사일을 쏴요', text: '이제 <b>외계인</b>을 넣고 여기저기 날아다니게 해요!' }),
      add('alien2', 0, '외계인을 넣어요.'),
      blk(a, ['when_run'], { why: '외계인이 여기저기 날아다녀요.' }),
      blk(a, ['when_run', 'repeat_forever']),
      blk(a, AL),
      blk(a, [...AL, '=X', 'random'], { where: '<b>x</b> 빈칸에 넣어요.' }),
      range(a, [...AL, '=X', 'random'], -200, 200),
      blk(a, [...AL, '=Y', 'random'], { where: '<b>y</b> 빈칸에 넣어요.' }),
      range(a, [...AL, '=Y', 'random'], 0, 100),
      blk(a, [...AL, 'create_clone'], { why: '날아다니면서 작은 외계인을 떨어뜨려요.' }),
      card({ bg: 'bg_deep', sprites: [['alien2', 50, 26, 11], ['alien2', 40, 60, 5], ['alien2', 62, 74, 5]], badge: '다음에 할 일', title: '작은 외계인이 떨어져요', text: '외계인 <b>복제본</b>이 작아져서 아래로 떨어지게 해요.' }),
      blk(a, ['when_clone_start']),
      blk(a, ['when_clone_start', 'set_size']),
      num(a, ['when_clone_start', 'set_size'], 'N', 24),
      blk(a, AC, { why: '바닥에 닿을 때까지 계속 되풀이해요.' }),
      blk(a, [...AC, '=COND', 'touching']),
      drop(a, [...AC, '=COND', 'touching'], 'WHAT', 'wall_down', '아래쪽 벽'),
      blk(a, [...AC, '/DO', 'change_y']),
      num(a, [...AC, '/DO', 'change_y'], 'N', -2, { why: '천천히 떨어져요.' }),
      blk(a, [...AC, 'delete_clone'], { where: '반복하기 <b>아래에</b> 붙여요.', why: '바닥에 닿은 외계인은 사라져요.' }),
      card({ bg: 'bg_deep', sprites: [['alien2', 50, 40, 12]], badge: '거의 다 왔어요!', title: '외계인이 날아다녀요', text: '이제 우주선이 외계인에 <b>닿으면</b> 게임이 끝나게 해요!' }),
      zoomOut(j, '코드가 또 많아졌어요. <b>한 번 더</b>', 0.625),
      blk(j, ['when_run#3'], { n: 3, why: '외계인에 닿으면 게임이 끝나요.' }),
      blk(j, ['when_run#3', 'repeat_forever']),
      blk(j, END),
      blk(j, [...END, '=COND', 'touching']),
      drop(j, [...END, '=COND', 'touching'], 'WHAT', () => a() && a().id, () => a() ? a().name : '외계인'),
      blk(j, [...END, '/DO', 'stop_code']),
      run(() => '외계인을 피해서 날아요!', () => app.runtime.elapsed() > 10 || (app.runtime.elapsed() > 1 && !app.runtime.threads.length)), stop(),
      card({ bg: 'bg_deep', sprites: [['jet', 36, 62, 11, -8], ['alien2', 66, 32, 10, 8]], badge: '우주전쟁 완성!', title: '우주 게임이 완성됐어요', text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('우주전쟁', [
        idea('미사일 더 빠르게', () => `미사일의 <b>3</b>을 더 큰 수로 바꿔 봐요.`),
        idea('외계인 더 빠르게', () => `외계인이 <b>날아다니는 2초</b>를 <b>1</b>초로 바꿔 봐요.`),
        idea('외계인 색 바꾸기', () => `외계인 복제본에 ${g.pill('add_effect')} 블록을 붙여 봐요.`, 'add_effect'),
        idea('외계인 더 넣기', () => `${C.ADD}로 외계인을 하나 더 넣고 똑같이 만들어 봐요.`),
        idea('내 생각대로', () => `어떤 우주 게임을 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    );
    return S;
  }

  window.LESSON = { id: 'lesson8', title: '우주전쟁', toolbox: TB, kit: ['bg_deep', 'jet', 'alien2', 'word_end'], steps };
})();
