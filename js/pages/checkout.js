import { requireAuth, getUser } from '../services/auth.js';
import { totals, getCart, clearCart } from '../services/cart.js';

requireAuth();

const form = document.getElementById('checkout-form');
const summary = document.getElementById('summary');

function renderSummary(){
  const t = totals();
  const items = getCart();
  summary.innerHTML = `
    <ul class="list-group mb-3">
      ${items.map(i => `<li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${i.title} × ${i.qty}</span>
        <strong>$${(i.qty*i.price).toFixed(2)}</strong>
      </li>`).join('')}
      <li class="list-group-item d-flex justify-content-between"><span>Subtotal</span><span>$${t.subtotal.toFixed(2)}</span></li>
      <li class="list-group-item d-flex justify-content-between"><span>Impuestos</span><span>$${t.tax.toFixed(2)}</span></li>
      <li class="list-group-item d-flex justify-content-between"><span>Envío</span><span>$${t.shipping.toFixed(2)}</span></li>
      <li class="list-group-item d-flex justify-content-between"><strong>Total</strong><strong>$${t.total.toFixed(2)}</strong></li>
    </ul>
  `;
}
renderSummary();

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  if(!form.checkValidity()){
    form.classList.add('was-validated');
    return;
  }
  // En un real backend, aquí enviaríamos la orden.
  clearCart();
  alert('Pedido confirmado. ¡Gracias por tu compra!');
  location.href = 'index.html';
});
