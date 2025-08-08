import { apiGet } from '../api/client.js';

export async function getProducts({ q='', category='', limit=12, skip=0 }={}){
  if(q){
    return apiGet('/products/search', { q, limit, skip });
  }
  if(category){
    return apiGet(`/products/category/${encodeURIComponent(category)}`, { limit, skip });
  }
  return apiGet('/products', { limit, skip });
}

export async function getProduct(id){
  return apiGet(`/products/${id}`);
}

export async function getCategories(){
  // DummyJSON categories endpoint
  return apiGet('/products/categories');
}
