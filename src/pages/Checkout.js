import { getUserId } from "../components/NavBar.js";
var sample_cart = [
  {
    id: "cer-03",
    name: "Cobalt-Glazed Decorative Vase",
    category: "ceramics",
    makerId: "maker-01",
    description:
      "A handmade cobalt-glazed decorative vase selected for the San'a catalog.",
    price: 1000,
    currency: "EGP",
    stock: 22,
    rating: 4.4,
    reviewCount: 46,
    materials: ["ceramic"],
    materialDetails: ["ceramic"],
    colors: ["blue", "cream", "gold", "black"],
    colorDetails: ["blue", "cream", "gold", "black"],
    featured: false,
    mainImage: "./public/images/products/ceramics/cer-03/1.webp",
    images: [
      "./public/images/products/ceramics/cer-03/1.webp",
      "./public/images/products/ceramics/cer-03/2.webp",
      "./public/images/products/ceramics/cer-03/3.webp",
      "./public/images/products/ceramics/cer-03/4.webp",
    ],
  },
];

export function checkout(cartItems = sample_cart) {
  var subtotal = cartItems.reduce(function (sum, item) {
    return sum + item.price * (item.qty || 1);
  }, 0);
  var shipping = 60;

  var itemsHtml = cartItems
    .map(function (item) {
      var qty = item.qty || 1;
      return `
        <div class="flex items-center gap-3">
          <img src="${item.mainImage}" alt="${item.name}" class="h-14 w-14 shrink-0 rounded-xl object-cover bg-stone-100 dark:bg-stone-800" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold">${item.name}</p>
            <p class="text-xs text-stone-500 dark:text-stone-400">Qty ${qty}</p>
          </div>
          <span class="shrink-0 text-sm font-semibold">${item.price * qty} ${item.currency || "EGP"}</span>
        </div>
      `;
    })
    .join("");

  return `
    <div dir="ltr" class="min-h-screen bg-[#FAF6EE] text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <header class="bg-[#155B50] text-white">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#cart" class="inline-flex items-center gap-2 text-sm hover:opacity-80">
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Basket</span>
          </a>
          <a href="#home" class="rounded-full bg-white px-4 py-1 hover:opacity-90">
            <img src="./public/images/logo/logo.png" alt="San'a" class="h-6 w-auto object-contain" />
          </a>
          <div class="inline-flex items-center gap-2 text-xs sm:text-sm">
            <i class="fa-solid fa-lock"></i>
            <span class="hidden sm:inline">Secure Checkout</span>
          </div>
        </div>
      </header>

      <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 class="font-serif text-3xl sm:text-4xl font-bold">Checkout</h1>
        <p class="mt-1 text-sm text-stone-600 dark:text-stone-400">Complete your details to ship directly from our artisans' studios.</p>

        <div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <form id="check-form" novalidate class="space-y-6 lg:col-span-8">

            <section class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
              <h2 class="font-serif text-xl font-bold">1. Customer Information</h2>
              <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label for="fullName" class="mb-1.5 block text-sm font-medium">Full Name</label>
                  <input id="fullName" name="fullName" type="text" placeholder="Your full name" class="w-full rounded-xl border border-stone-300 bg-[#FAF6EE] px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-700 dark:bg-stone-800 dark:focus:border-[#92D3C5]" />
                  <p data-error-for="fullName" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                </div>
                <div>
                  <label for="email" class="mb-1.5 block text-sm font-medium">Email Address</label>
                  <input id="email" name="email" type="email" placeholder="you@example.com" class="w-full rounded-xl border border-stone-300 bg-[#FAF6EE] px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-700 dark:bg-stone-800 dark:focus:border-[#92D3C5]" />
                  <p data-error-for="email" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                </div>
              </div>
              <div class="mt-4">
                <label for="phone" class="mb-1.5 block text-sm font-medium">Phone Number</label>
                <input id="phone" name="phone" type="tel" placeholder="+20 10 1234 5678" class="w-full rounded-xl border border-stone-300 bg-[#FAF6EE] px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-700 dark:bg-stone-800 dark:focus:border-[#92D3C5]" />
                <p data-error-for="phone" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
              </div>
            </section>

            <section class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
              <h2 class="font-serif text-xl font-bold">2. Shipping Address</h2>
              <div class="mt-5">
                <label for="street" class="mb-1.5 block text-sm font-medium">Street Address</label>
                <input id="street" name="street" type="text" placeholder="14 El-Tahrir St, Apt 5" class="w-full rounded-xl border border-stone-300 bg-[#FAF6EE] px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-700 dark:bg-stone-800 dark:focus:border-[#92D3C5]" />
                <p data-error-for="street" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
              </div>
              <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label for="city" class="mb-1.5 block text-sm font-medium">City</label>
                  <input id="city" name="city" type="text" placeholder="Cairo" class="w-full rounded-xl border border-stone-300 bg-[#FAF6EE] px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-700 dark:bg-stone-800 dark:focus:border-[#92D3C5]" />
                  <p data-error-for="city" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                </div>
                <div>
                  <label for="postalCode" class="mb-1.5 block text-sm font-medium">Postal Code</label>
                  <input id="postalCode" name="postalCode" type="text" placeholder="11511" class="w-full rounded-xl border border-stone-300 bg-[#FAF6EE] px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-700 dark:bg-stone-800 dark:focus:border-[#92D3C5]" />
                  <p data-error-for="postalCode" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                </div>
              </div>
              <div class="mt-4">
                <label for="country" class="mb-1.5 block text-sm font-medium">Country</label>
                <select id="country" name="country" class="w-full rounded-xl border border-stone-300 bg-[#FAF6EE] px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-700 dark:bg-stone-800 dark:focus:border-[#92D3C5]">
                  <option value="Egypt">Egypt</option>
                  <option value="Jordan">Jordan</option>
                  <option value="Morocco">Morocco</option>
                  <option value="Saudi Arabia">Saudi Arabia</option>
                  <option value="UAE">UAE</option>
                </select>
                <p data-error-for="country" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
              </div>
            </section>

            <section class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
              <h2 class="font-serif text-xl font-bold">3. Delivery Method</h2>
              <div class="mt-5 space-y-3">
                <label class="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-stone-300 bg-[#FAF6EE] p-4 has-checked:border-[#155B50] has-checked:bg-[#155B50]/5 dark:border-stone-700 dark:bg-stone-800 dark:has-checked:border-[#92D3C5]">
                  <div class="flex items-start gap-3">
                    <input type="radio" name="delivery" value="standard" data-cost="60" checked class="mt-1 accent-[#155B50]" />
                    <div>
                      <p class="text-sm font-semibold">Standard Kraft Parcel</p>
                      <p class="text-xs text-stone-600 dark:text-stone-400">Plastic-free cushioned packaging · 4-6 business days</p>
                    </div>
                  </div>
                  <span class="shrink-0 text-sm font-semibold">60 EGP</span>
                </label>

                <label class="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-stone-300 bg-[#FAF6EE] p-4 has-checked:border-[#155B50] has-checked:bg-[#155B50]/5 dark:border-stone-700 dark:bg-stone-800 dark:has-checked:border-[#92D3C5]">
                  <div class="flex items-start gap-3">
                    <input type="radio" name="delivery" value="express" data-cost="120" class="mt-1 accent-[#155B50]" />
                    <div>
                      <p class="text-sm font-semibold">Express Studio Courier</p>
                      <p class="text-xs text-stone-600 dark:text-stone-400">Tracked priority dispatch · 1-2 business days</p>
                    </div>
                  </div>
                  <span class="shrink-0 text-sm font-semibold">120 EGP</span>
                </label>
              </div>
            </section>

            <section class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
              <div class="flex items-center justify-between">
                <h2 class="font-serif text-xl font-bold">4. Payment Method</h2>
                <span class="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                  <i class="fa-solid fa-shield-halved"></i>
                  256-bit SSL
                </span>
              </div>

              <div class="mt-5 space-y-3">
                <div class="rounded-xl border border-stone-300 bg-[#FAF6EE] p-4 has-checked:border-[#155B50] has-checked:bg-[#155B50]/5 dark:border-stone-700 dark:bg-stone-800 dark:has-checked:border-[#92D3C5]">
                  <label class="flex cursor-pointer items-center justify-between gap-4">
                    <div class="flex items-start gap-3">
                      <input type="radio" name="payment" value="card" checked class="mt-1 accent-[#155B50]" />
                      <div>
                        <p class="text-sm font-semibold">Credit or Debit Card</p>
                        <p class="text-xs text-stone-600 dark:text-stone-400">Visa, Mastercard, or American Express</p>
                      </div>
                    </div>
                    <i class="fa-regular fa-credit-card text-lg text-[#155B50] dark:text-[#92D3C5]"></i>
                  </label>

                  <div id="card-fields" class="mt-4 space-y-3 border-t border-stone-200 pt-4 dark:border-stone-700">
                    <div>
                      <label for="cardName" class="mb-1.5 block text-xs font-medium">Cardholder Name</label>
                      <input id="cardName" name="cardName" type="text" placeholder="Name on card" class="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-600 dark:bg-stone-900 dark:focus:border-[#92D3C5]" />
                      <p data-error-for="cardName" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                    </div>
                    <div>
                      <label for="cardNumber" class="mb-1.5 block text-xs font-medium">Card Number</label>
                      <input id="cardNumber" name="cardNumber" type="text" inputmode="numeric" maxlength="19" placeholder="4532 1234 5678 8914" class="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-600 dark:bg-stone-900 dark:focus:border-[#92D3C5]" />
                      <p data-error-for="cardNumber" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                      <div>
                        <label for="expiry" class="mb-1.5 block text-xs font-medium">Expiry Date</label>
                        <input id="expiry" name="expiry" type="text" maxlength="5" placeholder="MM/YY" class="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-600 dark:bg-stone-900 dark:focus:border-[#92D3C5]" />
                        <p data-error-for="expiry" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                      </div>
                      <div>
                        <label for="cvc" class="mb-1.5 block text-xs font-medium">CVC</label>
                        <input id="cvc" name="cvc" type="text" inputmode="numeric" maxlength="4" placeholder="419" class="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#155B50] dark:border-stone-600 dark:bg-stone-900 dark:focus:border-[#92D3C5]" />
                        <p data-error-for="cvc" class="mt-1 hidden text-xs text-red-600 dark:text-red-400"></p>
                      </div>
                    </div>
                  </div>
                </div>

                <label class="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-stone-300 bg-[#FAF6EE] p-4 has-checked:border-[#155B50] has-checked:bg-[#155B50]/5 dark:border-stone-700 dark:bg-stone-800 dark:has-checked:border-[#92D3C5]">
                  <div class="flex items-start gap-3">
                    <input type="radio" name="payment" value="wallet" class="mt-1 accent-[#155B50]" />
                    <div>
                      <p class="text-sm font-semibold">Apple Pay / Digital Wallet</p>
                      <p class="text-xs text-stone-600 dark:text-stone-400">Express one-tap confirmation at checkout</p>
                    </div>
                  </div>
                  <i class="fa-solid fa-wallet text-lg text-stone-500 dark:text-stone-400"></i>
                </label>

                <label class="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-stone-300 bg-[#FAF6EE] p-4 has-checked:border-[#155B50] has-checked:bg-[#155B50]/5 dark:border-stone-700 dark:bg-stone-800 dark:has-checked:border-[#92D3C5]">
                  <div class="flex items-start gap-3">
                    <input type="radio" name="payment" value="cod" class="mt-1 accent-[#155B50]" />
                    <div>
                      <p class="text-sm font-semibold">Cash on Delivery</p>
                      <p class="text-xs text-stone-600 dark:text-stone-400">Pay the studio courier upon parcel arrival</p>
                    </div>
                  </div>
                  <i class="fa-solid fa-money-bill-wave text-lg text-stone-500 dark:text-stone-400"></i>
                </label>
              </div>
            </section>
          </form>

          <aside class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm lg:sticky lg:top-6 lg:col-span-4 dark:border-stone-800 dark:bg-stone-900">
            <h2 class="font-serif text-xl font-bold">Order Summary</h2>
            <div class="mt-5 space-y-4 border-b border-stone-200 pb-5 dark:border-stone-800">
              ${itemsHtml}
            </div>
            <div class="mt-5 space-y-2.5 text-sm">
              <div class="flex justify-between text-stone-600 dark:text-stone-400">
                <span>Subtotal</span>
                <span>${subtotal} EGP</span>
              </div>
              <div class="flex justify-between text-stone-600 dark:text-stone-400">
                <span>Shipping</span>
                <span id="shipping-cost">${shipping} EGP</span>
              </div>
              <div class="flex justify-between border-t border-stone-200 pt-3 text-base font-bold dark:border-stone-800">
                <span>Total</span>
                <span id="order-total">${subtotal + shipping} EGP</span>
              </div>
            </div>
            <button type="submit" form="check-form" class="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#155B50] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1a6e61] dark:bg-[#92D3C5] dark:text-[#003730] cursor-pointer">
              <span>Place Order</span>
              <i class="fa-regular fa-circle-check"></i>
            </button>
            <p id="order-message" class="mt-3 hidden rounded-xl bg-emerald-50 p-3 text-center text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"></p>
          </aside>
        </div>
      </main>

      <footer class="mt-12 border-t border-stone-200 py-6 dark:border-stone-800">
        <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-stone-500 sm:flex-row sm:px-6 dark:text-stone-400">
          <p>© 2026 San'a (صنعه) Handmade Crafts Marketplace.</p>
          <p>The Art of Making.</p>
        </div>
      </footer>
    </div>
  `;
}

