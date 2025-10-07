import { productCard } from './view.js';

// Main app state
export let currentData = [];
export let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Functions that modify state
export function setCurrentData(data) {
  currentData = data;
}
productCard();
