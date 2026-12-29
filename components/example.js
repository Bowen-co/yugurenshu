/* 与古人书 · 博闻 | SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const two = n => String(n).padStart(2, '0');
  const pages = all('.scene');
  function show(move) {
    const active = pages.find(p => '#' + p.id === location.hash) || pages[0];
    pages.forEach(p => { p.hidden = p !== active; });
    all('nav a').forEach(a => {
      if (a.hash === '#' + active.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (move) active.querySelector('h1').focus({preventScroll: true});
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', () => show(true));
  show(false);

  const {calendar, slots, sheets, model, position, locate} = SampleBook;
  const dates = get('dates'), paper = get('proof'), word = get('word');
  const cells = [], print = [], days = [];
  let today, sheet, book, picked = false, cursor = 0, custom = false;
  let horizontal = matchMedia('(max-width: 740px)').matches;
  const chooseDay = (day, focus = false) => {
    today = day;
    get('date').textContent = day.iso.replaceAll('-', ' . ');
    const slot = slots[day.month.id];
    get('slot').textContent = '时段' + slot + '　·　第 ' + day.day + ' 日';
    get('before').disabled = !day.i;
    get('after').disabled = day.i === calendar.n - 1;
    days.forEach((btn, i) => {
      btn.tabIndex = i === day.i ? 0 : -1;
      btn.setAttribute('aria-pressed', String(i === day.i));
      btn.classList.toggle('same', +btn.dataset.sheet === day.key);
    });
    if (focus) days[day.i].focus({preventScroll: true});
    if (sheet === sheets[day.key - 1]) return;
    sheet = sheets[day.key - 1];
    get('title').textContent = sheet.title;
    get('edition').textContent = '排字样张　' + two(day.key) + ' / ' + two(sheets.length);
    get('try').replaceChildren(document.createTextNode('试查'));
    for (const value of sheet.tries) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = value;
      btn.onclick = () => { word.value = value; custom = false; search(); };
      get('try').append(btn);
    }
    drawText();
    drawType();
    if (!custom) word.value = sheet.focus;
    search();
  };

  function drawText() {
    const paragraph = get('excerpt');
    paragraph.replaceChildren();
    print.length = 0;
    for (const part of sheet.text.split('……')) {
      if (print.length) {
        const ellipsis = document.createElement('span');
        ellipsis.textContent = '……';
        ellipsis.className = 'omission';
        paragraph.append(ellipsis);
      }
      const p = document.createElement('p');
      for (const letter of part) {
        if (!/[\p{L}\p{N}]/u.test(letter)) { p.append(letter); continue; }
        const mark = document.createElement('span'), index = print.length;
        mark.textContent = letter;
        mark.dataset.letter = index;
        mark.onclick = () => single(index);
        p.append(mark);
        print.push(mark);
      }
      paragraph.append(p);
    }
  }

  function drawType() {
    book = model(sheet, horizontal);
    cells.length = 0;
    paper.replaceChildren();
    paper.classList.toggle('rl', horizontal);
    all('[data-facing]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.facing === 'horizontal') === horizontal)));
    const {w, h} = book.frame;
    for (const [index, ch] of book.chain.entries()) {
      const btn = document.createElement('button');
      const {j, k, x, y} = position(book, index);
      btn.className = 'letter';
      btn.tabIndex = index === cursor ? 0 : -1;
      btn.textContent = ch;
      btn.style.left = (x - .5) / w * 100 + '%';
      btn.style.top = (y - .5) / h * 100 + '%';
      btn.style.width = 100 / w + '%';
      btn.style.height = 100 / h + '%';
      btn.setAttribute('aria-label', '第 ' + (j + 1) + ' 行第 ' + (k + 1) + ' 字，' + ch);
      btn.onclick = e => {
        const rect = paper.getBoundingClientRect();
        const point = e.detail === 0 ? {x, y} :
          {x: (e.clientX - rect.left) / rect.width * w, y: (e.clientY - rect.top) / rect.height * h};
        single(BZLens.frameHit(book, point), true);
      };
      paper.append(btn);
      cells.push(btn);
    }
  }

  function highlight(start, end) {
    picked = start >= 0;
    cursor = Math.max(0, start);
    cells.forEach((btn, i) => {
      const selected = i >= start && i < end;
      btn.setAttribute('aria-pressed', String(selected));
      btn.tabIndex = i === cursor ? 0 : -1;
      print[i].classList.toggle('lit', selected);
    });
    const {j, k} = position(book, cursor);
    const group = BZLens.groups(book, 4, start < 0 ? '' : book.chain.slice(start, end).join(''))
      .find(g => cursor >= g.lo && cursor < g.hi);
    get('at').title = start < 0 ? '' : book.chain.slice(group.lo, group.hi).join('');
    const text = '第 ' + (j + 1) + ' 行　' + '第 ' + (k + 1) + ' 字';
    get('at').textContent = start < 0 ? '未定位' : text + (end - start > 1 ? ' 起' : '');
    get('less').disabled = start < 0 || !start;
    get('more').disabled = start < 0 || cursor === book.n - 1;
    all('#try button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === word.value.trim())));
  }

  function single(index, focus = false) {
    if (!Number.isInteger(index) || index < 0 || index >= book.n) return;
    word.value = '';
    custom = false;
    highlight(index, index + 1);
    if (focus) cells[index].focus({preventScroll: true});
    get('result').textContent = '选中「' + book.chain[index] + '」。方向键可在原行里移动。';
  }

  function search() {
    const term = word.value.trim(), hit = locate(sheet, book, term);
    if (!hit) {
      highlight(-1, -1);
      const q = term.replace(/[^\p{L}\p{N}]/gu, '');
      const flat = book.chain.join(''), across = flat.includes(q) && !sheet.text
        .split('……').some(p => p.replace(/[^\p{L}\p{N}]/gu, '').includes(q));
      get('result').textContent = !q ? '输入词组，或直接点选一个字。' :
        across ? '中间隔着省略号，两段不能接成一句。' :
        [...q].length < 2 ? '查词请输两个以上的字，也可以直接点字。' : '这张样纸里找不到。可换一个试词。';
      return;
    }
    highlight(hit.start, hit.stop);
    const crossing = BZLens.pageAt(book.lines, hit.start) !== BZLens.pageAt(book.lines, hit.stop - 1);
    get('result').textContent = hit.near ? '仅有近句。纸上写的是「' + hit.focus + '」。' :
      !hit.literal ? '按本张异体字对照，找到「' + hit.focus + '」。' :
      crossing ? '跨行找到「' + hit.focus + '」。两行之间没有省略。' :
      '找到「' + hit.focus + '」。读文和原行已同时标出。';
  }

  for (let i = 0, strip; i < calendar.n; ++i) {
    const day = calendar.at(i);
    if (i % 7 === 0) {
      strip = document.createElement('div');
      strip.className = 'strip';
      const month = document.createElement('span');
      month.textContent = +day.iso.slice(5, 7) + ' 月';
      strip.append(month);
      dates.append(strip);
    }
    const btn = document.createElement('button');
    btn.dataset.sheet = day.key;
    btn.textContent = day.iso.slice(-2);
    btn.title = day.iso + '　' + sheets[day.key - 1].title;
    btn.setAttribute('aria-label', btn.title);
    btn.onclick = () => chooseDay(calendar.from(day.iso));
    strip.append(btn);
    days.push(btn);
  }
  dates.onkeydown = e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const i = today.i;
    const target = {ArrowRight: i + 1, ArrowLeft: i - 1, ArrowUp: i - 7,
      ArrowDown: i + 7, Home: 0, End: calendar.n - 1}[e.key];
    if (!Number.isInteger(target)) return;
    e.preventDefault();
    if (target >= 0 && target < calendar.n) chooseDay(calendar.at(target), true);
  };
  paper.onkeydown = e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const target = {ArrowRight: cursor - (horizontal ? 1 : 8), ArrowLeft: cursor + (horizontal ? 1 : 8),
      ArrowUp: cursor - (horizontal ? 8 : 1), ArrowDown: cursor + (horizontal ? 8 : 1),
      Home: 0, End: book.n - 1}[e.key];
    if (!Number.isInteger(target)) return;
    e.preventDefault();
    single(target, true);
  };
  get('lookup').onsubmit = e => { e.preventDefault(); custom = !!word.value.trim(); search(); };
  word.oninput = event => {
    if (event.isComposing) return;
    custom = !!word.value.trim();
    search();
  };
  word.oncompositionend = () => { custom = !!word.value.trim(); search(); };
  get('before').onclick = () => chooseDay(calendar.at(today.i - 1));
  get('after').onclick = () => chooseDay(calendar.at(today.i + 1));
  get('less').onclick = () => single(cursor - 1);
  get('more').onclick = () => single(cursor + 1);
  all('[data-facing]').forEach(b => b.onclick = () => {
    horizontal = b.dataset.facing === 'horizontal';
    drawType();
    if (word.value.trim() || !picked) search();
    else single(cursor);
  });
  chooseDay(calendar.byMonth(-2, 2));

  const rateDefaults = [[3, 5], [2, 4], [5, 8], [4, 6]];
  const picks = sheets.map((s, i) => {
    const label = document.createElement('label'), check = document.createElement('input');
    check.type = 'checkbox';
    check.defaultChecked = i < 2;
    check.value = s.key;
    check.onchange = estimate;
    label.append(check, s.title);
    get('picks').append(label);
    return check;
  });
  const rates = ['定位', '年题', '摘段', '回读'].map((term, index) => {
    const row = document.createElement('div'), name = document.createElement('span');
    name.textContent = term;
    row.className = 'column';
    row.append(name, document.createElement('output'));
    get('rates').append(row);
    return rateDefaults[index].map((value, j) => {
      const input = document.createElement('input');
      input.type = 'number';
      input.inputMode = 'numeric';
      input.min = 0;
      input.max = 999;
      input.defaultValue = value;
      input.required = true;
      input.setAttribute('aria-label', term + (j ? '最多' : '最少') + '分钟');
      input.oninput = estimate;
      row.append(input);
      return input;
    });
  });
  function estimate() {
    const selected = picks.filter(p => p.checked).map(p => p.value);
    const limits = rates.map(r => r.map(n => n.valueAsNumber));
    let invalid = -1;
    rates.forEach(([a, b], i) => {
      const bad = !a.validity.valid || !b.validity.valid || a.valueAsNumber > b.valueAsNumber;
      for (const input of [a, b]) input.setAttribute('aria-invalid', String(bad));
      if (bad && invalid === -1) invalid = i;
    });
    const result = workMinutes(SampleBook.records, SampleBook.uses, selected, invalid < 0 ? limits : rateDefaults);
    all('#rates output').forEach((out, i) => out.textContent = result.units[i]);
    get('selection').textContent = selected.length + ' 张　' + result.letters + ' 字';
    get('cost').textContent = '涉及 ' + result.units[3] + ' 面，回读 ' + result.units[3] + ' 次。';
    get('check').textContent = invalid < 0 ? '' :
      '请检查第 ' + (invalid + 1) + ' 行。填入 0 至 999 的整数，最少分钟不能大于最多分钟。';
    get('total').textContent = invalid < 0 ? (result.minutes[0] === result.minutes[1] ?
      result.minutes[0] : result.minutes.join('–')) + ' 分钟' : '待修正';
  }
  get('resetHours').onclick = () => {
    picks.forEach(p => p.checked = p.defaultChecked);
    rates.flat().forEach(r => r.value = r.defaultValue);
    estimate();
  };
  estimate();
})();

(function(c){
  'use strict';
  const $=s=>document.getElementById(s), track=$('slide'),whole=$('overview');
  const titles=new Map([[c.FIRST,'起点'],[10,'纸角'],[5,'透光'],[1,'前一年'],[0,'公元元年'],[-1,'下一年'],[-5,'穿线'],[-35,'末页'],[c.LAST,'终点']]);
  const band=c.makePaperBand($('rail'),$('ticks'),$('specks'),$('words'),[...titles.keys()],titles,y=>Math.abs(y));
  let y=1,span=20,box=c.timeBox(y,span),cache='',held=null,raf=0;
  const pct=(n,d)=>100*n/d+'%';
  const draw=()=>{
    const width=track.clientWidth,key=[box.first,box.span,width].join('/');
    if(width<=0)return;
    if(key!==cache){band.build(width,box);cache=key}
    band.mode(true,y);
    $('cursor').style.left=pct(box.first-y,span);
    $('needle').style.left=pct(c.FIRST-y,c.ALL-1);
    $('band').style.left=pct(c.FIRST-box.first,c.ALL-1);
    $('band').style.width=pct(span,c.ALL-1);
    $('prev').disabled=y===c.FIRST;
    $('next').disabled=y===c.LAST;
    $('current').textContent=c.displayYear(y);$('span').textContent=c.spanText(box.first,box.last);
    for(const el of [track,whole]) {
      el.setAttribute('aria-valuemin','1');el.setAttribute('aria-valuemax',String(c.ALL));
      el.setAttribute('aria-valuenow',String(1+c.FIRST-y));el.setAttribute('aria-valuetext',c.displayYear(y));
    }
    for(const b of document.querySelectorAll('[data-span]'))b.setAttribute('aria-pressed',String(+b.dataset.span===span));
  };
  const select=(value,center=false)=>{
    y=c.clamp(Math.round(value),c.LAST,c.FIRST);
    box=center?c.timeBox(y,span):c.timeBox(y,span,box.first);draw();
  };
  const release=()=>{
    if(raf)cancelAnimationFrame(raf);
    raf=0;const was=held;held=null;
    if(was?.owner.hasPointerCapture?.(was.id))was.owner.releasePointerCapture(was.id);
  };
  const drag=()=>{
    raf=0;if(!held)return;
    const t=held,dx=t.x-t.start,r=c.clamp((t.x-t.left)/t.width,0,1);
    if(t.caption!=null&&Math.abs(dx)<5)return;
    select(t.first-r*t.span,t.owner===whole);
  };
  for(const el of [track,whole]){
    el.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||held&&!c.replacesStroke(held,e,held.owner))return;
      release();const r=el.getBoundingClientRect();
      held={owner:el,id:e.pointerId,pointer:e.pointerType,pressed:true,left:r.left,width:r.width,start:e.clientX,x:e.clientX,
        caption:e.target.closest('[data-ruler]')?.dataset.ruler,...(el===track?box:c.fullTime)};
      el.setPointerCapture(e.pointerId);el.focus({preventScroll:true});drag();
    };
    el.onpointermove=e=>{
      if(e.pointerId!==held?.id)return;
      if(c.releasedOutside(held,e,el))return release();
      held.x=e.clientX;
      if(!raf)raf=requestAnimationFrame(drag);
    };
    el.onpointerup=e=>{
      if(e.pointerId!==held?.id)return;
      held.x=e.clientX;
      if(held.caption!=null&&Math.abs(held.x-held.start)<5)select(+held.caption);else drag();
      release();
    };
    el.onpointercancel=el.onlostpointercapture=e=>{if(held?.id===e.pointerId)release()};
    el.onkeydown=e=>{
      if(e.target!==el||e.altKey||e.metaKey||e.ctrlKey)return;
      const step=c.pageStep(box),x={ArrowLeft:y+1,ArrowRight:y-1,ArrowUp:y-1,ArrowDown:y+1,
        Home:c.FIRST,End:c.LAST,PageUp:y+step,PageDown:y-step}[e.key];
      if(!Number.isFinite(x))return;
      e.preventDefault();release();select(x,el===whole||Math.abs(x-y)>1);
    };
  }
  // Only keyboard activation comes through click. Pointer contacts commit on pointerup.
  $('words').onclick=e=>{
    const b=e.target.closest('[data-ruler]');
    if(b&&!e.detail)select(+b.dataset.ruler);
  };
  for(const b of document.querySelectorAll('[data-span]'))b.onclick=()=>{release();span=+b.dataset.span;select(y,true)};
  $('prev').onclick=()=>select(y+1);$('next').onclick=()=>select(y-1);
  $('resetYear').onclick=()=>{release();span=20;select(1,true)};
  addEventListener('blur',release);
  new ResizeObserver(()=>{release();cache='';draw()}).observe(track);
  draw();
})(YearPaper);
