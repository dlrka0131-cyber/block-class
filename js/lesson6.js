// 6차시 점핑곰: 반복으로 점프, 키가 눌러져 있는가, 모양 바꾸기, 복제본 장애물
(function () {
  const TB = {
    start: ['when_run', 'when_key', 'start_scene'], flow: ['wait_secs', 'repeat_basic', 'repeat_forever', 'if_then', 'create_clone', 'when_clone_start'],
    move: ['change_x', 'change_y'], looks: ['show', 'hide', 'set_costume'], judge: ['touching', 'key_pressed']
  };
  const EXT = { ...TB, looks: ['show', 'hide', 'set_costume', 'change_size', 'add_effect'] };

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, add, lock, card, run, stop, sceneAdd, final, idea, sid } = g;
    const b = () => obj('bear', 0), rk = () => obj('rock', 0);
    const J = ['when_key?KEY=space', 'repeat_basic'], J2 = [...J, 'repeat_basic'];
    const IF = ['when_run', 'repeat_forever', '/DO', 'if_then'], IF2 = [...IF, 'if_then'];
    const A = ['when_run#2', 'repeat_forever', '/DO', 'wait_secs'];
    const R = ['when_run', 'hide', 'repeat_forever', '/DO', 'wait_secs'];
    const CF = ['when_clone_start', 'show', 'repeat_forever', '/DO', 'change_x'], CIF = [...CF, 'if_then'];
    const keyLog = k => app.runtime.log.some(e => e.type === 'key' && e.key === k);
    return [
      card({ bg: 'bg_hill', sprites: [['bear', 34, 60, 12], ['rock', 70, 70, 10]], badge: '오늘 할 일', title: '점핑곰을 만들어요!', text: '곰이 <b>점프</b>해서 굴러오는 바위를 피해요.', ok: '시작!' }),
      add('bg_hill', 0), lock('bg_hill', 0), add('bear', 0),
      card({ bg: 'bg_hill', sprites: [['bear', 46, 34, 12]], badge: '먼저 할 일', title: '스페이스 키로 점프해요', text: '스페이스 키를 누르면 곰이 <b>위로 올라갔다가</b> 내려오게 만들어요.' }),
      blk(b, ['when_key'], { why: '스페이스 키를 누르면 점프해요.' }),
      blk(b, J, { why: '같은 일을 여러 번 되풀이해요.' }),
      num(b, J, 'COUNT', 30, { why: '30번 되풀이해요.' }),
      blk(b, [...J, '/DO', 'change_y']),
      num(b, [...J, '/DO', 'change_y'], 'N', 5, { why: '위로 5씩 30번 올라가요.' }),
      blk(b, J2, { where: '반복하기 <b>아래에</b> 하나 더 붙여요.', why: '이제 내려와요.' }),
      num(b, J2, 'COUNT', 30),
      blk(b, [...J2, '/DO', 'change_y']),
      num(b, [...J2, '/DO', 'change_y'], 'N', -5, { why: '아래로 5씩 30번 내려와요.' }),
      run(() => `${C.KEY('space')} 키를 눌러서 점프해 봐요!`, () => keyLog('space') && app.runtime.elapsed() > 1.5), stop(),
      card({ bg: 'bg_hill', sprites: [['bear', 50, 40, 12]], badge: '잘했어요!', title: '곰이 점프해요', text: '이제 방향키로 <b>걸어 다니게</b> 해요!' }),
      blk(b, ['when_run'], { why: '방향키로 걸어 다니게 해요.' }),
      blk(b, ['when_run', 'repeat_forever']),
      blk(b, IF),
      blk(b, [...IF, '=COND', 'key_pressed']),
      drop(b, [...IF, '=COND', 'key_pressed'], 'KEY', 'right', '오른쪽 화살표'),
      blk(b, [...IF, '/DO', 'change_x']),
      num(b, [...IF, '/DO', 'change_x'], 'N', 5),
      blk(b, IF2, { where: '만일 <b>아래에</b> 하나 더 붙여요.' }),
      blk(b, [...IF2, '=COND', 'key_pressed']),
      drop(b, [...IF2, '=COND', 'key_pressed'], 'KEY', 'left', '왼쪽 화살표'),
      blk(b, [...IF2, '/DO', 'change_x']),
      num(b, [...IF2, '/DO', 'change_x'], 'N', -5),
      run(() => `${C.KEY('left')} ${C.KEY('right')} 키를 꾹 눌러서 걸어 봐요.`, () => keyLog('left') && keyLog('right')), stop(),
      card({ bg: 'bg_hill', sprites: [['bear', 40, 62, 12], ['bear_2', 62, 62, 12]], badge: '잘했어요!', title: '곰이 걸어 다녀요', text: '이제 걸을 때 <b>다리가 움직이게</b> 해요!' }),
      blk(b, ['when_run#2'], { n: 2, why: '걸을 때 다리가 움직이게 해요.' }),
      blk(b, ['when_run#2', 'repeat_forever']),
      blk(b, A),
      num(b, A, 'SEC', 0.1, { why: '0.1초마다 바뀌게 해요.' }),
      blk(b, [...A, 'set_costume'], { why: '모양을 자꾸 바꿔서 다리가 움직여요.' }),
      card({ bg: 'bg_hill', sprites: [['bear', 26, 62, 11], ['rock', 74, 70, 11]], badge: '다음에 할 일', title: '바위가 굴러와요', text: '<b>바위</b>를 넣고 곰 쪽으로 계속 굴러오게 해요!' }),
      add('rock', 0, '바위를 넣어요.'),
      blk(rk, ['when_run'], { why: '바위가 계속 굴러오게 해요.' }),
      blk(rk, ['when_run', 'hide'], { why: '진짜 바위는 숨어 있어요.' }),
      blk(rk, ['when_run', 'hide', 'repeat_forever']),
      blk(rk, R),
      num(rk, R, 'SEC', 2),
      blk(rk, [...R, 'create_clone'], { why: '2초마다 바위 복제본을 만들어요.' }),
      card({ bg: 'bg_hill', sprites: [['rock', 30, 70, 9], ['rock', 56, 70, 9], ['rock', 82, 70, 9]], badge: '다음에 할 일', title: '바위 복제본이 굴러와요', text: '진짜 바위는 숨고, <b>복제본</b> 바위가 곰 쪽으로 굴러오게 해요.' }),
      blk(rk, ['when_clone_start'], { why: '복제본 바위가 곰 쪽으로 와요.' }),
      blk(rk, ['when_clone_start', 'show']),
      blk(rk, ['when_clone_start', 'show', 'repeat_forever']),
      blk(rk, CF),
      num(rk, CF, 'N', -2, { why: '왼쪽으로 굴러가요.' }),
      card({ bg: 'bg_hill', sprites: [['bear', 40, 62, 12], ['rock', 58, 70, 10]], badge: '거의 다 왔어요!', title: '바위에 닿으면 게임 오버', text: '바위가 곰에 <b>닿으면</b> 게임 오버 장면이 나오게 해요.' }),
      blk(rk, CIF),
      blk(rk, [...CIF, '=COND', 'touching']),
      drop(rk, [...CIF, '=COND', 'touching'], 'WHAT', () => b() && b().id, () => b() ? b().name : '곰'),
      sceneAdd(2, '곰이 바위에 닿으면 나올 장면을 만들어요.'), add('bg_grave', 1), add('word_over', 1),
      blk(rk, [...CIF, '/DO', 'start_scene']),
      run(() => `${C.KEY('space')} 키로 바위를 뛰어넘어요!`, () => app.runtime.elapsed() > 10 || app.runtime.scene === sid(1)), stop(),
      card({ bg: 'bg_hill', sprites: [['bear', 46, 36, 12, -8], ['rock', 58, 70, 10]], badge: '점핑곰 완성!', title: '바위를 뛰어넘어요', text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('점핑곰', [
        idea('더 높이 뛰기', () => `<b>5</b>를 <b>7</b>로, <b>-5</b>를 <b>-7</b>로 바꿔 봐요.`),
        idea('바위 더 자주', () => `바위의 <b>2</b>초를 <b>1</b>초로 바꿔 봐요.`),
        idea('바위 더 빠르게', () => `바위의 <b>-2</b>를 <b>-4</b>로 바꿔 봐요.`),
        idea('하늘 장애물', () => `${C.ADD}로 새나 구름을 넣고 바위처럼 날아오게 해 봐요.`),
        idea('내 생각대로', () => `어떤 점프 게임을 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    ];
  }

  window.LESSON = { id: 'lesson6', title: '점핑곰', toolbox: TB, scenes: true, kit: ['bg_hill', 'bear', 'rock', 'bg_grave', 'word_over'], steps };
})();
