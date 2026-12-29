// Get current user ID
function getCurrentUserId() {
    const userData = localStorage.getItem("user");

    if (!userData) return null;

    const user = JSON.parse(userData);

    return user?.id || null;
}

// Get the correct wishlist key
function getWishlistKey() {
    const userId = getCurrentUserId();

    return userId ? `wishlist:${userId}` : "guest-wishlist";
}

// Get wishlist data from LocalStorage
export function getWishlist() {
    const wishlist = localStorage.getItem(getWishlistKey());

    return wishlist ? JSON.parse(wishlist) : [];
}

// Save wishlist data in LocalStorage
export function saveWishlist(wishlist) {
    localStorage.setItem(
        getWishlistKey(),
        JSON.stringify(wishlist)
    );
}

// Add product to wishlist
export function addToWishlist(productId) {
    const wishlist = getWishlist();

    if (wishlist.includes(productId)) return;

    wishlist.push(productId);

    saveWishlist(wishlist);
}

// Remove product from wishlist
export function removeFromWishlist(productId) {
    const wishlist = getWishlist();

    const updatedWishlist = wishlist.filter(
        id => id !== productId
    );

    saveWishlist(updatedWishlist);
}