const BASE_URL = 'https://dummyjson.com/products';

export async function getProducts() {
  const res = await fetch(BASE_URL);
  const data = await res.json();
  return data.products;
}

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/categories`);
  const data = await res.json();
  return data;
}

export async function getProductsByCategory(category) {
  const res = await fetch(`${BASE_URL}/category/${category}`);
  const data = await res.json();
  return data.products;
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data.products;
}
