// 5차시 미로탈출: 방향키, 닿았는가, 장면
(function () {
  const TB = { start: ['when_run', 'when_key', 'start_scene'], flow: ['repeat_forever', 'if_then'], move: ['change_x', 'change_y'], looks: ['set_costume'], judge: ['touching'] };
  const EXT = { ...TB, flow: ['wait_secs', 'repeat_forever', 'if_then'], looks: ['set_costume', 'change_size', 'add_effect'] };
  const DIRS = [['right', 'change_x', 10, '오른쪽으로 가게 해요.'], ['left', 'change_x', -10, '왼쪽으로 가게 해요.'], ['up', 'change_y', 10, '위로 가게 해요.'], ['down', 'change_y', -10, '아래로 가게 해요.']];

  function steps(app) {
    const g = GUIDE(app), { C, obj, blk, num, drop, add, lock, card, run, stop, sceneAdd, final, idea, sid, sceneName, tops } = g;
    const gh = () => obj('ghost', 0);
    const IF = ['when_run', 'repeat_forever', '/DO', 'if_then'], IF2 = [...IF.slice(0, -1), 'if_then', 'if_then'];
    const S = [card({ bg: 'maze', bgc: '#eaf6ff', sprites: [['ghost', 12, 70, 8], ['flag', 88, 66, 7]], badge: '오늘 할 일', title: '미로탈출을 만들어요!', text: '방향키로 유령을 움직여서 벽에 닿지 않고 <b>깃발</b>까지 가요.', ok: '시작!' }),
      add('maze', 0, '미로를 넣어요.'), lock('maze', 0), add('ghost', 0), add('flag', 0),
      card({ bg: 'maze', bgc: '#eaf6ff', sprites: [['ghost', 30, 60, 9], ['flag', 88, 66, 7]], badge: '먼저 할 일', title: '방향키로 유령을 움직여요', text: '방향키 <b>← → ↑ ↓</b>를 누르면 유령이 그쪽으로 가게 만들어요.' })];
    DIRS.forEach(([k, mv, v, why], di) => {
      if (di === 2) S.push(card({ bg: 'maze', bgc: '#eaf6ff', sprites: [['ghost', 40, 56, 10]], badge: '다음에 할 일', title: '위아래로도 움직여요',
        text: '이번에는 <b>↑ ↓</b> 키도 똑같이 만들어요.' }));
      const has = () => !!g.P(gh(), 'when_key?KEY=' + k);
      // 새로 꺼낸 키 블록 (처음엔 '스페이스'로 되어 있다)
      const fresh = () => tops(gh()).find(b => b.type === 'when_key' && (b.fields.KEY === k || b.fields.KEY === 'space'));
      S.push(
        blk(gh, ['when_key'], { why, check: () => has() || !!fresh() }),
        drop(gh, ['when_key'], 'KEY', k, KEY_NAMES[k], { block: fresh, check: has }),
        blk(gh, ['when_key?KEY=' + k, mv])
      );
      if (v !== 10) S.push(num(gh, ['when_key?KEY=' + k, mv], 'N', v));
      if (mv === 'change_x') S.push(blk(gh, ['when_key?KEY=' + k, mv, 'set_costume'], { why: '걸을 때 모양이 바뀌어요.' }));
    });
    S.push(
      run(() => `방향키 ${C.KEY('left')} ${C.KEY('right')} ${C.KEY('up')} ${C.KEY('down')}로 움직여 봐요.`, () => new Set(app.runtime.log.filter(e => e.type === 'key').map(e => e.key)).size >= 3), stop(),
      card({ bg: 'maze', bgc: '#eaf6ff', sprites: [['ghost', 40, 50, 10]], badge: '잘했어요!', title: '유령이 움직여요', text: '이제 <b>벽에 닿으면</b> 게임 오버가 되게 해요!' }),
      sceneAdd(2, '벽에 닿으면 나올 장면을 만들어요.'), add('bg_grave', 1), add('word_over', 1),
      blk(gh, ['when_run'], { why: '미로 벽에 닿으면 게임 오버!' }),
      blk(gh, ['when_run', 'repeat_forever']),
      blk(gh, IF),
      blk(gh, [...IF, '=COND', 'touching']),
      drop(gh, [...IF, '=COND', 'touching'], 'WHAT', () => obj('maze', 0) && obj('maze', 0).id, () => obj('maze', 0) ? obj('maze', 0).name : '미로'),
      blk(gh, [...IF, '/DO', 'start_scene']),
      run(() => '미로 벽에 일부러 닿아 봐요.', () => app.runtime.scene === sid(1)), stop(),
      card({ bg: 'bg_grave', sprites: [['ghost', 50, 58, 12]], badge: '잘했어요!', title: '게임 오버 장면이 나와요', text: '이제 <b>깃발에 닿으면</b> 탈출 성공이 되게 해요!' }),
      sceneAdd(3, '깃발에 닿으면 나올 장면도 만들어요.'), add('bg_win', 2), add('word_win', 2),
      blk(gh, IF2, { where: '만일 <b>아래에</b> 하나 더 붙여요.', why: '깃발에 닿으면 탈출!' }),
      blk(gh, [...IF2, '=COND', 'touching']),
      drop(gh, [...IF2, '=COND', 'touching'], 'WHAT', () => obj('flag', 0) && obj('flag', 0).id, () => obj('flag', 0) ? obj('flag', 0).name : '깃발'),
      blk(gh, [...IF2, '/DO', 'start_scene']),
      drop(gh, [...IF2, '/DO', 'start_scene'], 'SCENE', () => sid(2), () => sceneName(2)),
      run(() => '벽에 닿지 않고 깃발까지 가 봐요!', () => app.runtime.scene === sid(2)), stop(),
      card({ bg: 'bg_win', sprites: [['ghost', 40, 58, 12, -8], ['flag', 62, 56, 9]], badge: '미로탈출 완성!', title: '미로를 탈출했어요', text: '이제 <b>내 생각</b>을 더해서 바꿔 볼까요?', ok: '좋아요!' }),
      final('미로탈출', [
        idea('천천히 걷기', () => `<b>10</b>을 <b>5</b>로 바꿔서 조심조심 걸어 봐요.`),
        idea('미로 색 바꾸기', () => `미로에 ${g.pill('add_effect')} 블록으로 색깔을 바꿔 봐요.`, 'add_effect'),
        idea('함정 만들기', () => `${C.ADD}로 그림을 하나 더 넣고, 닿으면 게임 오버가 되게 해 봐요.`),
        idea('장면 꾸미기', () => `게임 오버 장면과 탈출 장면을 내 마음대로 꾸며 봐요.`),
        idea('내 생각대로', () => `어떤 미로 게임을 만들고 싶나요? <b>마음대로</b> 바꿔 봐요!`)
      ], EXT)
    );
    return S;
  }

  window.LESSON = { id: 'lesson5', title: '미로탈출', toolbox: TB, scenes: true, kit: ['maze', 'ghost', 'flag', 'bg_grave', 'word_over', 'bg_win', 'word_win'], steps };
})();
