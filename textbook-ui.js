const mode = document.querySelector('#reading-theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const theme = mode.value === 'system' ? (systemDark.matches ? 'dark' : 'light') : mode.value;
  document.documentElement.dataset.readingTheme = theme;
  for (const image of document.querySelectorAll('.theme-diagram')) {
    image.dataset.light ||= image.getAttribute('src');
    image.src = theme === 'dark' ? image.dataset.dark : image.dataset.light;
  }
}
try {
  const choice = localStorage.getItem('typology-theme');
  if (choice === 'light' || choice === 'dark') mode.value = choice;
} catch {}
mode.addEventListener('change', () => {
  try { localStorage.setItem('typology-theme', mode.value); } catch {}
  applyTheme();
});
systemDark.addEventListener('change', applyTheme);
applyTheme();

const search = document.querySelector('#reading-search');
if (search) {
  const groups = [
    ['MBTI', 'mbti.html', MBTI.map(type => [type.c, type.c.toLowerCase()])],
    ['エニアグラム', 'enneagram.html', ENN.map(type => ['タイプ ' + type.n, type.n])],
    ['ソシオニクス', 'socionics.html', SOC.map(type => [type.c, type.c.toLowerCase()])]
  ];
  const results = document.querySelector('#reading-results');
  const count = document.querySelector('#reading-count');
  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  function updateSearch() {
    const query = normalize(search.value);
    let total = 0;
    results.innerHTML = groups.map(([name, page, types]) => {
      const matches = types.filter(([label]) => normalize(label).includes(query));
      total += matches.length;
      return matches.length ? '<h3>' + name + '</h3><ul class="reading-links">' +
        matches.map(([label, id]) => '<li><a href="' + page + '#type-' + id + '">' + label + '</a></li>').join('') +
        '</ul>' : '';
    }).join('');
    count.textContent = total ? total + 'タイプ' : '該当するタイプがありません';
  }
  search.addEventListener('input', updateSearch);
  updateSearch();
}

function revealCard() {
  if (!location.hash.startsWith('#type-')) return;
  const id = location.hash.slice(1);
  let target = document.getElementById(id);
  if (!target) {
    for (const group of document.querySelectorAll('#ennFilters, #socFilters')) {
      group.querySelector('[data-f="all"]')?.click();
    }
    target = document.getElementById(id);
  }
  target?.scrollIntoView({behavior:'instant'});
}
window.addEventListener('hashchange', revealCard);
revealCard();

const placements = [...document.querySelectorAll('.chapter-ad[data-publisher][data-slot]')];
const publisher = placements[0]?.dataset.publisher;
if (/^ca-pub-\d+$/.test(publisher)) {
  const tag = document.createElement('script');
  tag.async = true;
  tag.crossOrigin = 'anonymous';
  tag.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + publisher;
  tag.addEventListener('load', () => {
    for (const placement of placements) {
      if (placement.dataset.publisher !== publisher || !/^\d+$/.test(placement.dataset.slot)) continue;
      const unit = document.createElement('ins');
      unit.className = 'adsbygoogle';
      unit.style.display = 'block';
      unit.dataset.adClient = publisher;
      unit.dataset.adSlot = placement.dataset.slot;
      unit.dataset.adFormat = 'auto';
      unit.dataset.fullWidthResponsive = 'true';
      placement.append(unit);
      placement.hidden = false;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  });
  document.head.append(tag);
}

for (const example of document.querySelectorAll('.lens-lab')) {
  const controls = example.querySelector('.lens-switch');
  const choices = [...controls.querySelectorAll('button')];
  const answers = [...example.querySelectorAll('.lens-answer')];
  function selectLens(lens) {
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(choice.dataset.lens === lens));
    }
    for (const answer of answers) answer.hidden = answer.dataset.lens !== lens;
  }
  for (const choice of choices) {
    choice.addEventListener('click', () => selectLens(choice.dataset.lens));
  }
  selectLens(choices[0].dataset.lens);
  controls.hidden = false;
}

const toc = document.querySelector('.toc-drawer');
if (toc) {
  function openToc() {
    if (!toc.open) toc.showModal();
  }
  for (const trigger of document.querySelectorAll('[data-open-toc]')) {
    trigger.addEventListener('click', openToc);
  }
  toc.addEventListener('click', event => {
    if (event.target.closest('a')) toc.close();
    else if (event.target === toc && event.clientX < toc.getBoundingClientRect().left) toc.close();
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === '#contents') openToc();
  });
  if (location.hash === '#contents') openToc();
}
