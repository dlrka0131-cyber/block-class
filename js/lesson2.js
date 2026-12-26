// 2차시 우주여행: 좌표, 초 동안 이동하기, 장면 바꾸기
(function () {
  const TB = { start: ['when_run', 'when_scene_start', 'start_scene'], move: ['move_xy_secs'] };
  const EXT = { start: ['when_run', 'when_scene_start', 'start_scene'], move: ['move_xy_secs'] };

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, add, lock, run, stop, sceneAdd, final, card, sid } = g, pill = g.pill;
    const r1 = () => obj('rocket_up', 0), r2 = () => obj('rocket_up', 1);
    const MV = ['when_run', 'move_xy_secs'], MV2 = ['when_scene_start', 'move_xy_secs'];
    return [
      card({ bg: 'bg_sky', sprites: [['rocket_up', 50, 62, 9]], badge: '오늘 할 일', title: '우주여행을 떠나요!',
        text: '로켓을 하늘 높이 날려서 <b>우주</b>까지 가 볼 거예요.', ok: '시작!' }),
      add('bg_sky', 0), lock('bg_sky', 0), add('rocket_up', 0),
      card({ bg: 'bg_sky', sprites: [['rocket_up', 50, 56, 9]], badge: '먼저 할 일', title: '로켓이 하늘로 날아가요', text: '시작하기를 누르면 로켓이 <b>하늘 위</b>로 날아가게 만들어요.' }),
      blk(r1, ['when_run'], { why: '시작하기를 누르면 로켓이 날아가게 해요.' }),
      blk(r1, MV),
      num(r1, MV, 'Y', 300, { what: '<b>y</b>', why: '300은 화면 <b>위쪽 밖</b>이에요.' }),
      run(() => '로켓이 하늘로 날아가요!', () => r1() && r1().y > 140), stop(),
      card({ bg: 'bg_sky', sprites: [['rocket_up', 56, 22, 8, 8]], badge: '잘했어요!', title: '로켓이 하늘로 날아갔어요',
        text: '이제 로켓이 <b>우주 장면</b>으로 넘어가게 해요!' }),
      blk(r1, [...MV, 'start_scene'], { why: '하늘을 다 날면 다음 장면으로 가게 해요.' }),
      sceneAdd(2, '이제 우주 장면을 만들어요.'),
      add('bg_space', 1), lock('bg_space', 1), add('rocket_up', 1),
      card({ bg: 'bg_space', sprites: [['rocket_up', 50, 66, 9]], badge: '우주에 도착!', title: '장면 2가 생겼어요',
        text: '장면 2의 로켓은 <b>장면이 시작되면</b> 움직이게 해요.' }),
      blk(r2, ['when_scene_start'], { why: '우주 장면이 시작되면 움직이게 해요.' }),
      blk(r2, MV2),
      num(r2, MV2, 'Y', 300, { what: '<b>y</b>' }),
      run(() => app.runtime.scene === sid(1) ? '우주에 도착했어요!' : '로켓을 잘 봐요.', () => app.runtime.scene === sid(1) && r2() && r2().y > 140), stop(),
      card({ bg: 'bg_space', sprites: [['rocket_up', 64, 26, 8, 12], ['alien2', 26, 40, 12, -8]], badge: '우주여행 완성!', title: '하늘에서 우주까지 날아갔어요',
        text: '이제 <b>내 생각</b>대로 여행을 이어 가 볼까요?', ok: '좋아요!' }),
      final('우주여행', [], EXT, {
        msg: () => `<b>우주여행 완성!</b> ${C.PLUS} 버튼으로 장면을 더 추가해서 <b>자유롭게</b> 여행을 이어 가 보세요.`,
        glow: () => app.running ? [] : ['scene:add']
      })
    ];
  }

  window.LESSON = { id: 'lesson2', title: '우주여행', toolbox: TB, scenes: true, kit: ['bg_sky', 'bg_space', 'rocket_up', 'planet', 'alien2', 'ufo'], steps };
})();
