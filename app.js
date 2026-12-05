const theme = document.querySelector('#theme');
try {
  const saved = localStorage.getItem('typology-theme');
  if (['light', 'dark'].includes(saved)) theme.value = saved;
} catch {}
document.documentElement.dataset.theme = theme.value;
theme.addEventListener('change', () => {
  document.documentElement.dataset.theme = theme.value;
  try {
    localStorage.setItem('typology-theme', theme.value);
  } catch {}
});

const stacks = {
  ISTJ:'Si Te Fi Ne', ISFJ:'Si Fe Ti Ne', INFJ:'Ni Fe Ti Se', INTJ:'Ni Te Fi Se',
  ISTP:'Ti Se Ni Fe', ISFP:'Fi Se Ni Te', INFP:'Fi Ne Si Te', INTP:'Ti Ne Si Fe',
  ESTP:'Se Ti Fe Ni', ESFP:'Se Fi Te Ni', ENFP:'Ne Fi Te Si', ENTP:'Ne Ti Fe Si',
  ESTJ:'Te Si Ne Fi', ESFJ:'Fe Si Ne Ti', ENFJ:'Fe Ni Se Ti', ENTJ:'Te Ni Se Fi'
};
const stackRoles = ['主機能', '補助機能', '第三機能', '劣等機能'];
if (document.querySelector('#mbti-cards')) document.querySelector('#mbti-cards').innerHTML = Object.entries(stacks).map(([type, stack]) =>
  `<article class="card" id="type-${type.toLowerCase()}"><h4><a href="#type-${type.toLowerCase()}">${type}</a></h4><ol class="stack">${stack.split(' ').map((item, index) =>
    `<li><small>${stackRoles[index]}</small><b>${item}</b></li>`).join('')}</ol></article>`).join('');

const enneagram = [
  ['本能','自分の良心に反すること','正しく誠実でありたい'],
  ['感情','愛情を受けられないこと','愛されたい'],
  ['感情','自分に価値がないこと','価値を認められたい'],
  ['感情','自分らしさや意味を失うこと','自分らしくありたい'],
  ['思考','無力で対処できないこと','理解し、対処できるようになりたい'],
  ['思考','支えや指針を失うこと','安心できる支えがほしい'],
  ['思考','苦痛や制約に閉じ込められること','満たされ、選択肢を持ちたい'],
  ['本能','他者に支配されること','自分のことを自分で決めたい'],
  ['本能','つながりや平穏を失うこと','心の平穏を保ちたい']
];
const socionics = {
  アルファ:'ILE:Ne-Ti SEI:Si-Fe ESE:Fe-Si LII:Ti-Ne',
  ベータ:'EIE:Fe-Ni LSI:Ti-Se SLE:Se-Ti IEI:Ni-Fe',
  ガンマ:'SEE:Se-Fi ILI:Ni-Te LIE:Te-Ni ESI:Fi-Se',
  デルタ:'EII:Fi-Ne LSE:Te-Si IEE:Ne-Fi SLI:Si-Te'
};
if (document.querySelector('#ennea-cards')) document.querySelector('#ennea-cards').innerHTML = enneagram.map(([group, fear, desire], index) =>
  `<article class="card" id="type-${index + 1}" data-group="${group}"><small>${group}センター</small><h4><a href="#type-${index + 1}">タイプ ${index + 1}</a></h4><p><b>怖れ</b>　${fear}</p><p><b>欲求</b>　${desire}</p></article>`).join('');
if (document.querySelector('#socio-cards')) document.querySelector('#socio-cards').innerHTML = Object.entries(socionics).flatMap(([group, entries]) =>
  entries.split(' ').map(entry => {
    const [type, elements] = entry.split(':');
    const [leading, creative] = elements.split('-');
    return `<article class="card" id="type-${type.toLowerCase()}" data-group="${group}"><small>${group}・クアドラ</small><h4><a href="#type-${type.toLowerCase()}">${type}</a></h4><ul class="stack"><li><small>主導</small><b>${leading}</b></li><li><small>創造</small><b>${creative}</b></li></ul></article>`;
  })).join('');

for (const [section, groups] of [
  ['ennea', ['本能', '感情', '思考']],
  ['socio', Object.keys(socionics)]
]) {
  const controls = document.querySelector(`#${section}-filter`);
  if (!controls) continue;
  const cards = document.querySelectorAll(`#${section}-cards > article`);
  for (const group of ['すべて', ...groups]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = group;
    button.setAttribute('aria-pressed', String(group === 'すべて'));
    button.addEventListener('click', () => {
      for (const choice of controls.children) {
        choice.setAttribute('aria-pressed', String(choice === button));
      }
      for (const card of cards) {
        card.hidden = group !== 'すべて' && card.dataset.group !== group;
      }
    });
    controls.append(button);
  }
  window.addEventListener('hashchange', () => {
    const target = Array.from(cards).find(card => '#' + card.id === location.hash);
    if (target?.hidden) {
      controls.firstElementChild.click();
      target.scrollIntoView();
    }
  });
}

const adSpace = document.querySelector('#ads[data-publisher][data-slot]');
if (adSpace && /^ca-pub-\d+$/.test(adSpace.dataset.publisher) && /^\d+$/.test(adSpace.dataset.slot)) {
  const unit = document.createElement('ins');
  unit.className = 'adsbygoogle';
  unit.style.display = 'block';
  unit.dataset.adClient = adSpace.dataset.publisher;
  unit.dataset.adSlot = adSpace.dataset.slot;
  unit.dataset.adFormat = 'auto';
  unit.dataset.fullWidthResponsive = 'true';
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + unit.dataset.adClient;
  script.addEventListener('load', () => {
    adSpace.append(unit);
    adSpace.hidden = false;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  });
  document.head.append(script);
}

const search = document.querySelector('#type-search');
if (search) {
  const categories = [
    ['MBTI', 'mbti.html', Object.keys(stacks).map(type => [type, type.toLowerCase()])],
    ['エニアグラム', 'enneagram.html', enneagram.map((_, i) => ['タイプ ' + (i + 1), i + 1])],
    ['ソシオニクス', 'socionics.html', Object.values(socionics).flatMap(group =>
      group.split(' ').map(entry => {
        const type = entry.split(':')[0];
        return [type, type.toLowerCase()];
      }))]
  ];
  const results = document.querySelector('#type-results');
  const count = document.querySelector('#type-count');
  function renderIndex() {
    const query = search.value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
    let total = 0;
    results.innerHTML = categories.map(([title, page, types]) => {
      const matching = types.filter(([label]) => label.toLowerCase().replace(/\s+/g, '').includes(query));
      total += matching.length;
      if (!matching.length) return '';
      return `<h3>${title}</h3><ul class="type-links">${matching.map(([label, id]) =>
        `<li><a href="${page}#type-${id}">${label}</a></li>`).join('')}</ul>`;
    }).join('');
    count.textContent = total ? total + 'タイプ' : '該当するタイプがありません';
  }
  search.addEventListener('input', renderIndex);
  renderIndex();
}

const initialCard = location.hash.startsWith('#type-') && document.getElementById(location.hash.slice(1));
if (initialCard) initialCard.scrollIntoView();
