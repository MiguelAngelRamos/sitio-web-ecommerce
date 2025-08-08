const KEY = 'cart-v1';

export function getCart(){
  try { return JSON.parse(localStorage.getItem(KEY)) ?? []; }
  catch { return []; }
}

export function saveCart(items){
  localStorage.setItem(KEY, JSON.stringify(items));
  document.dispatchEvent(new CustomEvent('cart:changed'));
}

export function addToCart(product, qty=1){
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === product.id);
  if(idx>=0){
    cart[idx].qty += qty;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      qty
    });
  }
  saveCart(cart);
}

export function removeFromCart(id){
  saveCart(getCart().filter(i => i.id !== id));
}

export function setQty(id, qty){
  const cart = getCart().map(i => i.id===id ? {...i, qty: Math.max(1, qty)} : i);
  saveCart(cart);
}

export function clearCart(){ saveCart([]); }

export function totals(){
  const cart = getCart();
  const subtotal = cart.reduce((s,i)=> s + i.price*i.qty, 0);
  const shipping = subtotal > 0 ? 5 : 0;
  const tax = subtotal * 0.19;
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total, count: cart.reduce((s,i)=>s+i.qty,0) };
}
