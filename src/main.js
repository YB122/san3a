import {
  NavBar,
  addToCart,
  addToWishlist,
  decreaseCartItem,
  removeFromCart,
  setupNavBar,
} from "./components/NavBar.js";

const app = document.getElementById("app");

if (app) {
  app.innerHTML = `${NavBar()}
  <main id="main-content"></main>`;
  setupNavBar();
}

// don't delete this functions
{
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
}
