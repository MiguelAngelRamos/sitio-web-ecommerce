import { getCart, totals } from '../services/cart.js';
import { logout, isLogged, getUser } from '../services/auth.js';

// Navbar mini cart + user state
function updateNavbar(){
  const { count } = totals();
  const counter = document.getElementById('mini-cart-count');
  if(counter) counter.textContent = count;

  const loginBtn = document.getElementById('login-btn');
  const userMenu = document.getElementById('user-menu');
  const userName = document.getElementById('user-name');
  const logoutBtn = document.getElementById('logout-btn');

  if(isLogged()){
    if(loginBtn) loginBtn.classList.add('d-none');
    if(userMenu) userMenu.classList.remove('d-none');
    const u = getUser();
    if(userName && u) userName.textContent = u.firstName || 'Cuenta';
    if(logoutBtn) logoutBtn.onclick = () => logout();
  } else {
    if(loginBtn) loginBtn.classList.remove('d-none');
    if(userMenu) userMenu.classList.add('d-none');
  }
}
document.addEventListener('cart:changed', updateNavbar);
document.addEventListener('DOMContentLoaded', updateNavbar);

// Common UI helpers
export function spinner(){ 
  return `<div class="d-flex justify-content-center my-5">
            <div class="spinner-border" role="status" aria-label="cargando"></div>
          </div>`; 
}

export function productCard(p){
  return `<div class="col-6 col-md-4 col-lg-3">
    <article class="card h-100 card-product">
      <img src="${p.thumbnail}" class="card-img-top" alt="${p.title}">
      <div class="card-body d-flex flex-column">
        <span class="badge text-bg-secondary badge-category align-self-start mb-2">${p.category}</span>
        <h3 class="h6 title">${p.title}</h3>
        <div class="mt-auto d-flex justify-content-between align-items-center">
          <span class="price">$${p.price}</span>
          <a href="product.html?id=${p.id}" class="btn btn-sm btn-primary">Ver</a>
        </div>
      </div>
    </article>
  </div>`;
}

export function alert(type, msg){
  return `<div class="alert alert-${type}" role="alert">${msg}</div>`;
}

export function paginate({ total, limit, skip }, onPage){
  const ul = document.getElementById('pagination');
  if(!ul) return;
  ul.innerHTML='';
  const pages = Math.ceil(total / limit);
  const current = Math.floor(skip / limit) + 1;
  for(let i=1; i<=pages; i++){
    const li = document.createElement('li');
    li.className = 'page-item' + (i===current ? ' active' : '');
    const a = document.createElement('a');
    a.className = 'page-link';
    a.href = '#';
    a.textContent = i;
    a.addEventListener('click', (e)=>{ e.preventDefault(); onPage((i-1)*limit); });
    li.appendChild(a);
    ul.appendChild(li);
  }
}
