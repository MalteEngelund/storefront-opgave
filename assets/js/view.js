import { fetchProducts } from './api.js';
import { addToCart } from './cart.js';
import { currentData } from './main.js';

/* const mainContent = document.getElementById("mainContent");

export async function productCard() {
  const products = await fetchProducts();
  mainContent.innerHTML = "";

  products.forEach((product, idx) => {
    const card = document.createElement("div");
    card.className = "productPreview";
    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h2>${product.title}</h2>
      <h3>${product.description}</h3>
      <button onclick="somethinghere()">Buy Now!</button>
    `;
    mainContent.appendChild(card);
  });
} */

  export async function renderProductCard() {
  const products = await fetchProducts(); // indsæt den fetch jeg ender med at bruge
  const mainContent = document.getElementById("mainContent");
  mainContent.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "productPreview";

    // Add HTML structure
    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h2>${product.title}</h2>
      <p>${product.description}</p>
      <button>Buy Now!</button>
    `;

    
    const buyButton = card.querySelector("button");
    buyButton.addEventListener("click", () => addToCart(product));

    mainContent.appendChild(card);
  });
}
