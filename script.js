// ===========================
// DATA
// ===========================
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Vanilla Dream",
    description: "A moist vanilla sponge layered with silky vanilla buttercream and topped with delicate sugar pearls. Every bite is pure, cloud-like bliss.",
    price: 42,
    category: "Cakes",
    flavor: "Vanilla",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 128
  },
  {
    id: 2,
    name: "Dark Chocolate Gateau",
    description: "Rich dark chocolate cake layered with ganache and finished with a glossy mirror glaze. Intense, decadent, and utterly irresistible.",
    price: 48,
    category: "Cakes",
    flavor: "Dark Chocolate",
    imageUrl: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&q=80",
    featured: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 94
  },
  {
    id: 3,
    name: "Strawberry Bliss",
    description: "Light chiffon cake with fresh strawberry compote and lightly whipped cream frosting. A summer classic you can enjoy year-round.",
    price: 44,
    category: "Cakes",
    flavor: "Strawberry",
    imageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 73
  },
  {
    id: 4,
    name: "Lemon Zest Cake",
    description: "Tangy lemon curd filling nestled in a light sponge with lemon buttercream. Bright, refreshing, and perfectly balanced.",
    price: 40,
    category: "Cakes",
    flavor: "Lemon",
    imageUrl: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80",
    featured: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 56
  },
  {
    id: 5,
    name: "Red Velvet Romance",
    description: "Classic red velvet with cream cheese frosting — a timeless Southern favourite that never goes out of style.",
    price: 46,
    category: "Cakes",
    flavor: "Red Velvet",
    imageUrl: "https://images.unsplash.com/photo-1586788224331-947f68671cf1?w=600&q=80",
    featured: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 112
  },
  {
    id: 6,
    name: "Caramel Salted Toffee",
    description: "Layers of caramel sponge with salted toffee buttercream and warm caramel drizzle. The ultimate comfort cake.",
    price: 50,
    category: "Cakes",
    flavor: "Caramel",
    imageUrl: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80",
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 89
  },
  {
    id: 7,
    name: "Butter Croissant",
    description: "Flaky, golden croissant made with French AOP butter, with 72 painstakingly folded layers of perfect pastry.",
    price: 5.5,
    category: "Pastries",
    flavor: "Butter",
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 201
  },
  {
    id: 8,
    name: "Almond Pain aux Amandes",
    description: "A croissant filled with silky almond cream, topped with toasted flaked almonds and a dusting of powdered sugar.",
    price: 6.5,
    category: "Pastries",
    flavor: "Almond",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
    featured: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 167
  },
  {
    id: 9,
    name: "Chocolate Eclair",
    description: "Choux pastry filled with classic vanilla custard and glazed with a rich dark chocolate topping.",
    price: 7,
    category: "Pastries",
    flavor: "Chocolate Custard",
    imageUrl: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&q=80",
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 98
  },
  {
    id: 10,
    name: "Raspberry Danish",
    description: "Laminated pastry with smooth vanilla cream and a vibrant fresh raspberry jam swirl baked into every layer.",
    price: 6,
    category: "Pastries",
    flavor: "Raspberry",
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    featured: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 77
  },
  {
    id: 11,
    name: "Dark Chocolate Truffle",
    description: "Hand-rolled truffle made with 70% Venezuelan cacao and dusted with fine cocoa powder. Pure indulgence in one bite.",
    price: 3.5,
    category: "Chocolates",
    flavor: "Dark Chocolate",
    imageUrl: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=80",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 315
  },
  {
    id: 12,
    name: "Milk Chocolate Sea Salt Bar",
    description: "Smooth milk chocolate bar with hand-harvested fleur de sel crystals from Brittany. The perfect sweet-salty balance.",
    price: 8.5,
    category: "Chocolates",
    flavor: "Milk Chocolate & Sea Salt",
    imageUrl: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&q=80",
    featured: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 189
  },
  {
    id: 13,
    name: "Hazelnut Praline Bonbon",
    description: "Belgian couverture chocolate shell filled with silky, house-made hazelnut praline. Dangerously addictive.",
    price: 4,
    category: "Chocolates",
    flavor: "Hazelnut",
    imageUrl: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&q=80",
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 142
  },
  {
    id: 14,
    name: "White Chocolate Rose",
    description: "Delicate white chocolate infused with organic rosewater and a hint of raspberry. Floral, refined, and unforgettable.",
    price: 4.5,
    category: "Chocolates",
    flavor: "White Chocolate & Rose",
    imageUrl: "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?w=600&q=80",
    featured: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 98
  }
];

