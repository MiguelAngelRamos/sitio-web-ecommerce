import { getCart, setQty, removeFromCart, totals, clearCart } from '../services/cart.js';
import { alert } from '../ui/components.js';

const tableWrap = document.getElementById('cart-table');

function render(){
  const items = getCart();
  if(items.length === 0){
    tableWrap.innerHTML = alert('info','Tu carrito está vacío.');
    return;
  }
  const rows = items.map(i => `
    <tr>
      <td><img src="${i.thumbnail}" alt="${i.title}" width="48" class="rounded me-2">${i.title}</td>
      <td>$${i.price}</td>
      <td style="max-width:120px">
        <input type="number" class="form-control form-control-sm qty" data-id="${i.id}" value="${i.qty}" min="1">
      </td>
      <td class="text-end">$${i.price * i.qty}</td>
      <td class="text-end"><button class="btn btn-sm btn-outline-danger remove" data-id="${i.id}">Quitar</button></td>
    </tr>
  `).join('');
  const t = totals();
  tableWrap.innerHTML = `
    <table class="table align-middle">
      <thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th class="text-end">Subtotal</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot>
        <tr><th colspan="3" class="text-end">Subtotal</th><th class="text-end">$${t.subtotal.toFixed(2)}</th><th></th></tr>
        <tr><th colspan="3" class="text-end">Impuestos (19%)</th><th class="text-end">$${t.tax.toFixed(2)}</th><th></th></tr>
        <tr><th colspan="3" class="text-end">Envío</th><th class="text-end">$${t.shipping.toFixed(2)}</th><th></th></tr>
        <tr><th colspan="3" class="text-end">Total</th><th class="text-end">$${t.total.toFixed(2)}</th><th></th></tr>
      </tfoot>
    </table>
    <div class="d-flex justify-content-between">
      <button class="btn btn-outline-secondary" id="clear">Vaciar</button>
      <a href="checkout.html" class="btn btn-primary">Continuar</a>
    </div>
  `;

  tableWrap.querySelectorAll('.qty').forEach(input => {
    input.addEventListener('change', (e)=>{
      const id = parseInt(e.target.dataset.id,10);
      setQty(id, parseInt(e.target.value,10) || 1);
      render();
    });
  });
  tableWrap.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      const id = parseInt(e.target.dataset.id,10);
      removeFromCart(id);
      render();
    });
  });
  document.getElementById('clear').addEventListener('click', ()=>{
    clearCart();
    render();
  });
}

render();
