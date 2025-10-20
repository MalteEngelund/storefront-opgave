import { renderProductCard } from './view.js';
import { fetchProducts } from './api.js';


export let currentData = [];
export let cart = JSON.parse(localStorage.getItem('cart')) || [];


export function setCurrentData(data) {
  currentData = data;
}
renderProductCard();


//test
function clearCart() {
  cart = [];
  localStorage.removeItem('cart');
  console.log('Cart cleared!');
}

const clearCartBtn = document.getElementById('clearCartBtn');
clearCartBtn.addEventListener('click', clearCart);






const searchBar = document.getElementById('searchBar');
const searchBtn = document.getElementById('searchBtn');


export function searchProducts(query) {
  if (!currentData || currentData.length === 0) return [];
  const lowerQuery = query.toLowerCase();
  return currentData.filter(product =>
    product.title.toLowerCase().includes(lowerQuery) ||
    product.description.toLowerCase().includes(lowerQuery)
  );
}


searchBtn.addEventListener('click', () => {
  const query = searchBar.value.trim();
  const results = searchProducts(query);
  renderProductCard(results);
  console.log(results);
});
