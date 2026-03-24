

const services = [
  { id: 1, name: "Dry Cleaning",             icon: "🧺", price: 200  },
  { id: 2, name: "Wash & Fold",              icon: "👕", price: 100  },
  { id: 3, name: "Ironing",                  icon: "🧲", price: 30   },
  { id: 4, name: "Stain Removal",            icon: "✨", price: 500  },
  { id: 5, name: "Leather & Suede Cleaning", icon: "👜", price: 999  },
  { id: 6, name: "Wedding Dress Cleaning",   icon: "👗", price: 2800 },
];

let cart = [];

function renderServices() {
  const list = document.getElementById("serviceList");
  list.innerHTML = "";

  services.forEach((service) => {
    const inCart = cart.includes(service.id);
    const item = document.createElement("div");
    item.className = "service-item";
    item.innerHTML = `
      <span>${service.icon} <strong>${service.name}</strong> - <span style="color:#1e90ff; font-weight:bold;">₹${service.price.toFixed(2)}</span></span>
      <button 
        class="btn ${inCart ? "remove" : "add"}" 
        onclick="${inCart ? "removeFromCart" : "addToCart"}(${service.id})">
        ${inCart ? "Remove Item ⊗" : "Add Item ⊕"}
      </button>
    `;
    list.appendChild(item);
  });
}

function renderCart() {
  const tbody = document.getElementById("addedTable");
  tbody.innerHTML = "";
  let total = 0;

  cart.forEach((id, index) => {
    const service = services.find((s) => s.id === id);
    total += service.price;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${service.name}</td>
      <td>₹${service.price.toFixed(2)}</td>
    `;
    tbody.appendChild(row);
  });

  document.getElementById("totalAmount").textContent = total.toFixed(2);
}

function addToCart(id) {
  if (!cart.includes(id)) {
    cart.push(id);
    renderServices();
    renderCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter((item) => item !== id);
  renderServices();
  renderCart();
}

function bookNow() {
  const name  = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const msg   = document.getElementById("successMsg");

  if (!name) { alert("Please enter your Full Name."); return; }
  if (!email || !email.includes("@")) { alert("Please enter a valid Email ID."); return; }
  if (!phone || phone.length < 10) { alert("Please enter a valid 10-digit Phone Number."); return; }
  if (cart.length === 0) { alert("Please add at least one service to your cart before booking."); return; }

  msg.style.display = "block";

  setTimeout(() => {
    cart = [];
    document.getElementById("name").value  = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    msg.style.display = "none";
    renderServices();
    renderCart();
  }, 3000);
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderCart();
});