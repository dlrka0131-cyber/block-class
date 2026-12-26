// 10차시 뱀게임: 마우스 쪽 바라보기, 이동 방향으로 움직이기, 복제본 몸통, 점수만큼 길어지기
(function () {
  const TB = {
    start: ['when_run', 'start_scene'], flow: ['wait_val', 'repeat_forever', 'if_then', 'create_clone', 'delete_clone', 'when_clone_start'],
    move: ['look_at', 'move_dir', 'move_to_xy'], looks: ['set_costume'], judge: ['touching'], calc: ['random', 'add_op'], data: ['change_score', 'score_value']
  };
  const EXT = { ...TB, looks: ['set_costume', 'add_effect', 'change_size'] };

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, range, zoomOut, add, lock, card, run, stop, sceneAdd, final, idea, sid, dots } = g;
    const sn = () => obj('snake', 0), ap = () => obj('apple2', 0);
    const F = ['when_run', 'repeat_forever', '/DO', 'look_at'], MV = [...F, 'move_dir'];
    const CL = ['when_clone_start', 'set_costume'], WT = [...CL, 'wait_val'];
    const A = ['when_run', 'repeat_forever', '/DO', 'if_then'], AM = [...A, '/DO', 'change_score', 'move_to_xy'];
    const W = ['when_run#2', 'repeat_forever', '/DO', 'if_then'];
    // 팝업 그림용 뱀: 몸통을 촘촘히 겹쳐서 한 줄로 (x·y는 % , n은 몸통 수)
    const chain = (x, y, n, w = 5) => [...Array(n)].map((_, i) => ['snake_2', x + i * 1.5, y + Math.sin(i / 3) * 2.5, w]).concat([['snake', x + n * 1.5 + 1.5, y + Math.sin(n / 3) * 2.5, w + 1.5]]);
    return [
      card({ bg: 'bg_garden', sprites: [...chain(28, 54, 14), ['apple2', 70, 46, 6]], badge: '오늘 할 일', title: '뱀게임을 만들어요!',
        text: '마우스를 따라가는 뱀이 <b>사과</b>를 먹을수록 길어져요.', ok: '시작!' }),
      add('bg_garden', 0), lock('bg_garden', 0), add('snake', 0),
      card({ bg: 'bg_garden', sprites: [['snake', 48, 54, 7]], badge: '먼저 할 일', title: '뱀이 마우스를 따라가요',
        text: '뱀이 <b>마우스 쪽</b>을 바라보면서 계속 움직이게 만들어요.' }),
      blk(sn, ['when_run'], { why: '뱀이 마우스를 따라가게 해요.' }),
      blk(sn, ['when_run', 'repeat_forever']),
      blk(sn, F, { why: '마우스 쪽을 바라봐요.' }),
      blk(sn, MV, { why: '바라보는 쪽으로 움직여요.' }),
      num(sn, MV, 'N', 2, { why: '천천히 기어가요.' }),
      run(() => '마우스를 무대 위에서 움직여 봐요.', () => app.runtime.elapsed() > 3), stop(),
      card({ bg: 'bg_garden', sprites: [['snake', 50, 50, 7, -20]], badge: '잘했어요!', title: '뱀이 움직여요', text: '이제 지나간 자리에 <b>몸통</b>이 남게 해요!' }),
      zoomOut(sn, '코드가 길어질 거예요.'),
      blk(sn, [...MV, 'create_clone'], { why: '지나간 자리에 복제본을 남겨요.' }),
      blk(sn, ['when_clone_start'], { why: '복제본은 몸통이 돼요.' }),
      blk(sn, CL),
      drop(sn, CL, 'COSTUME', 'c1', '뱀 몸통'),
      blk(sn, WT, { why: '몸통이 잠깐 남아 있다가' }),
      blk(sn, [...WT, 'delete_clone'], { why: '사라져요.' }),
      run(() => '몸통이 졸졸 따라와요!', () => app.runtime.elapsed() > 3), stop(),
      card({ bg: 'bg_garden', sprites: [...chain(34, 54, 8), ['apple2', 68, 46, 6]], badge: '잘했어요!', title: '몸통이 따라와요',
        text: '이제 <b>사과</b>를 넣고, 뱀이 먹으면 점수가 올라가게 해요!' }),
      add('apple2', 0, '사과를 넣어요.'),
      blk(ap, ['when_run'], { why: '뱀이 사과를 먹게 해요.' }),
      blk(ap, ['when_run', 'repeat_forever']),
      blk(ap, A),
      blk(ap, [...A, '=COND', 'touching']),
      drop(ap, [...A, '=COND', 'touching'], 'WHAT', () => sn() && sn().id, () => sn() ? sn().name : '뱀'),
      blk(ap, [...A, '/DO', 'change_score'], { why: '먹으면 점수가 1 올라가요.' }),
      blk(ap, AM, { why: '먹은 사과는 다른 곳으로 옮겨요.' }),
      blk(ap, [...AM, '=X', 'random'], { where: '<b>x</b> 빈칸에 넣어요.' }),
      range(ap, [...AM, '=X', 'random'], -200, 200),
      blk(ap, [...AM, '=Y', 'random'], { where: '<b>y</b> 빈칸에 넣어요.' }),
      range(ap, [...AM, '=Y', 'random'], -110, 110),
      run(() => `뱀으로 사과를 먹어요! ${dots(Math.min(3, app.vars.score), 3)}`, () => app.vars.score >= 3), stop(),
      card({ bg: 'bg_garden', sprites: [...chain(36, 54, 4), ['apple2', 60, 50, 6]], badge: '잘했어요!', title: '사과를 먹었어요', text: '이제 사과를 먹을수록 뱀이 <b>길어지게</b> 해요!' }),
      blk(sn, [...WT, '=SEC', 'add_op'], { where: '<b>1</b> 자리에 넣어요.', why: '몸통이 남아 있는 시간을 바꿔요.' }),
      blk(sn, [...WT, '=SEC', 'add_op', '=A', 'score_value'], { where: '<b>앞 칸</b>에 넣어요.', why: '점수가 오를수록 몸통이 오래 남아요.' }),
      run(() => `사과를 먹을수록 길어져요! ${dots(Math.min(3, app.vars.score), 3)}`, () => app.vars.score >= 3), stop(),
      card({ bg: 'bg_garden', sprites: [...chain(30, 54, 18)], badge: '거의 다 왔어요!', title: '벽에 닿으면 게임 오버',
        text: '뱀이 <b>벽</b>에 닿으면 게임 오버 장면이 나오게 해요.' }),
      sceneAdd(2, '게임 오버 장면을 만들어요.'), add('bg_grave', 1), add('word_over', 1),
      blk(sn, ['when_run#2'], { n: 2, why: '벽에 닿았는지 계속 살펴봐요.' }),
      blk(sn, ['when_run#2', 'repeat_forever']),
      blk(sn, W),
      blk(sn, [...W, '=COND', 'touching']),
      drop(sn, [...W, '=COND', 'touching'], 'WHAT', 'wall', '벽'),
      blk(sn, [...W, '/DO', 'start_scene']),
      run(() => '벽에 일부러 닿아 봐요.', () => app.runtime.scene === sid(1)), stop(),
      card({ bg: 'bg_garden', sprites: [...chain(18, 54, 26), ['apple2', 72, 44, 6]], badge: '뱀게임 완성!', title: '뱀이 쑥쑥 자라요',
        text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('뱀게임', [
        idea('꽃 피하기', () => `${C.ADD}로 <b>하얀 꽃</b>을 넣고, 뱀이 꽃에 닿아도 게임 오버가 되게 해 봐요.`),
        idea('더 빨리 기어가기', () => `뱀의 <b>2</b>를 바꿔 봐요.`),
        idea('더 쑥쑥 길어지기', () => `<b>점수 + 1</b>의 <b>1</b>을 바꿔 봐요.`),
        idea('알록달록 뱀', () => `${g.pill('add_effect')} 블록으로 뱀 색을 바꿔 봐요.`, 'add_effect'),
        idea('내 생각대로', () => `어떤 뱀게임을 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    ];
  }

  window.LESSON = { id: 'lesson10', title: '뱀게임', toolbox: TB, scenes: true, vars: ['score'], cloneWaitScale: 0.1, kit: ['bg_garden', 'snake', 'apple2', 'flower_w', 'bg_grave', 'word_over'], steps };
})();
