import { currentData, setCurrentData } from './main.js';




const productURL = 'https://dummyjson.com/products';



  // opdateret så man kan søge efter specifikke kategorier (mulig løsning)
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
  setCurrentData(products);
  console.log(currentData);
}
loadProducts()



// simpleste versioner 
async function getProducts(){
  const response = await fetch('https://dummyjson.com/products');
  const data = await response.json();
  return data.products;
}


// getProducts().then(products => console.log("getProducts", products));


async function getCategories() {
  const response = await fetch('https://dummyjson.com/products/categories');
  const data = await response.json();
  return data;
}

// getCategories().then(categories => console.log("getCategories", categories));





