const chapterNames = {
  intro:'はじめに', ch0:'3つの物差し', mbti:'MBTI',
  ennea:'エニアグラム', socio:'ソシオニクス', mix:'つなげて読む', appx:'付録'
};
function makePoster({chapter, title, caption, entries, layout}) {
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

for (const section of document.querySelectorAll('section.chapter')) {
  const chapter = section.id;
  section.querySelectorAll('.fig').forEach((figure, index) => {
    const summary = shareDiagrams[chapter]?.[index];
    if (!summary) return;
    const [title, caption, entries] = summary;
    let layout = 'grid';
    if (title.startsWith('チームでの役どころ')) layout = 'matrix';
    if (entries.length === 5) layout = 'pyramid';
    if (title.includes('を比べる') && chapter === 'socio') layout = 'comparison';
    const detail = document.createElement('details');
    detail.className = 'share-original';
    const label = document.createElement('summary');
    label.textContent = '図解を詳しく見る';
    detail.append(label);
    figure.before(makePoster({chapter, title, caption, entries, layout}), detail);
    detail.append(figure);
  });
}
