const chapterNames = {
  intro:'はじめに', ch0:'3つの物差し', mbti:'MBTI',
  ennea:'エニアグラム', socio:'ソシオニクス', mix:'つなげて読む', appx:'付録'
};
const shareSlides = [];
const viewer = document.createElement('dialog');
viewer.className = 'share-viewer';
viewer.setAttribute('aria-label', 'スクショ用の図解・タイプカード');
viewer.innerHTML = `
  <div class="share-controls">
    <button type="button" data-step="-1">前へ</button>
    <span aria-live="polite"></span>
    <button type="button" data-step="1">次へ</button>
    <button type="button" data-close>閉じる</button>
  </div>
  <div class="share-stage"></div>
  <button class="share-clean" type="button" aria-pressed="false">操作ボタンを隠す</button>`;
document.body.append(viewer);

function makePoster({chapter, title, caption, entries, image, layout}) {
  const card = document.createElement('figure');
  card.className = 'share-poster';
  card.dataset.chapter = chapter;
  if (layout) card.dataset.layout = layout;
  const heading = document.createElement('figcaption');
  const topic = document.createElement('span');
  topic.textContent = chapterNames[chapter];
  const name = document.createElement('strong');
  name.textContent = title;
  heading.append(topic, name);
  card.append(heading);
  if (caption) {
    const text = document.createElement('p');
    text.className = 'share-caption';
    text.textContent = caption;
    card.append(text);
  }
  if (image) {
    const diagram = image.cloneNode(true);
    diagram.loading = 'eager';
    card.append(diagram);
  }
  if (entries) {
    const list = document.createElement('ul');
    for (const entry of entries) {
      const [label, ...rest] = entry.split('｜');
      const row = document.createElement('li');
      const bold = document.createElement('b');
      bold.textContent = label;
      row.append(bold);
      if (rest.length) {
        const description = document.createElement('span');
        const descriptionText = rest.join('｜');
        const sides = layout === 'comparison' ? descriptionText.split(' → ') : [];
        if (sides.length === 2) {
          description.className = 'share-compare';
          for (const side of sides) {
            const cell = document.createElement('span');
            cell.textContent = side;
            description.append(cell);
          }
        } else {
          description.textContent = descriptionText;
        }
        row.append(description);
      }
      list.append(row);
    }
    card.append(list);
  }
  const signature = document.createElement('small');
  signature.className = 'share-signature';
  signature.textContent = '類型の教科書';
  card.append(signature);
  return card;
}

function shareButton() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'share-open';
  button.textContent = 'スクショ用に表示';
  return button;
}

for (const section of document.querySelectorAll('section.chapter')) {
  const chapter = section.id;
  const opening = section.querySelector('.opening-diagram');
  if (opening) {
    const data = {chapter, title:opening.querySelector('figcaption').textContent,
      image:opening.querySelector('img'), caption:opening.querySelector('p').textContent};
    const button = shareButton();
    button.dataset.slide = shareSlides.push(data) - 1;
    opening.append(button);
  }
  section.querySelectorAll('.fig').forEach((figure, index) => {
    const summary = shareDiagrams[chapter]?.[index];
    if (!summary) return;
    const [title, caption, entries] = summary;
    let layout = 'grid';
    if (title.startsWith('チームでの役どころ')) layout = 'matrix';
    if (entries.length === 5) layout = 'pyramid';
    if (title.includes('を比べる') && chapter === 'socio') layout = 'comparison';
    const data = {chapter, title, caption, entries, layout};
    const button = shareButton();
    button.dataset.slide = shareSlides.push(data) - 1;
    const detail = document.createElement('details');
    detail.className = 'share-original';
    const label = document.createElement('summary');
    label.textContent = '元の図解と詳しい説明';
    detail.append(label);
    const preview = makePoster(data);
    figure.before(preview, button, detail);
    detail.append(figure);
  });
}

const typeSlides = [
  ...MBTI.map(type => ({chapter:'mbti', key:type.c.toLowerCase(), title:type.c, caption:type.core,
    entries:type.s.split('-').map((code, index) => code + '｜' + STACK_ROLES[index]), layout:'grid'})),
  ...ENN.map(type => ({chapter:'ennea', key:String(type.n), title:'タイプ ' + type.n,
    caption:type.ctrName, entries:['怖れ｜' + type.fear,'欲求｜' + type.desire,'ふだんの傾向｜' + type.strat], layout:'comparison'})),
  ...SOC.map(type => ({chapter:'socio', key:type.c.toLowerCase(), title:type.c + ' ｜ ' + type.f,
    caption:type.qn + '・クアドラ', entries:modelA(type.lead).map((code, index) =>
      code + '｜' + (index + 1) + ' ' + POS_NAMES[index]), layout:'positions'}))
];
let deck = shareSlides;
let active = 0;
const controls = viewer.querySelector('.share-controls');
const stage = viewer.querySelector('.share-stage');
const cleanButton = viewer.querySelector('.share-clean');

function renderSlide() {
  stage.replaceChildren(makePoster(deck[active]));
  controls.querySelector('span').textContent = (active + 1) + ' / ' + deck.length;
  for (const arrow of controls.querySelectorAll('[data-step]')) {
    const next = active + Number(arrow.dataset.step);
    arrow.disabled = next < 0 || next >= deck.length;
  }
}

function toggleClean(clean) {
  viewer.classList.toggle('share-clean-mode', clean);
  cleanButton.setAttribute('aria-pressed', String(clean));
  cleanButton.textContent = clean ? '操作ボタンを表示' : '操作ボタンを隠す';
}

document.addEventListener('click', event => {
  const button = event.target.closest('.share-open');
  if (!button) return;
  if (button.dataset.slide !== undefined) {
    deck = shareSlides;
    active = Number(button.dataset.slide);
  } else {
    const typeCard = button.closest('.tcard');
    const chapter = typeCard.closest('.chapter').id;
    deck = typeSlides.filter(slide => slide.chapter === chapter);
    active = deck.findIndex(slide => 'type-' + slide.key === typeCard.id);
  }
  if (active < 0) return;
  toggleClean(false);
  renderSlide();
  viewer.showModal();
});

controls.addEventListener('click', event => {
  if (event.target.matches('[data-close]')) viewer.close();
  if (!event.target.matches('[data-step]')) return;
  active += Number(event.target.dataset.step);
  renderSlide();
});
cleanButton.addEventListener('click', () => toggleClean(cleanButton.getAttribute('aria-pressed') === 'false'));
stage.addEventListener('click', () => {
  if (viewer.classList.contains('share-clean-mode')) {
    toggleClean(false);
    cleanButton.focus();
  }
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') controls.querySelector('[data-step="-1"]').click();
  if (event.key === 'ArrowRight') controls.querySelector('[data-step="1"]').click();
  if (event.key === 'Escape' && viewer.classList.contains('share-clean-mode')) {
    event.preventDefault();
    toggleClean(false);
  }
});
