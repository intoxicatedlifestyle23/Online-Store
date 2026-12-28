
const WHATSAPP = "27677898051";
const MAX_STOCK_PER_DESIGN = 50;

// 2027 PRODUCT CATALOGUE
const products = [
  {
    id: "oversized-graphic-tee-001",
    name: "Oversized Graphic T-shirt",
    department: "Men",
    price: 299.99,
    stock: 50,
    image: "images/products/oversized-graphic-tee.jpg",
    description: "2027 Intoxicated Lifestyle oversized graphic T-shirt.",
    published: false
  },
  {
    id: "knit-cardigan-001",
    name: "Knit Cardigan",
    department: "Both",
    price: 499.99,
    stock: 50,
    images: [
      "images/products/knit-cardigan-black.jpg",
      "images/products/knit-cardigan-white.jpg",
      "images/products/knit-cardigan-blood-red.jpg"
    ],
    description: "2027 Intoxicated Lifestyle knit cardigan.",
    published: true
  },
  {
    id: "tywaw-football-jersey-001",
    name: "T.Y.W.A.W Football Jersey",
    department: "Both",
    price: 599.99,
    stock: 50,
    colorways: ["Green and Gold (Home)", "Black (Away)", "White (Alternative)"],
    image: "images/products/tywaw-football-jersey.jpg",
    description: "The Youth Will Always Win football jersey.",
    published: false
  },
  {
    id: "tywaw-cropped-football-jersey-001",
    name: "T.Y.W.A.W Cropped Football Jersey",
    department: "Both",
    price: 399.99,
    stock: 50,
    colorways: ["Green and Gold (Home)", "Black (Away)", "White (Alternative)"],
    image: "images/products/tywaw-cropped-football-jersey.jpg",
    description: "The Youth Will Always Win cropped football jersey.",
    published: false
  },
  {
    id: "womens-il-low-rise-jeans-001",
    name: "Women's IL Low-Rise Jeans",
    department: "Women",
    price: 249.99,
    stock: 50,
    colorways: ["Blue Wash", "Black Wash", "White"],
    sizes: ["26", "28", "30", "32", "34", "36", "38"],
    images: [
  "images/products/womens-il-low-rise-blue-wash-1.jpg",
  "images/products/womens-il-low-rise-blue-wash-2.jpg",
  "images/products/womens-il-low-rise-blue-wash-3.jpg",
  "images/products/womens-il-low-rise-blue-wash-4.jpg",
  "images/products/womens-il-low-rise-blue-wash-5.jpg",
  "images/products/womens-il-low-rise-blue-wash-6.jpg",
  "images/products/womens-il-low-rise-black-wash-1.jpg",
  "images/products/womens-il-low-rise-black-wash-2.jpg",
  "images/products/womens-il-low-rise-black-wash-3.jpg",
  "images/products/womens-il-low-rise-black-wash-4.jpg",
  "images/products/womens-il-low-rise-black-wash-5.jpg",
  "images/products/womens-il-low-rise-black-wash-6.jpg"
],
    description: "Intoxicated Lifestyle women's low-rise jeans.",
    published: true
  },
  {
    id: "tywaw-baggy-jeans-001",
    name: "T.Y.W.A.W Baggy Jeans",
    department: "Men",
    price: 299.95,
    stock: 50,
    colorways: ["Blue Wash", "Black Wash"],
    sizes: ["26", "28", "30", "32", "34", "36", "38"],
    images: [
  "images/products/tywaw-baggy-jeans-black-wash-1.jpg",
  "images/products/tywaw-baggy-jeans-black-wash-2.jpg",
  "images/products/tywaw-baggy-jeans-blue-wash-1.jpg",
  "images/products/tywaw-baggy-jeans-blue-wash-2.jpg"
],
    description: "The Youth Will Always Win men's baggy jeans.",
    published: true
  },
  {
    id: "generation-23-football-jersey-001",
    name: "Generation 23 Football Jersey",
    department: "Men",
    price: 499.99,
    stock: 50,
    colorways: ["Black (Home)", "White (Away)", "Blood Red (Alternative)"],
    image: "images/products/generation-23-football-jersey.jpg",
    description: "Generation 23 men's football jersey.",
    published: false
  },
  {
    id: "generation-23-cropped-football-jersey-001",
    name: "Generation 23 Cropped Football Jersey",
    department: "Women",
    price: 399.99,
    stock: 50,
    colorways: ["Black (Home)", "White (Away)", "Blood Red (Alternative)"],
    image: "images/products/generation-23-cropped-football-jersey.jpg",
    description: "Generation 23 women's cropped football jersey.",
    published: false
  },
  {
    id: "il-varsity-jacket-sa-edition-001",
    name: "IL Varsity Jacket (South African Edition)",
    department: "Both",
    price: 899.99,
    stock: 200,
    cityEditions: [
      { city: "Johannesburg", stock: 50, colorways: ["University Red", "Off-White"], embroidery: "JOHANNESBURG" },
      { city: "Pretoria", stock: 50, colorways: ["Yellow", "Off-White"], embroidery: "PRETORIA" },
      { city: "Durban", stock: 50, colorways: ["Forest Green", "Off-White"], embroidery: "DURBAN" },
      { city: "Cape Town", stock: 50, colorways: ["Ocean Blue", "Off-White"], embroidery: "CAPE TOWN" }
    ],
    image: "images/products/il-varsity-jacket-sa-edition.jpg",
    description: "Limited unisex varsity jacket celebrating four South African cities.",
    published: false
  },
  {
    id: "generation-23-oversized-hoodie-001",
    name: "Generation 23 Oversized Hoodie",
    department: "Both",
    price: 399.99,
    stock: 50,
    colorways: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    image: "images/products/generation-23-oversized-hoodie.jpg",
    description: "Generation 23 unisex oversized hoodie.",
    published: false
  },
  {
    id: "il-oversized-hoodie-001",
    name: "\"IL\" Oversized Hoodie",
    department: "Both",
    price: 399.99,
    stock: 50,
    colorways: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    image: "images/products/il-oversized-hoodie.jpg",
    description: "Intoxicated Lifestyle unisex oversized hoodie.",
    published: false
  },
  {
    id: "tywaw-oversized-hoodie-001",
    name: "T.Y.W.A.W Oversized Hoodie",
    department: "Both",
    price: 499.99,
    stock: 50,
    colorways: ["White", "Blood Red", "Black"],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    image: "images/products/tywaw-oversized-hoodie.jpg",
    description: "The Youth Will Always Win unisex oversized hoodie.",
    published: false
  },
  {
    id: "tywaw-keyboard-typography-hoodie-001",
    name: "T.Y.W.A.W (Keyboard Typography) Oversized Hoodie",
    department: "Both",
    price: 499.99,
    stock: 50,
    colorways: ["White", "Blood Red", "Black"],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    image: "images/products/tywaw-keyboard-typography-hoodie.jpg",
    description: "The Youth Will Always Win keyboard typography unisex oversized hoodie.",
    published: false
  }
];

