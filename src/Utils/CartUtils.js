// Get current user ID
function getCurrentUserId() {
    const userData = localStorage.getItem("user");

    if (!userData) return null;

    const user = JSON.parse(userData);

    return user?.id || null;
}

// Get the correct cart key
function getCartKey() {
    const userId = getCurrentUserId();

    return userId ? `cart:${userId}` : "guest-cart";
}

// Get cart data from LocalStorage
export function getCart() {
    const cart = localStorage.getItem(getCartKey());

    return cart ? JSON.parse(cart) : [];
}

// Save cart data in LocalStorage
export function saveCart(cart) {
    localStorage.setItem(
        getCartKey(),
        JSON.stringify(cart)
    );
}

// Add product to cart
export function addToCart(productId, quantity = 1) {
    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            quantity: quantity
        });
    }

    saveCart(cart);
}

// Update product quantity
export function updateQuantity(productId, newQuantity) {
    const cart = getCart();

    const product = cart.find(
        item => item.id === productId
    );

    if (!product) return;

    if (newQuantity < 1) return;

    product.quantity = newQuantity;

    saveCart(cart);
}

// Remove product from cart
export function removeFromCart(productId) {
    const cart = getCart();

    const updatedCart = cart.filter(
        item => item.id !== productId
    );

    saveCart(updatedCart);
}