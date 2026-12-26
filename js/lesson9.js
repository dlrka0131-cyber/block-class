// 9차시 할로윈 호박전쟁: 방향키로 비행기, 복제본 호박, 위치로 이동하기, 사탕 쏘기
(function () {
  const TB = {
    start: ['when_run', 'start_scene'], flow: ['wait_secs', 'repeat_forever', 'if_then', 'create_clone', 'delete_clone', 'when_clone_start'],
    move: ['move_to_xy', 'move_to_obj', 'change_x', 'change_y'], looks: ['show', 'hide'], judge: ['touching', 'key_pressed'], calc: ['random']
  };
  const EXT = { ...TB, looks: ['show', 'hide', 'add_effect', 'change_size', 'set_size'] };
  const DIRS = [['right', 'change_x', 5], ['left', 'change_x', -5], ['up', 'change_y', 5], ['down', 'change_y', -5]];

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, range, zoomOut, add, lock, card, run, stop, sceneAdd, final, idea, sid } = g;
    const pl = () => obj('plane', 0), pk = () => obj('pumpkin', 0), cd = () => obj('candy', 0);
    const keyLog = k => app.runtime.log.some(e => e.type === 'key' && e.key === k);
    const nameOf = (o, d) => o ? o.name : d;
    const S = [
      card({ bg: 'bg_night', sprites: [['plane', 30, 52, 15], ['pumpkin', 72, 40, 10], ['candy', 52, 52, 5]], badge: '오늘 할 일', title: '호박전쟁을 만들어요!',
        text: '비행기에서 <b>사탕</b>을 쏴서 날아오는 호박을 막아요.', ok: '시작!' }),
      add('bg_night', 0), lock('bg_night', 0), add('plane', 0),
      card({ bg: 'bg_night', sprites: [['plane', 46, 54, 16]], badge: '먼저 할 일', title: '방향키로 비행기를 움직여요',
        text: '방향키를 누르고 있으면 비행기가 그쪽으로 <b>날아가게</b> 만들어요.' }),
      blk(pl, ['when_run'], { why: '방향키로 비행기를 움직여요.' }),
      blk(pl, ['when_run', 'repeat_forever'])
    ];
    // 세 번째부터는 반짝임 없이 스스로
    DIRS.forEach(([k, mv, v], i) => {
      const IF = ['when_run', 'repeat_forever', '/DO', ...Array(i + 1).fill('if_then')], ng = i >= 2;
      if (i === 2) S.push(card({ bg: 'bg_night', sprites: [['plane', 50, 50, 15]], badge: '다음에 할 일', title: '위아래로도 날아요',
        text: '이번에는 <b>↑ ↓</b> 키를 <b>스스로</b> 만들어 봐요.' }));
      S.push(
        blk(pl, IF, i ? { where: '만일 <b>아래에</b> 하나 더 붙여요.', why: ng ? '이번에는 <b>스스로</b> 해 봐요.' : '', noGlow: ng } : {}),
        blk(pl, [...IF, '=COND', 'key_pressed'], { noGlow: ng }),
        drop(pl, [...IF, '=COND', 'key_pressed'], 'KEY', k, KEY_NAMES[k], { noGlow: ng }),
        blk(pl, [...IF, '/DO', mv], { noGlow: ng }),
        num(pl, [...IF, '/DO', mv], 'N', v, { noGlow: ng })
      );
    });
    const CM = ['when_clone_start', 'show', 'move_to_xy'], CF = [...CM, 'repeat_forever', '/DO', 'change_x'], CIF = [...CF, 'if_then'], CIF2 = [...CIF, 'if_then'];
    const R = ['when_run', 'hide', 'repeat_forever', '/DO', 'create_clone'];
    const CA = ['when_run', 'hide', 'repeat_forever', '/DO', 'move_to_obj'], SH = [...CA, 'if_then'];
    const CC = ['when_clone_start', 'show', 'repeat_forever', '/DO', 'change_x'];
    S.push(
      run(() => `방향키 ${C.KEY('left')} ${C.KEY('right')} ${C.KEY('up')} ${C.KEY('down')}로 날아 봐요.`, () => new Set(app.runtime.log.filter(e => e.type === 'key').map(e => e.key)).size >= 3), stop(),
      card({ bg: 'bg_night', sprites: [['plane', 40, 46, 15, -8]], badge: '잘했어요!', title: '비행기가 날아다녀요', text: '이제 <b>호박</b>이 오른쪽에서 날아오게 해요!' }),
      add('pumpkin', 0, '호박을 넣어요.'),
      blk(pk, ['when_run'], { why: '호박이 계속 날아오게 해요.' }),
      blk(pk, ['when_run', 'hide'], { why: '진짜 호박은 숨어 있어요.' }),
      blk(pk, ['when_run', 'hide', 'repeat_forever']),
      blk(pk, R, { why: '호박 복제본을 만들어요.' }),
      blk(pk, [...R, 'wait_secs']),
      num(pk, [...R, 'wait_secs'], 'SEC', 2, { why: '2초마다 하나씩 나와요.' }),
      card({ bg: 'bg_night', sprites: [['pumpkin', 82, 30, 8], ['pumpkin', 66, 58, 8], ['pumpkin', 46, 40, 8]], badge: '다음에 할 일', title: '복제본 호박이 날아와요',
        text: '호박 <b>복제본</b>이 오른쪽 끝에서 나와 왼쪽으로 날아가게 해요.' }),
      zoomOut(pk, '코드가 길어질 거예요.'),
      blk(pk, ['when_clone_start'], { why: '복제본 호박이 날아오게 해요.' }),
      blk(pk, ['when_clone_start', 'show']),
      blk(pk, CM),
      num(pk, CM, 'X', 230, { what: '<b>x</b>', why: '230은 오른쪽 끝이에요.' }),
      blk(pk, [...CM, '=Y', 'random'], { where: '<b>y</b> 빈칸에 넣어요.', why: '높이는 아무 데나!' }),
      range(pk, [...CM, '=Y', 'random'], -130, 130),
      blk(pk, [...CM, 'repeat_forever']),
      blk(pk, CF),
      num(pk, CF, 'N', -1, { why: '왼쪽으로 천천히 날아가요.' }),
      run(() => '호박이 날아와요!', () => app.runtime.elapsed() > 4), stop(),
      card({ bg: 'bg_night', sprites: [['plane', 34, 52, 13], ['pumpkin', 58, 50, 9]], badge: '거의 다 왔어요!', title: '호박에 닿으면 게임 오버',
        text: '비행기가 호박에 <b>닿으면</b> 게임 오버 장면이 나오게 해요.' }),
      sceneAdd(2, '게임 오버 장면을 만들어요.'), add('bg_grave', 1), add('word_over', 1),
      blk(pk, CIF, { why: '비행기에 닿았는지 살펴봐요.' }),
      blk(pk, [...CIF, '=COND', 'touching']),
      drop(pk, [...CIF, '=COND', 'touching'], 'WHAT', () => pl() && pl().id, () => nameOf(pl(), '비행기')),
      blk(pk, [...CIF, '/DO', 'start_scene']),
      run(() => '호박에 일부러 닿아 봐요.', () => app.runtime.scene === sid(1)), stop(),
      card({ bg: 'bg_grave', sprites: [['pumpkin', 50, 58, 12]], badge: '잘했어요!', title: '게임 오버 장면이 나와요', text: '이제 스페이스 키로 <b>사탕</b>을 쏴서 호박을 막아요!' }),
      add('candy', 0, '사탕을 넣어요.'),
      blk(cd, ['when_run'], { why: '스페이스 키로 사탕을 쏴요.' }),
      blk(cd, ['when_run', 'hide'], { why: '진짜 사탕은 숨어 있어요.' }),
      blk(cd, ['when_run', 'hide', 'repeat_forever']),
      blk(cd, CA, { why: '사탕이 늘 비행기를 따라다녀요.' }),
      drop(cd, CA, 'WHO', () => pl() && pl().id, () => nameOf(pl(), '비행기')),
      blk(cd, SH, { why: '스페이스 키를 눌렀는지 살펴봐요.' }),
      blk(cd, [...SH, '=COND', 'key_pressed']),
      blk(cd, [...SH, '/DO', 'create_clone'], { why: '스페이스 키를 누르면 사탕 복제본을 만들어요.' }),
      blk(cd, [...SH, '/DO', 'create_clone', 'wait_secs']),
      num(cd, [...SH, '/DO', 'create_clone', 'wait_secs'], 'SEC', 0.5, { why: '사탕이 너무 많이 나가지 않게 잠깐 쉬어요.' }),
      card({ bg: 'bg_night', sprites: [['plane', 26, 52, 13], ['candy', 50, 50, 5], ['candy', 70, 50, 5]], badge: '다음에 할 일', title: '복제본 사탕이 날아가요',
        text: '사탕 <b>복제본</b>이 오른쪽으로 쭉 날아가게 해요.' }),
      blk(cd, ['when_clone_start'], { why: '복제본 사탕이 날아가요.' }),
      blk(cd, ['when_clone_start', 'show']),
      blk(cd, ['when_clone_start', 'show', 'repeat_forever']),
      blk(cd, CC),
      num(cd, CC, 'N', 2, { why: '오른쪽으로 날아가요.' }),
      blk(pk, CIF2, { where: '만일 <b>아래에</b> 하나 더 붙여요.', why: '사탕에 맞은 호박은 사라져요.' }),
      blk(pk, [...CIF2, '=COND', 'touching']),
      drop(pk, [...CIF2, '=COND', 'touching'], 'WHAT', () => cd() && cd().id, () => nameOf(cd(), '사탕')),
      blk(pk, [...CIF2, '/DO', 'delete_clone']),
      run(() => `${C.KEY('space')} 키로 사탕을 쏴서 호박을 맞혀요!`, () => keyLog('space') && app.objects.some(o => o.clone && o.asset === 'candy') && app.runtime.elapsed() > 3), stop(),
      card({ bg: 'bg_night', sprites: [['plane', 30, 50, 14, -6], ['candy', 54, 46, 5], ['pumpkin', 76, 46, 9]], badge: '호박전쟁 완성!', title: '호박을 막아 냈어요',
        text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('호박전쟁', [
        idea('박쥐도 날아와요', () => `${C.ADD}로 <b>박쥐</b>를 넣고, 호박처럼 날아오게 해 봐요.`),
        idea('호박 더 빠르게', () => `호박의 <b>-1</b>을 더 작은 수로 바꿔 봐요.`),
        idea('사탕 더 빠르게', () => `사탕의 <b>2</b>를 더 큰 수로 바꿔 봐요.`),
        idea('사탕 더 자주', () => `사탕의 <b>0.5</b>초를 더 작은 수로 바꿔 봐요.`),
        idea('비행기 꾸미기', () => `${g.pill('add_effect')} 블록으로 비행기 색을 바꿔 봐요.`, 'add_effect'),
        idea('내 생각대로', () => `어떤 할로윈 게임을 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    );
    return S;
  }

  window.LESSON = { id: 'lesson9', title: '할로윈 호박전쟁', toolbox: TB, scenes: true, kit: ['bg_night', 'plane', 'pumpkin', 'candy', 'bat', 'bg_grave', 'word_over'], steps };
})();
