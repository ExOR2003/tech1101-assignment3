let products = [];
let cart = [];
let selectedUnits = 1;

const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const priceSelect = document.getElementById("priceSelect");
const checkoutSelect = document.getElementById("checkoutSelect");

function refreshDropdowns() {
  priceSelect.innerHTML = "";
  checkoutSelect.innerHTML = "";
  products.forEach((p, i) => {
    priceSelect.add(new Option(p.name, i));
    const label = p.price === null ? p.name : `${p.name} $${p.price}/unit`;
    checkoutSelect.add(new Option(label, i));
  });
}

document.getElementById("addProductBtn").addEventListener("click", () => {
  const name = productName.value.trim();
  if (name === "") return alert("Enter a product name.");
  if (products.some(p => p.name.toLowerCase() === name.toLowerCase())) {
    return alert("That product already exists.");
  }
  products.push({ name: name, price: null });
  productName.value = "";
  refreshDropdowns();
});

document.getElementById("setPriceBtn").addEventListener("click", () => {
  if (products.length === 0) return alert("Add a product first.");
  const price = parseFloat(productPrice.value);
  if (isNaN(price) || price < 0) return alert("Enter a valid price.");
  products[priceSelect.value].price = price;
  productPrice.value = "";
  const keep = priceSelect.value;
  refreshDropdowns();
  priceSelect.value = keep;
});
const unitsInput = document.getElementById("units");
const receiptContent = document.getElementById("receiptContent");

document.querySelectorAll(".numBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedUnits = parseInt(btn.textContent);
    unitsInput.value = selectedUnits;
  });
});

document.getElementById("addToCartBtn").addEventListener("click", () => {
  if (products.length === 0) return alert("No products available.");
  const p = products[checkoutSelect.value];
  if (p.price === null) return alert("Set a price for this product first.");
  if (unitsInput.value === "") return alert("Click a number from 1 to 9 first.");
  const existing = cart.find(item => item.name === p.name);
  if (existing) {
    existing.units = Math.min(9, existing.units + selectedUnits);
  } else {
    cart.push({ name: p.name, price: p.price, units: selectedUnits });
  }
  unitsInput.value = "";
  selectedUnits = 1;
});

document.getElementById("newTransactionBtn").addEventListener("click", () => {
  cart = [];
  selectedUnits = 1;
  unitsInput.value = "";
  receiptContent.innerHTML = "";
});
document.getElementById("payBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("The cart is empty.");

  let subtotal = 0;
  let rows = "";
  cart.forEach(item => {
    const lineTotal = item.price * item.units;
    subtotal += lineTotal;
    rows += `<tr><td>${item.name}</td><td>${item.price.toFixed(2)}</td><td>${item.units}</td><td>${lineTotal.toFixed(2)}</td></tr>`;
  });

  const tax = subtotal * 0.05;
  const total = subtotal + tax;
  const now = new Date();

  receiptContent.innerHTML = `
    <p><strong>Date:</strong> ${now.toLocaleDateString()}<br>
    <strong>Time:</strong> ${now.toLocaleTimeString()}</p>
    <table>
      <tr><th>Product</th><th>$/unit</th><th>Unit(s)</th><th>Price</th></tr>
      ${rows}
    </table>
    <p>Total Price: ${subtotal.toFixed(2)}<br>
    Taxes (5%): ${tax.toFixed(2)}<br>
    <strong>Amount Due: ${total.toFixed(2)}</strong></p>`;
  cart = [];
});