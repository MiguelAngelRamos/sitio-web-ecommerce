import { getProduct } from '../services/products.js';
import { addToCart } from '../services/cart.js';
import { spinner, alert } from '../ui/components.js';

const wrap = document.getElementById('product-detail');
const params = new URLSearchParams(location.search);
const id = params.get('id');

async function load(){
  wrap.innerHTML = spinner();
  try {
    const p = await getProduct(id);
    wrap.innerHTML = `
      <div class="row g-4">
        <div class="col-md-6">
          <img src="${p.images?.[0] || p.thumbnail}" class="img-fluid rounded" alt="${p.title}">
        </div>
        <div class="col-md-6">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb small">
              <li class="breadcrumb-item"><a href="products.html">Productos</a></li>
              <li class="breadcrumb-item active" aria-current="page">${p.title}</li>
            </ol>
          </nav>
          <h1 class="h3">${p.title}</h1>
          <p class="text-muted">${p.brand ? `<strong>${p.brand}</strong> · ` : ''}${p.category}</p>
          <p>${p.description}</p>
          <p class="fs-4 fw-bold">$${p.price}</p>
          <div class="d-flex gap-2">
            <input type="number" class="form-control" id="qty" value="1" min="1" style="max-width:120px">
            <button class="btn btn-primary" id="add">Agregar al carrito</button>
          </div>
        </div>
      </div>`;

    document.getElementById('add').addEventListener('click', ()=>{
      const qty = parseInt(document.getElementById('qty').value,10) || 1;
      addToCart(p, qty);
      wrap.insertAdjacentHTML('afterbegin', alert('success','Producto agregado al carrito.'));
      setTimeout(()=>{
        document.querySelector('.alert')?.remove();
      }, 2000);
    });
  } catch (e){
    wrap.innerHTML = alert('danger','No se pudo cargar el producto.');
  }
}
load();
