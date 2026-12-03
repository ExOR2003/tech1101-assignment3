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