import { currentData, setCurrentData } from './main.js';

fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(console.log);


// async version
const productURL = 'https://dummyjson.com/products';


// Fetch the products
/* export async function fetchProducts() {
  try {
    const response = await fetch(productURL);
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error('Fetch error:', error);
  }
} */

  // opdateret så man kan søge efter specifikke kategorier
export async function fetchProducts(category = null) {
  try {
    const url = category
      ? `${productURL}/category/${category}`   // e.g. https://dummyjson.com/products/category/smartphones
      : productURL;                            // default: all products

    const response = await fetch(url);
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
}


// eksempler
/* 
const allProducts = await fetchProducts(); // indsæt hvad der skal søger efter i parantesen
const smartphones = await fetchProducts('smartphones');
const laptops = await fetchProducts('laptops'); 
*/







// opdaterer currentData
async function loadProducts() {
  const products = await fetchProducts();
  setCurrentData(products); // ✅ update via setter
  console.log(currentData);
  
}
loadProducts()