export function initCheckout(container = document, cartItems = sample_cart) {
  var subtotal = cartItems.reduce(function (sum, item) {
    return sum + item.price * (item.qty || 1);
  }, 0);

  var shippingEl = container.querySelector("#shipping-cost");
  var totalEl = container.querySelector("#order-total");
  var deliveryRadios = container.querySelectorAll('input[name="delivery"]');

  deliveryRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      var cost = Number(radio.dataset.cost);
      shippingEl.textContent = cost + " EGP";
      totalEl.textContent = subtotal + cost + " EGP";
    });
  });

  var cardFields = container.querySelector("#card-fields");
  var paymentRadios = container.querySelectorAll('input[name="payment"]');

  paymentRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      if (radio.value === "card") {
        cardFields.classList.remove("hidden");
      } else {
        cardFields.classList.add("hidden");
      }
    });
  });

  var form = container.querySelector("#check-form");
  var msgBox = container.querySelector("#order-message");
  var cardNumberInput = container.querySelector("#cardNumber");
  var expiryInput = container.querySelector("#expiry");

  cardNumberInput.addEventListener("input", function (e) {
    var nums = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = nums.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  expiryInput.addEventListener("input", function (e) {
    var nums = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (nums.length >= 3) {
      e.target.value = nums.slice(0, 2) + "/" + nums.slice(2);
    } else {
      e.target.value = nums;
    }
  });

  function checkExpiry(val) {
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(val)) return false;
    var parts = val.split("/");
    var month = Number(parts[0]);
    var year = Number(parts[1]);
    var today = new Date();
    var currentYear = today.getFullYear() % 100;
    var currentMonth = today.getMonth() + 1;
    if (year > currentYear) return true;
    if (year === currentYear && month >= currentMonth) return true;
    return false;
  }

  function showError(name, text) {
    var field = container.querySelector('[name="' + name + '"]');
    var errorP = container.querySelector('[data-error-for="' + name + '"]');
    if (!field || !errorP) return;

    if (text) {
      errorP.textContent = text;
      errorP.classList.remove("hidden");
      field.classList.add("border-red-500");
    } else {
      errorP.textContent = "";
      errorP.classList.add("hidden");
      field.classList.remove("border-red-500");
    }
  }

  function val(name) {
    var field = container.querySelector('[name="' + name + '"]');
    return field ? field.value.trim() : "";
  }

  form.addEventListener("input", function (e) {
    if (e.target.name) {
      showError(e.target.name, "");
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    msgBox.classList.add("hidden");

    if (cartItems.length === 0) {
      msgBox.textContent = "Your basket is empty.";
      msgBox.classList.remove("hidden");
      return;
    }

    var ok = true;
    var firstBad = null;

    function validate(name, passed, message) {
      if (!passed) {
        showError(name, message);
        ok = false;
        if (!firstBad) firstBad = container.querySelector('[name="' + name + '"]');
      } else {
        showError(name, "");
      }
    }

    var fullName = val("fullName");
    validate("fullName", fullName.length >= 3 && !/\d/.test(fullName), "Enter your full name (letters only).");
    validate("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email")), "Enter a valid email address.");
    validate("phone", val("phone").replace(/\D/g, "").length >= 10, "Enter a valid phone number.");
    validate("street", val("street").length >= 5, "Please enter your street address.");
    validate("city", val("city").length >= 2, "Please enter your city.");
    validate("postalCode", /^\d{4,10}$/.test(val("postalCode")), "Enter a valid numeric postal code.");

    var paymentMethod = container.querySelector('input[name="payment"]:checked').value;
    if (paymentMethod === "card") {
      var cardName = val("cardName");
      validate("cardName", cardName.length >= 3 && !/\d/.test(cardName), "Enter the name on the card (letters only).");
      validate("cardNumber", /^\d{13,19}$/.test(val("cardNumber").replace(/\s+/g, "")), "Enter a valid card number.");
      validate("expiry", checkExpiry(val("expiry")), "Enter a valid future date (MM/YY).");
      validate("cvc", /^\d{3,4}$/.test(val("cvc")), "Enter 3 or 4 digits.");
    }

    if (!ok) {
      if (firstBad) {
        firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
        firstBad.focus();
      }
      return;
    }

    var orderId = "SAN-" + Math.floor(1000 + Math.random() * 9000);
    var selectedDelivery = container.querySelector('input[name="delivery"]:checked');
    var shippingCost = Number(selectedDelivery.dataset.cost);

    var userId = getUserId() || "guest";
    var ordersKey = "order:" + userId;
    var orders = JSON.parse(localStorage.getItem(ordersKey) || "[]");

    var order = {
      orderId: orderId,
      createdAt: new Date().toISOString(),
      status: "confirmed",
      currency: "EGP",
      customer: {
        id: userId,
        fullName: fullName,
        email: val("email"),
        phone: val("phone"),
      },
      items: cartItems.map(function (item) {
        return {
          id: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty || 1,
          currency: item.currency || "EGP",
          mainImage: item.mainImage,
        };
      }),
      delivery: {
        method: selectedDelivery.value,
        cost: shippingCost,
      },
      payment:
        paymentMethod === "card"
          ? {
              method: "card",
              cardName: val("cardName"),
              cardLast4: val("cardNumber").replace(/\s+/g, "").slice(-4),
            }
          : {
              method: paymentMethod,
            },
      shippingAddress: {
        street: val("street"),
        city: val("city"),
        postalCode: val("postalCode"),
        country: val("country"),
      },
      subtotal: subtotal,
      shippingCost: shippingCost,
      total: subtotal + shippingCost,
    };

    orders.push(order);
    localStorage.setItem(ordersKey, JSON.stringify(orders));

    msgBox.textContent = "Order " + orderId + " placed successfully! Thank you for supporting handmade crafts.";
    msgBox.classList.remove("hidden");
  });
}