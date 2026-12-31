import {
  NavBar,
  setupNavBar,
  addToCart,
  decreaseCartItem,
  removeFromCart,
  addToWishlist,
  getUserId,
} from "./components/NavBar.js";
import Product, { setupProductPage } from "./pages/Product.js";
import Order, { setupOrderPage } from "./pages/Order.js";
import ProductDetails from "./components/ProductDetails.js";
import { context, contextLoadPromise } from "./Context.js";
import { loadHome } from "./pages/Home.js";
import { login } from "./pages/Login.js";
import { signUp } from "./pages/Sign-up.js";
import Card from "./pages/Card.js";
import Wishlist from "./pages/WishList.js";
import { checkout, initCheckout } from "./pages/Checkout.js";
import { ourStory , initOurStory} from "./pages/OurStory.js";
// don't delete this functions

function wishlistProduct(productId) {
  addToWishlist(productId);
  // showWishlistToast(productName);
}

function addToCartProduct(productId) {
  addToCart(productId);
  // showAddToCartToast(productName);
}

function decreaseCartProduct(productId) {
  decreaseCartItem(productId);
}

function removeCartProduct(productId) {
  removeFromCart(productId);
}

function openProductDetails(productId) {
  window.location.hash = `#product/${encodeURIComponent(productId)}`;
}

window.wishlistProduct = wishlistProduct;
window.addToCartProduct = addToCartProduct;
window.decreaseCartProduct = decreaseCartProduct;
window.removeCartProduct = removeCartProduct;
window.openProductDetails = openProductDetails;

const app = document.getElementById("app");

if (!app) {
  throw new Error('Expected an element with id="app"');
}

app.innerHTML = `
  ${NavBar()}
  <div id="page-content"></div>
`;

setupNavBar();

function getRoute() {
  const hash = (window.location.hash || "").toLowerCase();
  if (hash) {
    if (
      hash === "#product" ||
      hash.startsWith("#product?") ||
      hash === "#/product" ||
      hash === "#shop"
    ) {
      return "product";
    }
    if (
      [
        "#home",
        "#story",
        "#contact",
        "#login",
        "#signup",
        "#orders",
        "#cart",
        "#wishlist",
        "#checkout",
      ].includes(hash)
    ) {
      return hash.slice(1);
    }
    if (/^#\/?product\/.+/.test(hash)) {
      return "product-detail";
    }
    if (["#home", "#story", "#contact", "#login", "#signup", "#orders"].includes(hash)) {
      return hash.slice(1);
    }
    return "not-found";
  }

  const pathname = window.location.pathname.replace(/\\/g, "/").toLowerCase();
  if (pathname === "/product" || pathname.endsWith("/product/")) {
    return "product";
  }
  if (
    pathname === "/" ||
    pathname === "/index.html"
  ) {
    return "home";
  }
  return "not-found";
}

function getProductDetailId() {
  const match = (window.location.hash || "").match(/^#\/?product\/(.+)$/i);
  return match ? decodeURIComponent(match[1]) : "";
}

function renderProductDetail(pageContent) {
  const productId = getProductDetailId();
  const product = context.products.find(
    (item) => String(item.id).toLowerCase() === productId.toLowerCase(),
  );

  if (!product) {
    pageContent.innerHTML = `
      <main class="min-h-[60vh] bg-[#F7F3E8] px-4 py-16 text-center text-[#292A25] dark:bg-[#13140F] dark:text-[#E4E3DB]">
        <h1 class="font-[Gelasio] text-[24px] font-semibold">Product not found</h1>
        <p class="mt-2 text-[14px] text-[#605E56] dark:text-[#BFC9C5]">The piece you are looking for is no longer available.</p>
        <a href="#product" class="mt-6 inline-block rounded-full bg-[#155B50] px-5 py-2.5 text-[14px] font-bold text-white dark:bg-[#92D3C5] dark:text-[#003730]">Back to catalog</a>
      </main>
    `;
    return;
  }

  pageContent.innerHTML = `
    <nav aria-label="Breadcrumb" class="bg-[#F7F3E8] px-4 pt-6 text-[#292A25] md:px-6 lg:px-12 dark:bg-[#13140F] dark:text-[#E4E3DB]">
      <div class="mx-auto flex max-w-[1440px] items-center gap-2 font-[Spline_Sans_Mono] text-[12px] text-[#605E56] dark:text-[#BFC9C5]">
        <a href="#home" class="hover:text-[#155B50] dark:hover:text-[#92D3C5]">Home</a>
        <span aria-hidden="true">/</span>
        <a href="#product" class="hover:text-[#155B50] dark:hover:text-[#92D3C5]">Shop</a>
        <span aria-hidden="true">/</span>
        <span class="text-[#155B50] dark:text-[#92D3C5]">${product.name}</span>
      </div>
    </nav>
    ${ProductDetails(product)}
  `;
}

function renderRoute() {
  const pageContent = document.getElementById("page-content");
  if (!pageContent) return;

  const route = getRoute();
  if (route === "product") {
    pageContent.innerHTML = Product();
    setupProductPage();
    return;
  }

  if (route === "orders") {
    if (!getUserId()) {
      pageContent.innerHTML = "";
      if (window.location.hash.toLowerCase() !== "#login") {
        window.location.hash = "#login";
      }
      return;
    }

    pageContent.innerHTML = Order(getUserId());
    setupOrderPage(pageContent);
    return;
  }

  if (route === "product-detail") {
    pageContent.innerHTML = "";
    contextLoadPromise
      .then(() => {
        if (getRoute() !== "product-detail") return;
        if (document.getElementById("page-content") !== pageContent) return;
        renderProductDetail(pageContent);
      })
      .catch(() => {
        if (document.getElementById("page-content") === pageContent) {
          pageContent.innerHTML = "";
        }
      });
    return;
  }
if (route === "home") {
    loadHome(pageContent);
    return;
  }

  if (route === "login") {
    pageContent.innerHTML = login();
    return;
  }
if (route === "story") {
    pageContent.innerHTML = ourStory();
    initOurStory(pageContent);
    return;
  }
  if (route === "signup") {
    pageContent.innerHTML = signUp();
    return;
  }

  if (route === "cart") {
    pageContent.innerHTML = Card([]);
    return;
  }

  if (route === "wishlist") {
    pageContent.innerHTML = Wishlist([]);
    return;
  }

  if (route === "checkout") {
    const userId = getUserId();
    if (!userId) {
      pageContent.innerHTML = "";
      if (window.location.hash.toLowerCase() !== "#login") {
        window.location.hash = "#login";
      }
      return;
    }

    pageContent.innerHTML = "";
    contextLoadPromise.then(() => {
      if (getRoute() !== "checkout") return;
      const rawCart = JSON.parse(localStorage.getItem(`cart:${userId}`) || "[]");
      const cartItems = rawCart
        .map((entry) => {
          const id = typeof entry === "object" && entry !== null ? entry.id : entry;
          const qty = typeof entry === "object" && entry !== null ? Number(entry.quantity) || 1 : 1;
          const product = context.products.find((p) => String(p.id) === String(id));
          return product ? { ...product, qty } : null;
        })
        .filter(Boolean);

      pageContent.innerHTML = checkout(cartItems);
      initCheckout(pageContent, cartItems);
    });
    return;
  }
  if (route === "not-found") {
    return;
  }
if (route === "home") {
    loadHome(pageContent);
    return;
  }
  pageContent.innerHTML = "";
}

renderRoute();
window.addEventListener("hashchange", renderRoute);
