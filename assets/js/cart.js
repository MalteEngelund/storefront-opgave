import { cart } from './main.js';


export function addToCart(product) {
  cart.push(product);
  console.log(`${product.title} added to cart.`);
  console.log('Current cart:', cart);

  // Save to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
}