// ===========================
// HELPERS
// ===========================
function formatPrice(price) {
  return price < 10 ? `₹${price.toFixed(2)}` : `₹${price.toFixed(0)}`;
}

function renderStars(rating) {
  return `<span class="star">&#9733;</span> ${rating.toFixed(1)}`;
}

function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card reveal";
  card.setAttribute("data-id", product.id);
  card.setAttribute("data-testid", `card-product-${product.id}`);

  card.innerHTML = `
    <div class="product-img-wrap">
      <img src="${product.imageUrl}" alt="${product.name}" loading="lazy" />
      ${product.featured ? '<span class="product-badge">Bestseller</span>' : ""}
      ${!product.inStock ? '<span class="product-badge out">Out of Stock</span>' : ""}
    </div>
    <div class="product-info">
      <p class="product-category">${product.category}</p>
      <h3 class="product-name">${product.name}</h3>
      <p class="product-flavor">${product.flavor}</p>
      <div class="product-footer">
        <span class="product-price">${formatPrice(product.price)}</span>
        <span class="product-rating">${renderStars(product.rating)} (${product.reviewCount})</span>
      </div>
    </div>
  `;

  card.addEventListener("click", () => openModal(product));
  return card;
}

// ===========================
// RENDER PRODUCTS
// ===========================
function renderFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  const featured = PRODUCTS.filter((p) => p.featured);
  featured.forEach((p) => grid.appendChild(createProductCard(p)));
}

let currentFilter = "All";

function renderMenu(filter) {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const items = filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  items.forEach((p) => grid.appendChild(createProductCard(p)));
  observeReveal();
}

// ===========================
// FILTER TABS
// ===========================
function initFilterTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-cat");
      renderMenu(currentFilter);
    });
  });
}

// Handle category card clicks -> filter the menu
function initCategoryCards() {
  const cards = document.querySelectorAll(".category-card");
  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      const filter = card.getAttribute("data-filter");
      if (filter) {
        currentFilter = filter;
        document.querySelectorAll(".tab-btn").forEach((t) => {
          t.classList.toggle("active", t.getAttribute("data-cat") === filter);
        });
        renderMenu(filter);
      }
    });
  });
}

// ===========================
// MODAL
// ===========================
function openModal(product) {
  const overlay = document.getElementById("modalOverlay");
  const body = document.getElementById("modalBody");

  body.innerHTML = `
    <img class="modal-product-img" src="${product.imageUrl}" alt="${product.name}" />
    <div class="modal-content">
      <p class="modal-category">${product.category} &mdash; ${product.flavor}</p>
      <h2 class="modal-name">${product.name}</h2>
      <p class="modal-desc">${product.description}</p>
      <div class="modal-meta">
        <span class="modal-price">${formatPrice(product.price)}</span>
        <span class="modal-rating">${renderStars(product.rating)} &nbsp;&bull;&nbsp; ${product.reviewCount} reviews</span>
      </div>
    </div>
  `;

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function initModal() {
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// ===========================
// NAVBAR
// ===========================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  });

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Active nav link on scroll
function initActiveNav() {
  const sections = ["home", "menu", "about", "contact"];
  const links = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => {
            l.classList.toggle("active", l.getAttribute("data-section") === id);
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// ===========================
// HERO IMAGE SCALE ANIMATION
// ===========================
function initHero() {
  const bg = document.querySelector(".hero-bg");
  if (bg) {
    bg.addEventListener("load", () => bg.classList.add("loaded"));
    if (bg.complete) bg.classList.add("loaded");
  }
}

// ===========================
// SCROLL REVEAL
// ===========================
function observeReveal() {
  const items = document.querySelectorAll(".reveal:not(.visible)");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

function initReveal() {
  document.querySelectorAll(".section-header, .category-card, .testimonial-card, .about-img-wrap, .about-text, .contact-info, .contact-form, .stat").forEach((el) => {
    el.classList.add("reveal");
  });
  observeReveal();
}

// ===========================
// CONTACT FORM
// ===========================
function initContactForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    btn.textContent = "Sending...";
    btn.disabled = true;

    setTimeout(() => {
      success.style.display = "block";
      form.reset();
      btn.textContent = "Send Message";
      btn.disabled = false;
      setTimeout(() => (success.style.display = "none"), 5000);
    }, 1200);
  });
}

// ===========================
// SMOOTH SCROLL
// ===========================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// ===========================
// INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  renderFeatured();
  renderMenu("All");
  initFilterTabs();
  initCategoryCards();
  initModal();
  initNavbar();
  initActiveNav();
  initHero();
  initReveal();
  initContactForm();
  initSmoothScroll();
});
