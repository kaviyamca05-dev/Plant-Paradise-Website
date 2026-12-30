const cart = [];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is empty. Add a plant you love!</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div><strong>${item.name}</strong><small>${money(item.price)} × ${item.quantity}</small></div>
      <div><strong>${money(item.price * item.quantity)}</strong><br>
      <button data-remove="${item.name}" aria-label="Remove one ${item.name}">−</button>
      <button data-add="${item.name}" aria-label="Add one ${item.name}">+</button></div>
    </div>`).join("");
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const name = button.dataset.name;
  const price = Number(button.dataset.price);
  const existing = cart.find(item => item.name === name);
  if (existing) existing.quantity += 1;
  else cart.push({ name, price, quantity: 1 });
  updateCart();
  button.textContent = "✓";
  setTimeout(() => button.textContent = "+", 700);
});

cartItems.addEventListener("click", event => {
  const addName = event.target.dataset.add;
  const removeName = event.target.dataset.remove;
  if (addName) {
    const item = cart.find(product => product.name === addName);
    if (item) item.quantity += 1;
  }
  if (removeName) {
    const item = cart.find(product => product.name === removeName);
    if (item) item.quantity -= 1;
    const index = cart.findIndex(product => product.name === removeName && product.quantity <= 0);
    if (index !== -1) cart.splice(index, 1);
  }
  updateCart();
});

document.getElementById("openCart").addEventListener("click", () => {
  cartOverlay.hidden = false;
});
document.getElementById("closeCart").addEventListener("click", () => {
  cartOverlay.hidden = true;
});
cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) cartOverlay.hidden = true;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") cartOverlay.hidden = true;
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    let visible = 0;
    document.querySelectorAll(".product-card").forEach(card => {
      const show = category === "all" || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible++;
    });
    document.getElementById("emptyMessage").hidden = visible !== 0;
  });
});

document.getElementById("subscribeForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  document.getElementById("subscribeMessage").textContent =
    `Thank you! ${email} has been added to our demo newsletter list.`;
  event.target.reset();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  document.getElementById("checkoutNote").textContent =
    cart.length ? "Thank you! This demo checkout is not connected to payments yet." : "Your cart is empty. Add a plant before checkout.";
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

updateCart();