let bag = [];
let activeDepartment = "All";

const $ = (selector) => document.querySelector(selector);
const money = (amount) => `R${Number(amount).toFixed(2)}`;

function saveBag() {
  try {
    localStorage.setItem("il-2027-bag", JSON.stringify(bag));
  } catch (error) {
    console.warn("Bag could not be saved.", error);
  }
  renderBag();
}

function renderProducts() {
  const grid = $("#product-grid");
  if (!grid) return;

  const visible = products.filter((product) =>
  product.published === true &&
  (activeDepartment === "All" ||
    product.department === activeDepartment ||
    product.department === "Both")
);

  if (visible.length === 0) {
    grid.innerHTML = `
      <div class="catalogue-empty">
        <p>THE 2027 ARCHIVE</p>
        <h3>NEW COLLECTIONS<br>COMING SOON.</h3>
        <span>LIMITED QUANTITIES. NO RESTOCK.</span>
      </div>`;
    return;
  }

  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
  <div class="product-gallery">
    ${(product.images || [product.image]).map((src, index) => `
      <img src="${src}"
           alt="${product.name} view ${index + 1}"
           loading="lazy">
    `).join("")}
  </div>
  <span class="product-status">
    ${product.stock <= 0 ? "SOLD OUT" :
      product.stock <= 5 ? "LOW STOCK" : "AVAILABLE"}
  </span>
</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${money(product.price)}</p>
        <p>${product.description || ""}</p>
        <button class="add-to-bag"
                data-product="${product.id}"
                ${product.stock <= 0 ? "disabled" : ""}>
          ${product.stock <= 0 ? "SOLD OUT" : "ADD TO BAG"}
        </button>
      </div>
    </article>
  `).join("");
}

function renderBag() {
  const items = $("#bag-items");
  const total = $("#bag-total");
  const count = $("#bag-count");

  const quantity = bag.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = bag.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  if (count) count.textContent = quantity;
  if (total) total.textContent = money(subtotal);

  if (items) {
    items.innerHTML = bag.length
      ? bag.map((item) => `
          <div class="bag-item">
            <span>${item.name} × ${item.quantity}</span>
            <strong>${money(item.price * item.quantity)}</strong>
            <button data-remove="${item.id}">REMOVE</button>
          </div>
        `).join("")
      : "<p>Your bag is currently empty.</p>";
  }
}

function addToBag(id) {
  const product = products.find((item) => item.id === id);

  if (!product || product.published !== true || product.stock <= 0) return;

  const existing = bag.find((item) => item.id === id);

  if (existing) {
    if (
      existing.quantity >= product.stock ||
      existing.quantity >= MAX_STOCK_PER_DESIGN
    ) {
      showNotice("MAXIMUM AVAILABLE QUANTITY REACHED.");
      return;
    }

    existing.quantity++;
  } else {
    bag.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveBag();
  showNotice("ADDED TO YOUR BAG.");
}

function showNotice(message) {
  const notice = $("#site-notice");
  if (!notice) return;

  notice.textContent = message;
  notice.classList.add("show");
  window.setTimeout(() => notice.classList.remove("show"), 2500);
}

function openBag() {
  const drawer = $("#bag-drawer");
  drawer?.classList.add("open");
  drawer?.setAttribute("aria-hidden", "false");
}

function closeBag() {
  const drawer = $("#bag-drawer");
  drawer?.classList.remove("open");
  drawer?.setAttribute("aria-hidden", "true");
}

function sendWhatsAppOrder() {
  if (!bag.length) {
    showNotice("YOUR BAG IS EMPTY.");
    return;
  }

  const lines = bag.map((item) =>
    `${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`
  );

  const subtotal = bag.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const message = [
    "Hi Intoxicated Lifestyle. I'd like to enquire about:",
    ...lines,
    `Estimated subtotal: ${money(subtotal)}`,
    "Please confirm availability, sizing, delivery and payment."
  ].join("\n");

  window.open(
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}

// PRODUCT FILTERS
$("#shop-filters")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeDepartment = button.dataset.filter;

  document.querySelectorAll("#shop-filters [data-filter]")
    .forEach((item) =>
      item.classList.toggle("active", item === button)
    );

  renderProducts();
});

// COLLECTION CARDS
document.querySelectorAll("[data-department]").forEach((card) => {
  card.addEventListener("click", () => {
    activeDepartment = card.dataset.department;

    document.querySelectorAll("#shop-filters [data-filter]")
      .forEach((button) => {
        button.classList.toggle(
          "active",
          button.dataset.filter === activeDepartment
        );
      });

    renderProducts();
  });
});

// ADD PRODUCTS TO BAG
$("#product-grid")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (button) addToBag(button.dataset.product);
});

// BAG CONTROLS
$("#bag-open")?.addEventListener("click", openBag);
$("#bag-close")?.addEventListener("click", closeBag);

$("#bag-drawer")?.addEventListener("click", (event) => {
  if (event.target.id === "bag-drawer") closeBag();
});

$("#bag-items")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;

  bag = bag.filter((item) => item.id !== button.dataset.remove);
  saveBag();
});

// WHATSAPP ENQUIRY
$("#whatsapp-order")?.addEventListener("click", sendWhatsAppOrder);

// MOBILE MENU
$("#menu-toggle")?.addEventListener("click", () => {
  $("#main-nav")?.classList.toggle("open");
});

document.querySelectorAll("#main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    $("#main-nav")?.classList.remove("open");
  });
});

// LOAD SAVED BAG
try {
  bag = JSON.parse(localStorage.getItem("il-2027-bag") || "[]");
  if (!Array.isArray(bag)) bag = [];
} catch {
  bag = [];
}

// INITIAL DISPLAY
renderProducts();
renderBag();
