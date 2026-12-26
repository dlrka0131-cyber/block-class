// 수업 카드 그리기 (학생 목록과 선생님 페이지가 같이 쓴다)
(function () {
  const LOCK = '<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M7 9V6a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  const GO = '<svg viewBox="0 0 20 20"><path d="M7 4l7 6-7 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const art = l => !(l.img && ASSETS[l.img]) ? `<div class="later-art"></div>`
    : `<img src="${ASSETS[l.img].url}" alt=""${l.bgc ? ` style="background:${l.bgc}"` : ''}>` + (l.chars || []).map(([id, x, y, w, r]) => ASSETS[id] ? `<img class="ch" src="${ASSETS[id].url}" alt="" style="left:${x}%;top:${y}%;width:${w}%;--r:${r}deg">` : '').join('');

  // 학생용: 열린 수업만 누를 수 있다
  window.renderCards = function (box, open, teacher) {
    box.innerHTML = GATE.LESSONS.map(l => {
      const isOpen = l.ready && (teacher || (open || []).includes(l.n));
      const state = !l.ready ? (l.later ? '추후 예정' : '준비 중') : isOpen ? '' : '잠김';
      const tag = isOpen ? 'a' : 'div';
      return `<${tag} class="card ${isOpen ? 'open' : 'shut'}" ${isOpen ? `href="${l.page}"` : ''} style="--c:${l.color}">
        <div class="art">${art(l)}${state ? `<div class="veil">${state === '잠김' ? LOCK : ''}<span>${state}</span></div>` : ''}<span class="tag">${l.later ? '다음 수업' : l.n + '차시'}</span></div>
        <div class="info"><div><b${l.title.length > 8 ? ' class="long"' : ''}>${l.title}</b><small>${l.sub}</small></div>${isOpen ? `<span class="go">${GO}</span>` : ''}</div>
      </${tag}>`;
    }).join('');
  };
})();
