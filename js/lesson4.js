// 4차시 두더지잡기: 무작위 위치, 점수, 초시계
(function () {
  const TB = {
    start: ['when_run', 'when_object_click'], flow: ['wait_secs', 'repeat_forever', 'if_then', 'stop_code'], move: ['move_to_xy'],
    looks: ['set_costume'], judge: ['compare'], calc: ['random', 'timer_value', 'timer_ctl'], data: ['change_score']
  };
  const EXT = { ...TB, looks: ['set_costume', 'change_size', 'add_effect'] };

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, range, zoomOut, card, add, lock, run, stop, final, idea, dots } = g;
    const m = () => obj('mole', 0);
    const F = ['when_run', 'repeat_forever', '/DO', 'move_to_xy'];
    const CL = ['when_object_click', 'change_score'];
    const HIT = [...CL, 'set_costume?COSTUME=c1', 'wait_secs'];
    const T = ['when_run#2', 'timer_ctl', 'repeat_forever', '/DO', 'if_then'];
    return [
      card({ bg: 'bg_meadow', sprites: [['mole', 50, 62, 14]], badge: '오늘 할 일', title: '두더지잡기를 만들어요!', text: '두더지가 <b>여기저기</b> 나타나고, 잡으면 <b>점수</b>가 올라가요.', ok: '시작!' }),
      add('bg_meadow', 0), lock('bg_meadow', 0), add('mole', 0),
      card({ bg: 'bg_meadow', sprites: [['mole', 30, 56, 11], ['mole', 68, 46, 11]], badge: '먼저 할 일', title: '두더지가 여기저기 나타나요', text: '<b>무작위 수</b>로 두더지가 아무 곳에나 뿅 나타나게 만들어요.' }),
      blk(m, ['when_run'], { why: '두더지가 여기저기 나타나게 해요.' }),
      blk(m, ['when_run', 'repeat_forever']),
      blk(m, F),
      blk(m, [...F, '=X', 'random'], { where: '<b>x</b> 빈칸에 넣어요.' }),
      range(m, [...F, '=X', 'random'], -200, 200),
      blk(m, [...F, '=Y', 'random'], { where: '<b>y</b> 빈칸에 넣어요.' }),
      range(m, [...F, '=Y', 'random'], -100, 100),
      blk(m, [...F, 'wait_secs'], { where: '이동하기 <b>아래에</b> 붙여요.', why: '두더지가 1초 동안 머물러요.' }),
      run(() => '두더지가 뿅뿅 나타나요!', () => app.runtime.elapsed() > 3), stop(),
      card({ bg: 'bg_meadow', sprites: [['mole', 30, 60, 12], ['mole', 70, 50, 12]], badge: '잘했어요!', title: '두더지가 뿅뿅 나타나요', text: '이제 두더지를 <b>클릭하면</b> 점수가 올라가게 해요!' }),
      blk(m, ['when_object_click'], { why: '두더지를 잡으면 점수를 올려요.' }),
      blk(m, CL, { why: '잡으면 점수가 1 올라가요.' }),
      blk(m, [...CL, 'set_costume'], { why: '잡히면 아야 얼굴로 바뀌어요.' }),
      drop(m, [...CL, 'set_costume'], 'COSTUME', 'c1', '두더지 아야'),
      blk(m, HIT),
      num(m, HIT, 'SEC', 0.5, { why: '아야 얼굴을 잠깐 보여 줘요.' }),
      blk(m, [...HIT, 'set_costume'], { why: '다시 원래 얼굴로 돌아와요.' }),
      drop(m, [...HIT, 'set_costume'], 'COSTUME', 'c0', '두더지'),
      run(() => `두더지를 클릭해서 잡아요! ${dots(Math.min(3, app.vars.score), 3)}`, () => app.vars.score >= 3), stop(),
      card({ bg: 'bg_meadow', sprites: [['mole_2', 50, 60, 14]], badge: '잘했어요!', title: '두더지를 잡았어요', text: '이제 <b>10초</b>가 지나면 게임이 끝나게 해요!' }),
      zoomOut(m, '코드가 많아져서 자리가 좁아요.'),
      blk(m, ['when_run#2'], { n: 2, why: '10초가 지나면 게임이 끝나게 해요.' }),
      blk(m, ['when_run#2', 'timer_ctl'], { why: '초시계를 켜서 시간을 재요.' }),
      blk(m, ['when_run#2', 'timer_ctl', 'repeat_forever']),
      blk(m, T),
      blk(m, [...T, '=COND', 'compare'], { why: '초시계가 10보다 커졌는지 살펴봐요.' }),
      blk(m, [...T, '=COND', 'compare', '=A', 'timer_value'], { where: '<b>왼쪽</b> 빈칸에 넣어요.', why: '초시계 값을 넣어요.' }),
      num(m, [...T, '=COND', 'compare'], 'B', 10, { why: '초시계가 10보다 크면 끝!' }),
      blk(m, [...T, '/DO', 'timer_ctl']),
      drop(m, [...T, '/DO', 'timer_ctl'], 'ACT', 'stop', '정지하기'),
      blk(m, [...T, '/DO', 'timer_ctl?ACT=stop', 'stop_code']),
      drop(m, [...T, '/DO', 'timer_ctl?ACT=stop', 'stop_code'], 'WHAT', 'other', '자신의 다른', { why: '두더지가 더 나오지 않게 해요.' }),
      run(() => `10초 동안 두더지를 잡아요! 점수 <b>${app.vars.score}</b>`, () => app.runtime.timerVal() >= 10 && !app.runtime.timer.on), stop(),
      card({ bg: 'bg_meadow', sprites: [['mole', 34, 60, 12], ['mole_2', 66, 60, 12]], badge: '두더지잡기 완성!', title: '10초 게임이 완성됐어요', text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('두더지잡기', [
        idea('시간 바꾸기', () => `<b>10</b>초를 <b>20</b>초로 바꿔 봐요.`),
        idea('더 빠르게', () => `두더지가 나오는 <b>1</b>초를 <b>0.7</b>초로 바꿔 봐요.`),
        idea('두더지 더 넣기', () => `${C.ADD}로 두더지를 하나 더 넣고 똑같이 만들어 봐요.`, null),
        idea('크게 작게', () => `잡히면 ${g.pill('change_size')} 블록으로 작아지게 해 봐요.`, 'change_size'),
        idea('내 생각대로', () => `어떤 두더지잡기를 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    ];
  }

  window.LESSON = { id: 'lesson4', title: '두더지잡기', toolbox: TB, vars: ['score', 'timer'], kit: ['bg_meadow', 'mole'], steps };
})();
