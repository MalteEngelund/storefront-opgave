import { addToCart } from './cartV2.js';

export function renderProducts(products) {
  const container = document.getElementById("mainContent");
  container.innerHTML = "";

  if (!products || products.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "productCard";
    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <strong>$${product.price}</strong><br>
      <button>Buy Now</button>
    `;
    card.querySelector("button").addEventListener("click", () => addToCart(product));
    container.appendChild(card);
  });
}

export function renderCategories(categories) {
  const select = document.getElementById("categorySelect");
  select.innerHTML = '<option value="">All Categories</option>';

  categories.forEach(cat => {
    const value = cat.slug || cat;
    const label = cat.name || cat;
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  });
}
