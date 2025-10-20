import { getProducts, getCategories, getProductsByCategory, searchProducts } from './dataV2.js';
import { renderProducts, renderCategories } from './viewV2.js';
import { getCart, renderCart, clearCart } from './cartV2.js';

const cartToggle = document.getElementById('cartToggle');
const cartMenu = document.getElementById('cartMenu');
const checkoutBtn = document.getElementById('checkoutBtn');
const thankYouMessage = document.getElementById('thankYouMessage');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');

const searchBar = document.getElementById('searchBar');
const searchBtn = document.getElementById('searchBtn');
const categorySelect = document.getElementById('categorySelect');


cartToggle.addEventListener('click', () => cartMenu.classList.toggle('hidden'));


checkoutBtn.addEventListener('click', async () => {
  const cartItems = getCart();
  if(cartItems.length === 0) return alert('Cart is empty');

  try {
    await fetch('https://dummyjson.com/carts/add', {
      method: 'POST',
      body: JSON.stringify({ products: cartItems }),
      headers: { 'Content-Type': 'application/json' }
    });
  } catch(e) {
    console.warn('Server request failed', e);
  }

  clearCart();
  cartMenu.classList.add('hidden');
  thankYouMessage.classList.remove('hidden');
});


continueShoppingBtn.addEventListener('click', () => {
  thankYouMessage.classList.add('hidden');
});


searchBtn.addEventListener('click', async () => {
  const query = searchBar.value.trim();
  const results = await searchProducts(query);
  renderProducts(results);
});


categorySelect.addEventListener('change', async () => {
  const category = categorySelect.value;
  if(!category) renderProducts(await getProducts());
  else renderProducts(await getProductsByCategory(category));
});


async function initStore() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  renderProducts(products);
  renderCategories(categories);
  renderCart();
}

initStore();
