// Simple product list
const products = [
  { id: 1, name: "Red Shirt", price: 499, image: "https://via.placeholder.com/180x150/ff6666" },
  { id: 2, name: "Blue Jeans", price: 999, image: "https://via.placeholder.com/180x150/6666ff" },
  { id: 3, name: "Running Shoes", price: 1999, image: "https://via.placeholder.com/180x150/00cc66" },
];

// Render products
const productsContainer = document.getElementById("products");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");

let cart = [];

function renderProducts() {
  productsContainer.innerHTML = products.map(p => `
    <div class="product">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  cartItemsContainer.innerHTML = cart
    .map(item => `<p>${item.name} - ₹${item.price}</p>`)
    .join("");

  cartCount.textContent = cart.length;
}

document.getElementById("checkout-btn").onclick = () => {
  alert("Order placed! ");
  cart = [];
  updateCart();
};

renderProducts();
