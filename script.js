'use strict';

const byId = id => document.getElementById(id);

// Markup in data.js is trusted CV content. Search input is only used for comparisons.
function entry(item, type = '') {
  const row = document.createElement('li');
  row.dataset.type = type;
  const title = item.url
    ? `<a href="${item.url}" target="_blank" rel="noopener">${item.title} <svg aria-hidden="true"><use href="#arrow"/></svg></a>`
    : item.title;
  const venue = item.venue ? `<span class="venue">${item.venue}</span>` : '';
  const status = item.status ? `<span class="status">${item.status}</span>` : '';
  const doi = item.doi ? `<a class="doi" href="https://doi.org/${item.doi}">${item.doi}</a>` : '';
  row.innerHTML = `
    <span class="date">${item.year || 'Working paper'}</span>
    <div>
      <p class="title">${title}</p>
      <p class="meta">${item.authors || item.meta || item.org || ''}</p>
      <p class="details">${venue}${status}${doi}${item.detail || item.task || ''}</p>
    </div>`;
  return row;
}

const papers = [
  ...JOURNAL_ARTICLES.map(item => ({ ...item, type: 'journal' })),
  ...CONFERENCE_PAPERS.map(item => ({ ...item, type: 'conference' })),
  ...WORKING_PAPERS.map(title => ({ title, type: 'working' }))
].sort((a, b) => (b.year || 0) - (a.year || 0));

const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]+/g, '');
const rows = papers.map(item => {
  const row = entry(item, item.type);
  byId('papers').append(row);
  return { row, type: item.type, key: normalize(row.textContent + item.type) };
});

const search = byId('search');
const filters = document.querySelectorAll('[data-filter]');
let filter = 'all';
function filterPapers(next = filter) {
  filter = next;
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === filter));
  const terms = search.value.split(/\s+/).map(normalize);
  let count = 0;
  let hasStar = false;
  for (const { row, key, type } of rows) {
    row.hidden = (filter !== 'all' && type !== filter) || !terms.every(term => key.includes(term));
    if (!row.hidden) {
      count++;
      if (row.textContent.includes('*')) hasStar = true;
    }
  }
  byId('count').textContent = count === 1 ? '1 paper' : count + ' papers';
  byId('empty').hidden = count > 0;
  byId('note').hidden = !hasStar;
}
filters.forEach(button => button.addEventListener('click', () => filterPapers(button.dataset.filter)));
search.addEventListener('input', () => filterPapers());
byId('reset').addEventListener('click', () => {
  search.value = '';
  filterPapers('all');
  search.focus();
});
filterPapers();

for (const [id, items] of Object.entries({
  bookList: BOOKS, projYonsei: PROJECTS_YONSEI, projPersonal: PROJECTS_PERSONAL,
  awardList: AWARDS, teachList: TEACHING, talkList: TALKS
})) {
  items.forEach(item => byId(id).append(entry(item)));
}
for (const line of KNOWHOW) {
  const li = document.createElement('li');
  li.innerHTML = line;
  byId('knowhowList').append(li);
}
byId('year').textContent = new Date().getFullYear();

// Both navigation disclosures close on selection, outside click, focus exit or Escape.
const toggle = byId('toggle');
const more = byId('more');
const bar = document.querySelector('.bar');
const expanded = button => button.getAttribute('aria-expanded') === 'true';
function closeMenus() {
  [toggle, more].forEach(button => button.setAttribute('aria-expanded', 'false'));
}
for (const button of [toggle, more]) {
  button.addEventListener('click', () => button.setAttribute('aria-expanded', !expanded(button)));
}
document.addEventListener('click', event => {
  if (!bar.contains(event.target) || event.target.closest('a')) closeMenus();
});
document.addEventListener('focusin', event => {
  if (!bar.contains(event.target)) closeMenus();
  else if (!event.target.closest('.more')) more.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && (expanded(more) || expanded(toggle))) {
    const opener = expanded(more) ? more : toggle;
    closeMenus();
    opener.focus();
  }
});
matchMedia('(max-width: 760px)').addEventListener('change', closeMenus);

const sections = [...document.querySelectorAll('main > section')];
const links = [...byId('nav').querySelectorAll('a')];
let current;
function highlightSection() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= 110).pop();
  if (!active || active === current) return;
  current = active;
  links.forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();
