(function () {
  'use strict';

  const DATA = window.PROMPT_DATA || [];
  const board = document.getElementById('board');
  const foot = board.querySelector('.foot');
  const toast = document.getElementById('toast');

  /* ---------- 작은 도우미 ---------- */
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // 밝은 색(노랑 등) 위에는 검은 글씨, 어두운 색 위에는 흰 글씨
  function onColor(hex) {
    const h = hex.replace('#', '');
    const v = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const [r, g, b] = [0, 2, 4].map(i => parseInt(v.slice(i, i + 2), 16) / 255)
      .map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
    const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return L > 0.4 ? '#111' : '#fff';
  }

  // 사진 칸: 사진이 없거나 못 불러오면 회색 빈 칸으로 남음
  function photo(src, label, fit) {
    const box = el('div', 'ph');
    box.dataset.label = label;
    if (src) {
      const img = new Image();
      img.alt = label;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.style.objectFit = fit;
      img.onerror = () => img.remove();
      img.src = src;
      box.append(img);
    }
    return box;
  }

  /* ---------- 복사 ---------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = el('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.append(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove();
      return ok;
    }
  }

  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1400);
  }

  /* ---------- 프롬프트 칸 ---------- */
  const ICON_COPY = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/></svg>';
  const ICON_DONE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';

  function promptBox(char, text) {
    const box = el('div', 'pbox');
    box.style.setProperty('--c', char.color);
    box.style.setProperty('--on', onColor(char.color));

    const body = el('div', 'pbox-text', text || '');
    body.tabIndex = 0;
    if (!text) body.classList.add('is-empty');

    const btn = el('button', 'pbox-copy');
    btn.innerHTML = ICON_COPY;
    btn.type = 'button';
    btn.setAttribute('aria-label', char.name + ' 프롬프트 전체 복사');
    bindCopy(btn, () => text, char.name + ' 프롬프트 복사 ☆');

    box.append(body, btn);
    return box;
  }

  // 복사 버튼 공통: 누르면 전체 복사 → 잠깐 ✓ 표시
  function bindCopy(btn, getText, doneMsg) {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const text = getText() || '';
      if (!text) return showToast('아직 비어 있어요');
      const ok = await copyText(text);
      if (!ok) return showToast('복사에 실패했어요 ㅍㅅㅍ');
      btn.innerHTML = ICON_DONE;
      btn.classList.add('done');
      showToast(doneMsg);
      setTimeout(() => { btn.innerHTML = ICON_COPY; btn.classList.remove('done'); }, 1200);
    });
  }

  // 캐릭터별 외형 프롬프트 복사 버튼 (대표색)
  function lookButton(c) {
    const b = el('button', 'look-copy');
    b.type = 'button';
    b.innerHTML = ICON_COPY;
    b.title = c.name + ' 외형 프롬프트 복사';
    b.setAttribute('aria-label', c.name + ' 외형 프롬프트 복사');
    b.style.setProperty('--c', c.color);
    b.style.setProperty('--on', onColor(c.color));
    bindCopy(b, () => c.look, c.name + ' 외형 프롬프트 복사 ☆');
    return b;
  }

  // 타이틀 옆에 2개 (모바일·PC 공통, 큰 사진 오른쪽 끝에 맞춤)
  function lookButtons(pair) {
    const wrap = el('span', 'look-btns');
    pair.chars.forEach(c => wrap.append(lookButton(c)));
    return wrap;
  }

  function fillPrompts(target, pair, outfit) {
    target.replaceChildren(...pair.chars.map((c, i) => promptBox(c, outfit.prompts[i])));
  }

  /* ---------- 페어 한 칸 ---------- */
  function buildPair(pair) {
    const sec = el('section', 'pair');
    sec.id = pair.id;
    sec.style.setProperty('--team', pair.color);

    // 이름
    const title = el('h2', 'pair-title');
    if (pair.prefix) title.append(el('span', 'prefix', pair.prefix));
    const name = el('span', 'name', pair.title);
    if (pair.titleFont) name.style.fontFamily = pair.titleFont;
    title.append(name);
    if (pair.suffix) title.append(el('span', 'suffix', pair.suffix));
    title.append(lookButtons(pair));

    // PC: 왼쪽 프롬프트 패널
    const panel = el('div', 'panel');

    // 의상 목록 (2개 보이고 나머지는 스크롤)
    const wrap = el('div', 'outfits-wrap');
    const list = el('ul', 'outfits');
    const cards = pair.outfits.map((o, i) => {
      const li = el('li', 'card');
      const face = el('button', 'card-face');
      face.type = 'button';
      face.setAttribute('aria-label', pair.title + ' 의상 ' + (i + 1) + ' 프롬프트 보기');
      face.append(photo(o.img, 'OUTFIT ' + (i + 1), 'contain'));
      face.addEventListener('click', () => select(i === state.sel ? -1 : i));

      const back = el('div', 'card-back');
      const close = el('button', 'card-close', '×');
      close.type = 'button';
      close.setAttribute('aria-label', '사진으로 돌아가기');
      close.addEventListener('click', () => select(-1));
      const boxes = el('div', 'card-boxes');
      back.append(boxes, close);

      li.append(face, back);
      list.append(li);
      return { li, face, boxes };
    });
    wrap.append(list);

    const updateFade = () => {
      wrap.classList.toggle('more-below', list.scrollTop + list.clientHeight < list.scrollHeight - 2);
    };
    list.addEventListener('scroll', () => { updateFade(); placePanel(); }, { passive: true });
    new ResizeObserver(updateFade).observe(list);

    // 장식
    const deco = el('div', 'deco');
    deco.setAttribute('aria-hidden', 'true');
    (pair.deco || []).forEach(d => {
      const s = el('span', null, d.text);
      if (d.color) s.style.color = d.color;
      deco.append(s);
    });

    // 큰 사진
    const main = el('figure', 'main');
    main.append(el('div', 'bar'), photo(pair.main, 'MAIN', 'cover'));

    const barMid = el('div', 'bar bar-mid');
    const barEnd = el('div', 'bar bar-end');
    const note = el('p', 'note', pair.note || '');

    sec.append(title, panel, wrap, deco, main, barMid, barEnd, note);

    /* 선택 상태: PC는 왼쪽 패널에, 모바일은 누른 의상 칸 자리에 프롬프트 표시 */
    const state = { sel: -1 };
    function select(i) {
      state.sel = i;
      cards.forEach((c, k) => {
        const on = k === i;
        c.li.classList.toggle('is-open', on);
        c.face.setAttribute('aria-expanded', String(on));
        if (on) {
          fillPrompts(c.boxes, pair, pair.outfits[k]);
          // 모바일: 펼친 칸이 의상 목록 안에서 보이도록 스크롤
          if (!window.matchMedia('(min-width: 920px)').matches) {
            list.scrollTo({ top: c.li.offsetTop - list.offsetTop, behavior: 'smooth' });
          }
        }
        else c.boxes.replaceChildren();
      });
      if (i < 0) panel.replaceChildren();
      else fillPrompts(panel, pair, pair.outfits[i]);
      placePanel();
      sec.classList.toggle('has-sel', i >= 0);
    }
    // PC: 프롬프트 칸을 누른 의상 카드 옆 같은 높이에 맞춤 (의상 목록을 스크롤해도 따라감)
    function placePanel() {
      if (state.sel < 0) return;
      const li = cards[state.sel].li;
      const max = Math.max(0, list.clientHeight - li.offsetHeight);
      const top = Math.min(max, Math.max(0, li.offsetTop - list.offsetTop - list.scrollTop));
      panel.style.setProperty('--panel-top', top + 'px');
    }
    new ResizeObserver(placePanel).observe(list);

    sec.addEventListener('keydown', (e) => { if (e.key === 'Escape') select(-1); });
    select(-1);

    return sec;
  }

  DATA.forEach(p => board.insertBefore(buildPair(p), foot));

  /* PC: 화면 크기가 달라도 같은 비율로 보이게 페이지 전체를 확대·축소
     기준 화면(가로 1754 × 세로 921)에서 보이는 모습 그대로 유지 */
  const REF_W = 1754, REF_H = 921;
  const desktop = window.matchMedia('(min-width: 920px)');
  function fitBoard() {
    board.style.zoom = desktop.matches
      ? Math.min(window.innerWidth / REF_W, window.innerHeight / REF_H).toFixed(4)
      : '';
  }
  window.addEventListener('resize', fitBoard);
  fitBoard();
})();
