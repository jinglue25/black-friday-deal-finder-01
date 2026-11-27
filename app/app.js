'use strict';

const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
const discount = deal => (deal.usual - deal.sale) / deal.usual * 100;
function judgeDeal(deal) {
  const percent = discount(deal);
  if (percent >= 50 || /lowest[ -]ever/i.test(deal.evidence)) return 'NEW LOW';
  if (percent >= 30) return 'STRONG';
  if (percent >= 15) return 'SOLID';
  return 'ROUTINE';
}
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const store = document.querySelector('#store');
const minimum = document.querySelector('#minimum');
const sort = document.querySelector('#sort');
const grid = document.querySelector('#deal-grid');

function populate(select, values) {
  values.sort().forEach(value => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}
populate(category, [...new Set(DEALS.map(deal => deal.category))]);
populate(store, [...new Set(DEALS.map(deal => deal.store))]);
const params = new URLSearchParams(window.location.search);
const views = { headphones: 'Headphones', tvs: 'TVs' };
category.value = views[params.get('view')] || '';
if (['discount', 'price-asc', 'price-desc'].includes(params.get('sort'))) sort.value = params.get('sort');

document.querySelector('#total-deals').textContent = DEALS.length;
document.querySelector('#average-discount').textContent = Math.round(DEALS.reduce((sum, deal) => sum + discount(deal), 0) / DEALS.length) + '%';
document.querySelector('#biggest-saving').textContent = money(Math.max(...DEALS.map(deal => deal.usual - deal.sale)));

const paths = {
  Headphones: '<path d="M7 23v-7a9 9 0 0 1 18 0v7M7 18H5v8h5v-8H7Zm18 0h2v8h-5v-8h3Z"/>',
  TVs: '<rect x="3" y="6" width="26" height="18" rx="2"/><path d="M11 28h10m-5-4v4"/>',
  Laptops: '<path d="M6 22V7h20v15M3 22h26l-2 4H5l-2-4Z"/>',
  Wearables: '<rect x="9" y="9" width="14" height="14" rx="4"/><path d="m12 9 1-6h6l1 6m-8 14 1 6h6l1-6m-4-11v5l3 1"/>',
  default: '<rect x="7" y="4" width="18" height="24" rx="3"/><path d="M12 9h8m-8 5h8m-8 5h5m-2 5h2"/>'
};

function render() {
  const query = search.value.trim().toLowerCase();
  const matches = DEALS.filter(deal => deal.product.toLowerCase().includes(query)
    && (!category.value || deal.category === category.value)
    && (!store.value || deal.store === store.value)
    && discount(deal) >= Number(minimum.value));
  matches.sort((a, b) => {
    const delta = sort.value === 'price-asc' ? a.sale - b.sale : sort.value === 'price-desc' ? b.sale - a.sale : discount(b) - discount(a);
    return delta || a.id - b.id;
  });
  document.querySelector('#result-count').textContent = `${matches.length} ${matches.length === 1 ? 'deal' : 'deals'}`;
  document.querySelector('#empty-state').hidden = matches.length !== 0;
  document.querySelector('#reset').hidden = !query && !category.value && !store.value && minimum.value === '0';
  grid.innerHTML = matches.map(deal => {
    const verdict = judgeDeal(deal);
    return `<article class="deal-card" data-id="${deal.id}">
      <div class="card-top"><span class="category-label">${escapeHTML(deal.category)}</span><span class="discount">−${Math.round(discount(deal))}%</span></div>
      <div class="product-symbol" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${paths[deal.category] || paths.default}</svg></div>
      <div class="store-name">${escapeHTML(deal.store)}</div>
      <h3>${escapeHTML(deal.product)}</h3>
      <div class="price-line"><strong>${money(deal.sale)}</strong><s>${money(deal.usual)}</s></div>
      <div class="saving">You save ${money(deal.usual - deal.sale)}</div>
      <div class="judgment"><span class="verdict ${verdict.toLowerCase().replace(' ', '-')}">${verdict === 'NEW LOW' ? '✦ ' : ''}${verdict}</span>
      <p class="evidence">${escapeHTML(deal.evidence)}</p></div>
      <div class="card-bottom"><p class="checked">Checked ${escapeHTML(deal.checked)}</p>
      <a class="store-link" href="${escapeHTML(deal.link)}" target="_blank" rel="noopener noreferrer">View at ${escapeHTML(deal.store)}<span class="sr-only"> (opens in a new tab)</span></a></div>
    </article>`;
  }).join('');
}
[search, category, store, minimum, sort].forEach(control => control.addEventListener(control === search ? 'input' : 'change', render));
function resetFilters() {
  search.value = ''; category.value = ''; store.value = ''; minimum.value = '0'; sort.value = 'discount'; render();
}
document.querySelector('#reset').addEventListener('click', resetFilters);
document.querySelector('#empty-reset').addEventListener('click', resetFilters);
render();
