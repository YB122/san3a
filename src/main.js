import {
  NavBar,
  setupNavBar,
  addToCart,
  decreaseCartItem,
  removeFromCart,
  addToWishlist,
} from "./components/NavBar.js";
import Product, { setupProductPage } from "./pages/Product.js";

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
  console.log("Open product details:", productId);

  // Later:
  // window.location.href = `./product.html?id=${encodeURIComponent(productId)}`;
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
    if (hash === "#product" || hash === "#/product" || hash === "#shop") {
      return "product";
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

function renderRoute() {
  const pageContent = document.getElementById("page-content");
  if (!pageContent) return;

  const route = getRoute();
  if (route === "product") {
    pageContent.innerHTML = Product();
    setupProductPage();
    return;
  }

  if (route === "not-found") {
    return;
  }

  pageContent.innerHTML = "";
}

renderRoute();
window.addEventListener("hashchange", renderRoute);
