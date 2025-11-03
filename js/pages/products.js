import { getProducts, getCategories } from '../services/products.js';
import { productCard, spinner, paginate } from '../ui/components.js';

const grid = document.getElementById('products-grid');
const form = document.getElementById('filters-form');
const resultsInfo = document.getElementById('results-info');
const selCategory = document.getElementById('category');
const selLimit = document.getElementById('limit');
const search = document.getElementById('search');

let state = { q:'', category:'', limit:12, skip:0 };

async function loadCategories(){
  const cats = await getCategories() || [];

  selCategory.innerHTML =
    '<option value="">Todas</option>' +
    cats.map(c => {
      const value = typeof c === 'string' ? c : (c && (c.slug || c.name) ? (c.slug || c.name) : '');
      const label = typeof c === 'string' ? c : (c && (c.name || c.slug) ? (c.name || c.slug) : '');
      return `<option value="${value}">${label}</option>`;
    }).join('');
}

async function fetchAndRender(){
  grid.innerHTML = spinner();
  const { products, total, skip, limit } = await getProducts(state);
  resultsInfo.textContent = `Mostrando ${products.length} de ${total} resultados`;
  grid.innerHTML = products.map(productCard).join('');
  paginate({ total, limit, skip }, (newSkip)=>{
    state.skip = newSkip;
    fetchAndRender();
  });
}

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  state.q = search.value.trim();
  state.category = selCategory.value;
  state.limit = parseInt(selLimit.value,10) || 12;
  state.skip = 0;
  fetchAndRender();
});

(async function init(){
  await loadCategories();
  fetchAndRender();
})();
