// don't delete this functions
{
  function wishlistProduct(productName) {
    // showWishlistToast(productName);
  }

  function addToCartProduct(productName) {
    // showAddToCartToast(productName);
  }

  function openProductDetails(productId) {
    console.log("Open product details:", productId);

    // Later:
    // window.location.href = `./product.html?id=${encodeURIComponent(productId)}`;
  }

  window.wishlistProduct = wishlistProduct;
  window.addToCartProduct = addToCartProduct;
  window.openProductDetails = openProductDetails;
}
