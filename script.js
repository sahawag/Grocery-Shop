// ==== Sample Products ====
const products = [
  { id: 1, name: "Rice", price: 50, emoji: "🍚" },
  { id: 2, name: "Milk", price: 30, emoji: "🥛" },
  { id: 3, name: "Bread", price: 25, emoji: "🍞" },
  { id: 4, name: "Eggs", price: 60, emoji: "🥚" },
  { id: 5, name: "Apple", price: 15, emoji: "🍎" },
  { id: 6, name: "Banana", price: 10, emoji: "🍌" },
  { id: 7, name: "Tomato", price: 12, emoji: "🍅" },
  { id: 8, name: "Potato", price: 20, emoji: "🥔" },
];

// ==== DOM Elements ====
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");
const cartEl = document.getElementById("cart");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const toggleCartBtn = document.getElementById("toggleCart");
const closeCartBtn = document.getElementById("closeCart");
const clearCartBtn = document.getElementById("clearCart");
const checkoutBtn = document.getElementById("checkoutBtn");

// ==== Cart Data ====
let cart = [];

// ==== Helpers ====
function rs(n) {
  return `₹${n.toFixed(2)}`;
}

// ==== Render Products ====
function renderProducts(list = products) {
  productGrid.innerHTML = list
    .map(
      (p) => `
    <article class="card">
      <div class="art">${p.emoji}</div>
      <div class="body">
        <div class="title">${p.name}</div>
        <div class="muted">Fresh & in stock</div>
        <div class="price">${rs(p.price)}</div>
        <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </article>
  `
    )
    .join("");
}

// ==== Render Cart ====
function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
    cartCountEl.textContent = 0;
    cartTotalEl.textContent = rs(0);
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="row">
      <div>${item.emoji} ${item.name}</div>
      <div class="qty">
        <button class="iconbtn" onclick="changeQty(${item.id}, -1)">➖</button>
        <span>${item.qty}</span>
        <button class="iconbtn" onclick="changeQty(${item.id}, 1)">➕</button>
      </div>
      <div>${rs(item.price * item.qty)}</div>
      <button class="iconbtn remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `
    )
    .join("");

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  cartTotalEl.textContent = rs(total);
  cartCountEl.textContent = count;
}

// ==== Cart Operations ====
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((i) => i.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  }
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

// ==== Event Listeners ====
toggleCartBtn.addEventListener("click", () => {
  cartEl.classList.toggle("open");
});

closeCartBtn.addEventListener("click", () => {
  cartEl.classList.remove("open");
});

clearCartBtn.addEventListener("click", clearCart);

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("Checkout successful! (Demo only)");
  clearCart();
});

searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(term)
  );
  renderProducts(filtered);
});

// ==== Initialize ====
renderProducts();
renderCart();
