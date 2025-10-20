let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartList = document.getElementById('cartList');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

export function addToCart(product) {
  cart.push(product);
  saveCart();
  renderCart();
}

export function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

export function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

export function getCart() {
  return cart;
}

export function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function renderCart() {
  cartList.innerHTML = '';
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartList.innerHTML = '<li>Cart is empty</li>';
  } else {
    cart.forEach((item, idx) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <img src="${item.thumbnail}" alt="${item.title}">
        <span>${item.title} - $${item.price}</span>
        <button data-index="${idx}">❌</button>
      `;
      li.querySelector('button').addEventListener('click', () => removeFromCart(idx));
      cartList.appendChild(li);
    });
  }

  cartTotal.textContent = `Total: $${getCartTotal().toFixed(2)}`;
}


renderCart();
