const restaurants = [
  { name: "Burger Avenue", cuisine: "Burgers", time: "24 mins", rating: 4.5, price: 180, color: "#ff7849" },
  { name: "Biryani House", cuisine: "Biryani", time: "30 mins", rating: 4.7, price: 220, color: "#ffb347" },
  { name: "Dosa Street", cuisine: "South Indian", time: "18 mins", rating: 4.4, price: 140, color: "#4cc9f0" },
  { name: "Pizza Nation", cuisine: "Pizza", time: "28 mins", rating: 4.6, price: 260, color: "#ff6b6b" },
  { name: "Roll Factory", cuisine: "Rolls", time: "20 mins", rating: 4.3, price: 150, color: "#9d4edd" },
  { name: "Healthy Bowl", cuisine: "Salads", time: "22 mins", rating: 4.8, price: 210, color: "#38b000" },
];

const categories = ["All", "Biryani", "Pizza", "South Indian", "Burgers", "Rolls", "Salads"];

const state = {
  activeCategory: "All",
  query: "",
  cart: [],
};

const chipsEl = document.getElementById("chips");
const restaurantGrid = document.getElementById("restaurantGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const backdrop = document.getElementById("backdrop");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderChips() {
  chipsEl.innerHTML = "";
  categories.forEach((cat) => {
    const chip = document.createElement("button");
    chip.className = `chip ${state.activeCategory === cat ? "active" : ""}`;
    chip.textContent = cat;
    chip.onclick = () => {
      state.activeCategory = cat;
      render();
    };
    chipsEl.appendChild(chip);
  });
}

function filteredRestaurants() {
  return restaurants.filter((r) => {
    const matchCategory = state.activeCategory === "All" || r.cuisine === state.activeCategory;
    const term = state.query.trim().toLowerCase();
    const matchSearch = !term || r.name.toLowerCase().includes(term) || r.cuisine.toLowerCase().includes(term);
    return matchCategory && matchSearch;
  });
}

function addToCart(item) {
  state.cart.push(item);
  renderCart();
}

function renderRestaurants() {
  const items = filteredRestaurants();
  resultCount.textContent = `${items.length} places`;
  restaurantGrid.innerHTML = "";

  items.forEach((r) => {
    const card = document.createElement("article");
    card.className = "restaurant-card";
    card.innerHTML = `
      <div class="restaurant-banner" style="background: linear-gradient(135deg, ${r.color}, #1f2328)">
        ${r.cuisine}
      </div>
      <div>
        <strong>${r.name}</strong>
      </div>
      <div class="meta">
        <span>⭐ ${r.rating}</span>
        <span>${r.time}</span>
      </div>
      <div class="card-actions">
        <strong>₹${r.price} for one</strong>
        <button class="add-btn">ADD +</button>
      </div>
    `;
    card.querySelector(".add-btn").onclick = () => addToCart(r);
    restaurantGrid.appendChild(card);
  });
}

function renderCart() {
  cartCount.textContent = state.cart.length;
  cartItems.innerHTML = "";

  if (!state.cart.length) {
    cartItems.innerHTML = `<p>Your cart is empty. Add something delicious 🍜</p>`;
    cartTotal.textContent = "0";
    return;
  }

  let total = 0;
  state.cart.forEach((item, idx) => {
    total += item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p>₹${item.price}</p>
      </div>
      <button data-id="${idx}">Remove</button>
    `;
    row.querySelector("button").onclick = () => {
      state.cart.splice(idx, 1);
      renderCart();
    };
    cartItems.appendChild(row);
  });

  cartTotal.textContent = total;
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
}

function render() {
  renderChips();
  renderRestaurants();
  renderCart();
}

searchBtn.onclick = () => {
  state.query = searchInput.value;
  renderRestaurants();
};

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    state.query = searchInput.value;
    renderRestaurants();
  }
});

cartBtn.onclick = openCart;
closeCart.onclick = closeCartDrawer;
backdrop.onclick = closeCartDrawer;

render();
