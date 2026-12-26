// 7차시 펭귄게임: 복제본으로 떨어지는 물고기, 무작위 위치, 점수
(function () {
  const TB = {
    start: ['when_run'], flow: ['wait_secs', 'repeat_forever', 'repeat_until', 'if_then', 'create_clone', 'delete_clone', 'when_clone_start'],
    move: ['move_to_xy', 'change_x', 'change_y'], looks: ['show', 'hide'], judge: ['touching', 'key_pressed'], calc: ['random'], data: ['change_score']
  };
  const EXT = { ...TB, looks: ['show', 'hide', 'set_costume', 'change_size'] };

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, range, zoomOut, add, lock, card, run, stop, final, idea, dots } = g;
    const p = () => obj('penguin', 0), f = () => obj('fish2', 0);
    const IF = ['when_run', 'repeat_forever', '/DO', 'if_then'], IF2 = [...IF, 'if_then'];
    const R = ['when_run', 'hide', 'repeat_forever', '/DO', 'wait_secs'];
    const M = ['when_clone_start', 'show', 'move_to_xy'], U = [...M, 'repeat_until'], UY = [...U, '/DO', 'change_y'], UIF = [...UY, 'if_then'];
    const keyLog = k => app.runtime.log.some(e => e.type === 'key' && e.key === k);
    return [
      card({ bg: 'bg_ice', sprites: [['fish2', 40, 24, 10, 20], ['penguin', 50, 66, 11]], badge: '오늘 할 일', title: '펭귄게임을 만들어요!', text: '하늘에서 떨어지는 <b>물고기</b>를 펭귄이 받아 먹어요.', ok: '시작!' }),
      add('bg_ice', 0), lock('bg_ice', 0), add('penguin', 0), add('fish2', 0),
      card({ bg: 'bg_ice', sprites: [['penguin', 50, 64, 12]], badge: '먼저 할 일', title: '방향키로 펭귄을 움직여요', text: '<b>← →</b> 키를 누르고 있으면 펭귄이 옆으로 걸어가게 만들어요.' }),
      blk(p, ['when_run'], { why: '방향키로 펭귄을 움직여요.' }),
      blk(p, ['when_run', 'repeat_forever']),
      blk(p, IF),
      blk(p, [...IF, '=COND', 'key_pressed']),
      drop(p, [...IF, '=COND', 'key_pressed'], 'KEY', 'right', '오른쪽 화살표'),
      blk(p, [...IF, '/DO', 'change_x']),
      num(p, [...IF, '/DO', 'change_x'], 'N', 5, { why: '옆으로 천천히 걸어요.' }),
      blk(p, IF2, { where: '만일 <b>아래에</b> 하나 더 붙여요.' }),
      blk(p, [...IF2, '=COND', 'key_pressed']),
      drop(p, [...IF2, '=COND', 'key_pressed'], 'KEY', 'left', '왼쪽 화살표'),
      blk(p, [...IF2, '/DO', 'change_x']),
      num(p, [...IF2, '/DO', 'change_x'], 'N', -5),
      run(() => `${C.KEY('left')} ${C.KEY('right')} 키로 움직여 봐요.`, () => keyLog('left') && keyLog('right')), stop(),
      card({ bg: 'bg_ice', sprites: [['penguin', 50, 64, 12]], badge: '잘했어요!', title: '펭귄이 움직여요', text: '이제 하늘에서 <b>물고기</b>가 계속 내려오게 해요!' }),
      blk(f, ['when_run'], { why: '물고기가 하늘에서 계속 내려오게 해요.' }),
      blk(f, ['when_run', 'hide'], { why: '진짜 물고기는 숨어 있어요.' }),
      blk(f, ['when_run', 'hide', 'repeat_forever']),
      blk(f, R),
      blk(f, [...R, 'create_clone'], { why: '1초마다 물고기 복제본을 만들어요.' }),
      card({ bg: 'bg_ice', sprites: [['fish2', 26, 20, 9, 20], ['fish2', 56, 36, 9, 20], ['fish2', 78, 16, 9, 20]], badge: '다음에 할 일', title: '복제본 물고기가 떨어져요', text: '물고기 <b>복제본</b>이 하늘 아무 곳에서 나와 아래로 떨어지게 해요.' }),
      zoomOut(f, '코드가 길어질 거예요.'),
      blk(f, ['when_clone_start'], { why: '복제본 물고기가 떨어지게 해요.' }),
      blk(f, ['when_clone_start', 'show']),
      blk(f, M),
      blk(f, [...M, '=X', 'random'], { where: '<b>x</b> 빈칸에 넣어요.' }),
      range(f, [...M, '=X', 'random'], -220, 220),
      num(f, M, 'Y', 130, { what: '<b>y</b>', why: '하늘 위에서 나와요.' }),
      blk(f, U, { why: '바닥에 닿을 때까지 계속 되풀이해요.' }),
      blk(f, [...U, '=COND', 'touching']),
      drop(f, [...U, '=COND', 'touching'], 'WHAT', 'wall_down', '아래쪽 벽'),
      blk(f, UY),
      num(f, UY, 'N', -1, { why: '천천히 떨어져요.' }),
      blk(f, [...U, 'delete_clone'], { where: '반복하기 <b>아래에</b> 붙여요.', why: '바닥에 닿은 물고기는 지워요.' }),
      run(() => '물고기가 내려와요!', () => app.runtime.elapsed() > 4), stop(),
      card({ bg: 'bg_ice', sprites: [['fish2', 30, 24, 9, 20], ['fish2', 66, 40, 9, 20], ['penguin', 50, 68, 11]], badge: '잘했어요!', title: '물고기가 내려와요', text: '이제 펭귄이 물고기를 <b>먹으면</b> 점수가 올라가게 해요!' }),
      blk(f, UIF, { why: '펭귄이 물고기를 먹게 해요.' }),
      blk(f, [...UIF, '=COND', 'touching']),
      drop(f, [...UIF, '=COND', 'touching'], 'WHAT', () => p() && p().id, () => p() ? p().name : '펭귄'),
      blk(f, [...UIF, '/DO', 'change_score'], { why: '먹으면 점수가 1 올라가요.' }),
      blk(f, [...UIF, '/DO', 'change_score', 'delete_clone'], { why: '먹은 물고기는 사라져요.' }),
      run(() => `물고기를 받아요! ${dots(Math.min(5, app.vars.score), 5)}`, () => app.vars.score >= 5), stop(),
      card({ bg: 'bg_ice', sprites: [['penguin_2', 50, 64, 12], ['fish2', 50, 30, 9, 20]], badge: '펭귄게임 완성!', title: '물고기를 냠냠 먹었어요', text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('펭귄게임', [
        idea('빈 캔 피하기', () => `${C.ADD}로 <b>빈 캔</b>을 넣고 물고기처럼 만든 다음, 점수를 <b>-1</b>로 바꿔 봐요.`),
        idea('더 빨리 떨어지기', () => `물고기의 <b>-1</b>을 더 작은 수로 바꿔 봐요.`),
        idea('더 자주 나오기', () => `물고기의 <b>1</b>초를 <b>0.5</b>초로 바꿔 봐요.`),
        idea('냠냠 펭귄', () => `물고기를 먹으면 펭귄 ${g.pill('set_costume')} 블록으로 표정이 바뀌게 해 봐요.`, 'set_costume'),
        idea('내 생각대로', () => `어떤 펭귄게임을 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    ];
  }

  window.LESSON = { id: 'lesson7', title: '펭귄게임', toolbox: TB, vars: ['score'], kit: ['bg_ice', 'penguin', 'fish2', 'can'], steps };
})();
