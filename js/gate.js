// 수업 목록 + 선생님이 연 수업만 들어갈 수 있게 하는 잠금 (파이어베이스 blockClassSettings/current)
(function () {
  const LESSONS = [
    { n: 1, title: '숨은그림찾기', sub: '클릭했을 때 · 반복하기', page: 'lesson1.html', ready: true, img: 'bg_candy', color: '#ff7eb0' },
    { n: 2, title: '우주여행', sub: '좌표 · 장면 바꾸기', page: 'lesson2.html', ready: true, img: 'bg_sky', color: '#8c6cff', chars: [['rocket_up', 50, 22, 13, -12]] },
    { n: 3, title: '이상한 나라의 엔트리봇', sub: '방향키 · 만일 닿았다면 · 효과', page: 'lesson3.html', ready: true, img: 'bg_wonder', color: '#b07cff', chars: [['robot', 30, 40, 15, -6], ['gapple', 66, 54, 11, 8], ['carrot', 84, 30, 7, 14]] },
    { n: 4, title: '두더지잡기', sub: '무작위 수 · 점수 · 초시계', page: 'lesson4.html', ready: true, img: 'bg_meadow', color: '#4cbf5f', chars: [['mole', 46, 40, 22, 0]] },
    { n: 5, title: '미로탈출', sub: '방향키 · 닿았는가', page: 'lesson5.html', ready: true, img: 'maze', bgc: '#eaf6ff', color: '#22b8a8', chars: [['ghost', 8, 66, 8, 0], ['flag', 86, 64, 7, 0]] },
    { n: 6, title: '점핑곰', sub: '점프 · 복제본', page: 'lesson6.html', ready: true, img: 'bg_hill', color: '#ffa630', chars: [['bear', 24, 40, 17, -6], ['rock', 72, 58, 13, 0]] },
    { n: 7, title: '펭귄게임', sub: '떨어지는 물고기 · 점수', page: 'lesson7.html', ready: true, img: 'bg_ice', color: '#3fa9f5', chars: [['fish2', 58, 12, 13, 20], ['penguin', 40, 50, 16, 0]] },
    { n: 8, title: '우주전쟁', sub: '미사일 · 외계인', page: 'lesson8.html', ready: true, img: 'bg_deep', color: '#ff6b6b', chars: [['alien2', 62, 8, 15, 8], ['jet', 30, 50, 17, -10]] },
    { n: 9, title: '할로윈 호박전쟁', sub: '위치로 이동하기 · 복제본', page: 'lesson9.html', ready: true, img: 'bg_night', color: '#ff8a2a', chars: [['plane', 12, 40, 26, -6], ['candy', 46, 46, 8, 0], ['pumpkin', 66, 34, 17, 6]] },
    { n: 10, title: '뱀게임', sub: '바라보기 · 점수만큼 길어지기', page: 'lesson10.html', ready: true, img: 'bg_garden', color: '#5cb83a', chars: [...[...Array(12)].map((_, i) => ['snake_2', 12 + i * 2.6, 48 + Math.sin(i / 2.5) * 5, 8, 0]), ['snake', 43, 48 + Math.sin(12 / 2.5) * 5 - 1, 10, 0], ['apple2', 68, 36, 11, 0]] }
  ];

  // 잠금 켜기: 파이어베이스 규칙(blockClassSettings)을 넣은 뒤 true로 바꾸면 선생님 페이지로 열고 잠글 수 있다
  const LOCK_ENABLED = false;

  let auth = null, ref = null;
  if (LOCK_ENABLED) try {
    const app = firebase.initializeApp({
      apiKey: 'AIzaSyAhg3BDuDCz-AfRtS87De1hv8gfZgzmCv8', authDomain: 'turtle-coding.firebaseapp.com', projectId: 'turtle-coding',
      storageBucket: 'turtle-coding.firebasestorage.app', messagingSenderId: '198857698614', appId: '1:198857698614:web:d9efa609440752a848d797'
    }, 'block-class');
    auth = app.auth();
    ref = app.firestore().collection('blockClassSettings').doc('current');
  } catch (e) { console.warn('파이어베이스 연결 실패', e); }

  // 잠금 정보를 못 불러오면(인터넷·규칙 문제) 수업이 멈추지 않도록 준비된 수업은 열어 둔다
  const FALLBACK = LESSONS.filter(l => l.ready).map(l => l.n);

  const GATE = {
    LESSONS, LOCK_ENABLED,
    watch(ok) {
      if (!ref) { ok(FALLBACK, true); return; }
      ref.onSnapshot(s => ok((s.exists && s.data().open) || [], false), e => { console.warn('잠금 정보 오류', e); ok(FALLBACK, true); });
    },
    save: open => ref.set({ open, updated: Date.now() }),
    onAuth: cb => auth ? auth.onAuthStateChanged(cb) : cb(null),
    signIn: (n, pw) => auth.signInWithEmailAndPassword(n.trim().toLowerCase().replace(/\s+/g, '_') + '@turtle-coding.local', pw),
    signOut: () => auth && auth.signOut(),

    // 수업 페이지: 잠긴 수업이면 가림막을 띄운다 (선생님으로 로그인한 컴퓨터는 통과)
    guard(n) {
      let open = null, teacher = false;
      const draw = () => {
        const cover = document.getElementById('gateCover') || (() => {
          const d = document.createElement('div'); d.id = 'gateCover'; d.className = 'gate-cover';
          d.innerHTML = `<div class="gate-box"><svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M7 9V6a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>
            <h2>아직 잠긴 수업이에요</h2><p>선생님이 열어 주면 할 수 있어요.</p><a href="index.html">수업 목록으로</a></div>`;
          document.body.appendChild(d); return d;
        })();
        cover.hidden = teacher || (open !== null && open.includes(n));
      };
      const start = () => { draw(); GATE.watch(o => { open = o; draw(); }); GATE.onAuth(u => { teacher = !!u; draw(); }); };
      if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
    }
  };
  window.GATE = GATE;
})();
