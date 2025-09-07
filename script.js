const productsData = [
  {
    id: 1,
    title: "Agnolimia",
    type: "recommended",
    price: 60,
    img: "images/FB_IMG_1714481929205.jpg",
  },
  {
    id: 2,
    title: "Singoniom",
    type: "recommended",
    price: 45,
    img: "images/FB_IMG_1714481987772.jpg",
  },
  {
    id: 3,
    title: "Amareless",
    type: "popular",
    price: 50,
    img: "images/FB_IMG_1714482007414.jpg",
  },
  {
    id: 4,
    title: "Darsena",
    type: "popular",
    price: 30,
    img: "images/FB_IMG_1714482228100.jpg",
  },
  {
    id: 5,
    title: "satasa",
    type: "popular",
    price: 30,
    img: "images/FB_IMG_1714482271913.jpg",
  },
];

const recommended = document.getElementById("recommendedProducts");
const popular = document.getElementById("popularProducts");
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCart");
const searchInput = document.getElementById("searchInput");
const hero = document.getElementById("hero");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
function renderProducts() {
  recommended.innerHTML = "";
  popular.innerHTML = "";
  productsData.forEach((p) => {
    const productDiv = document.createElement("div");
    productDiv.className = "product";
    productDiv.innerHTML = `<img src="${p.img}" alt="${p.title}">
                                <h3>${p.title}</h3>
                                <p>$${p.price}</p>
                                <button onclick="addToCart(${p.id})">Add to Cart</button>`;

    if (p.type === "popular") popular.appendChild(productDiv);
    else recommended.appendChild(productDiv);
  });
}

searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  const products = document.querySelectorAll("product");

  if (term.trim() === "") {
    hero.style.display = "block";
    renderProducts(products);
  } else {
    hero.style.display = "none";

    renderProducts(filtered);
  }
});
function updateCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `<span>${item.title} (${item.qty})</span>
                             <div>
                               <button onclick="changeQty(${index},1)">increase</button>
                               <button onclick="changeQty(${index},-1)">reduce</button>
                               <button onclick="removeItem(${index})">delete item</button>
                             </div>`;
    cartItemsContainer.appendChild(itemDiv);
  });
  cartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
  cartTotal.textContent = total.toFixed(2);
  localStorage.setItem("cart", JSON.stringify(cart));
}
function addToCart(id) {
  const product = productsData.find((p) => p.id === id);
  const item = cart.find((i) => i.id === id);
  if (item) item.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCart();
}

function changeQty(index, amount) {
  cart[index].qty += amount;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
});

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("active");
});

searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  document.querySelectorAll(".product").forEach((prod) => {
    prod.style.display = prod
      .querySelector("h3")
      .textContent.toLowerCase()
      .includes(term)
      ? "block"
      : "none";
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();
updateCart();
