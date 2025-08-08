import { getProducts } from '../services/products.js';
import { productCard, spinner } from '../ui/components.js';

const grid = document.getElementById('featured-grid');
async function loadFeatured(){
  grid.innerHTML = spinner();
  const { products } = await getProducts({ limit: 8, skip: 0 });
  grid.innerHTML = products.map(productCard).join('');
}
loadFeatured();
