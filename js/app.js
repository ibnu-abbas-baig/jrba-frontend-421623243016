// AI-assisted (Gemini), checked by me: Load products via fetch, render cards, search & category filter
let allProducts = [];
let selectedCategory = "All";
let searchQuery = "";

const productGrid = document.getElementById("product-grid");
const resultCount = document.getElementById("result-count");
const statusEl = document.getElementById("status");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll("#filter-buttons .filter-btn");

async function loadProducts() {
  statusEl.textContent = "Loading products…";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }
    allProducts = await response.json();
    statusEl.textContent = "";
    applyFilters();
  } catch (error) {
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "Showing 0 of 0 products";
    console.error("Failed to load products:", error);
  }
}

function renderProducts(products) {
  productGrid.innerHTML = "";

  if (products.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No products match your search.";
    productGrid.appendChild(emptyMsg);
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = `https://placehold.co/300x200?text=${product.id}`;
    img.alt = product.name;
    img.width = 300;
    img.height = 200;

    const body = document.createElement("div");
    body.className = "card-body";

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "category-badge";
    categoryBadge.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = product.price.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });

    body.append(categoryBadge, title, price);

    if (!product.inStock) {
      const stockLabel = document.createElement("span");
      stockLabel.className = "out-of-stock";
      stockLabel.textContent = "Out of stock";
      body.appendChild(stockLabel);
    }

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn-add";
    addBtn.textContent = "Add to cart";
    addBtn.disabled = !product.inStock;
    addBtn.addEventListener("click", () => {
      if (typeof addToCart === "function") {
        addToCart(product);
      }
    });

    body.appendChild(addBtn);
    card.append(img, body);
    productGrid.appendChild(card);
  });
}

function applyFilters() {
  const filtered = allProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  resultCount.textContent = `Showing ${filtered.length} of ${allProducts.length} products`;
  renderProducts(filtered);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedCategory = btn.dataset.category;
    filterButtons.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-pressed", String(isSelected));
    });
    applyFilters();
  });
});

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value.trim().toLowerCase();
  applyFilters();
});

loadProducts();