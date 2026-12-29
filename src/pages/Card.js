export default function Card(cartItems) {

    // Empty Cart State
    if (cartItems.length === 0) {
        return `
            <main class="min-h-screen bg-[#f5f1e6] px-6 py-7 md:px-12
                         dark:bg-[#131311]">

                <!-- Page Header -->
                <div class="mb-6 border-b border-[#ded8c9] pb-5
                            dark:border-[#2B2C26]">

                    <div class="mb-2 flex items-center gap-2 text-sm
                                text-[#777366] dark:text-[#A6A69C]">
                        <span>Home</span>
                        <span>/</span>
                        <span>Shopping Cart</span>
                    </div>

                    <h1 class="font-serif text-3xl font-bold
                               text-[#292820] dark:text-[#E7E5DC]">
                        Your Basket
                    </h1>

                </div>

                <!-- Empty Cart Message -->
                <section class="flex min-h-[60vh] flex-col
                                items-center justify-center text-center">

                    <div class="mb-6 flex h-24 w-24 items-center
                                justify-center rounded-full
                                bg-[#e9e3d5] dark:bg-[#25271F]">

                        <i class="fa-solid fa-basket-shopping
                                  text-4xl text-[#075e50]
                                  dark:text-[#9AD9CD]"></i>

                    </div>

                    <h2 class="mb-4 font-serif text-3xl font-bold
                               text-[#292820] dark:text-[#E7E5DC]">
                        Your Basket is Empty
                    </h2>

                    <p class="max-w-md text-base leading-7
                              text-[#777366] dark:text-[#A6A69C]">
                        Every handmade piece has a story. Discover
                        something special and bring a little
                        craftsmanship into your home.
                    </p>

                    <!-- Continue Shopping Button -->
                    <button type="button"
                      class="mt-8 rounded-full border border-[#8a9b8d]
                       bg-transparent px-8 py-4 font-semibold
                       text-[#315e51] transition-all duration-300
                       hover:bg-[#075e50] hover:text-white
                       hover:border-[#075e50]
                       dark:border-[#9AD9CD] dark:text-[#9AD9CD]
                       dark:hover:bg-[#75CDBB] dark:hover:text-[#17201B]">

                      Continue Shopping

                    </button>

                </section>

            </main>
        `;
    }


    // Generate cart product cards dynamically
    const productsHTML = cartItems.map(item => {

        const product = item.product;
        const maker = item.maker;
        const quantity = item.quantity;

        const image = product.mainImage || product.images?.[0];
        const itemTotal = product.price * quantity;

        return `
            <div class="flex flex-col gap-4 rounded-2xl border border-[#e6e0d3]
                        bg-[#fffefa] p-4 shadow-sm
                        sm:flex-row sm:items-center
                        dark:border-[#2B2C26] dark:bg-[#1B1C17]">

                <img
                    src="${image}"
                    alt="${product.name}"
                    class="h-24 w-24 shrink-0 rounded-xl object-cover"
                />

                <div class="min-w-0 flex-1">

                    <p class="mb-1 text-sm text-[#8b7562]
                              dark:text-[#C7A18B]">
                        ${maker ? maker.name : ""}
                        ${maker ? `· ${maker.location.split(",")[0]}` : ""}
                    </p>

                    <h2 class="text-lg font-semibold text-[#302e28]
                               dark:text-[#E7E5DC]">
                        ${product.name}
                    </h2>

                    <p class="mt-1 text-sm text-[#777366]
                              dark:text-[#A6A69C]">
                        Unit price: ${product.price} ${product.currency}
                    </p>

                </div>

                <div class="flex items-center justify-between gap-5
                            sm:justify-end">

                    <!-- Quantity Controls -->
                    <div class="flex items-center gap-4 rounded-full border
                                border-[#e4dfd2] bg-[#f8f5eb] px-3 py-2 text-sm
                                dark:border-[#2B2C26] dark:bg-[#13130F]
                                dark:text-[#E7E5DC]">

                        <button
                            type="button"
                            aria-label="Decrease quantity"
                            data-action="decrease"
                            data-product-id="${product.id}"
                            class="text-sm transition hover:text-[#075e50]
                                   dark:hover:text-[#9AD9CD]">

                            <i class="fa-solid fa-minus"></i>

                        </button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            aria-label="Increase quantity"
                            data-action="increase"
                            data-product-id="${product.id}"
                            class="text-sm transition hover:text-[#075e50]
                                   dark:hover:text-[#9AD9CD]">

                            <i class="fa-solid fa-plus"></i>

                        </button>

                    </div>

                    <!-- Product Total -->
                    <p class="whitespace-nowrap font-semibold text-[#302e28]
                              dark:text-[#E7E5DC]">
                        ${itemTotal} ${product.currency}
                    </p>

                    <!-- Remove Product -->
                    <button
                        type="button"
                        aria-label="Remove product"
                        data-action="remove"
                        data-product-id="${product.id}"
                        class="flex h-10 w-10 shrink-0 items-center justify-center
                               rounded-full border border-[#e4dfd2] text-[#777366]
                               transition hover:text-red-600
                               dark:border-[#2B2C26] dark:text-[#A6A69C]
                               dark:hover:text-red-400">

                        <i class="fa-regular fa-trash-can"></i>

                    </button>

                </div>
            </div>
        `;
    }).join("");


    // Calculate subtotal
    const subtotal = cartItems.reduce((total, item) => {
        return total + (item.product.price * item.quantity);
    }, 0);

    const currency = cartItems[0]?.product.currency || "EGP";


    return `
    <main class="min-h-screen bg-[#f5f1e6] px-6 py-7 md:px-12
                 dark:bg-[#131311]">

      <!-- Page Header -->
      <div class="mb-6 flex flex-col gap-4 border-b border-[#ded8c9] pb-5
                  sm:flex-row sm:items-end sm:justify-between
                  dark:border-[#2B2C26]">

        <div>

          <div class="mb-2 flex items-center gap-2 text-sm text-[#777366]
                      dark:text-[#A6A69C]">
            <span>Home</span>
            <span>/</span>
            <span>Shopping Cart</span>
          </div>

          <h1 class="font-serif text-3xl font-bold text-[#292820]
                     dark:text-[#E7E5DC]">
            Your Basket
          </h1>

        </div>

      </div>


      <!-- Cart Layout -->
      <div class="grid grid-cols-1 items-start gap-8
                  lg:grid-cols-[2fr_0.95fr]">

        <!-- Cart Products -->
        <section class="flex flex-col gap-4">

            ${productsHTML}

        </section>


        <!-- Order Summary -->
        <aside class="rounded-2xl border border-[#e6e0d3] bg-[#fffefa]
                      p-6 shadow-sm
                      dark:border-[#2B2C26] dark:bg-[#1B1C17]">

          <h2 class="mb-7 font-serif text-2xl font-bold text-[#292820]
                     dark:text-[#E7E5DC]">
            Order Summary
          </h2>

          <div class="flex items-center justify-between text-sm
                      text-[#777366] dark:text-[#A6A69C]">

            <span>Subtotal</span>

            <span class="font-medium text-[#302e28]
                         dark:text-[#E7E5DC]">
              ${subtotal.toLocaleString()} ${currency}
            </span>

          </div>

          <div class="mt-5 flex items-center justify-between gap-2 text-sm
                      text-[#777366] dark:text-[#A6A69C]">

            <span>Shipping</span>

            <span class="font-medium text-[#302e28]
                         dark:text-[#E7E5DC]">
              Calculated at checkout
            </span>

          </div>

          <div class="my-6 border-t border-[#e6e0d3]
                      dark:border-[#2B2C26]"></div>

          <div class="flex items-center justify-between gap-3">

            <span class="text-lg font-semibold text-[#302e28]
                         dark:text-[#E7E5DC]">
              Grand Total
            </span>

            <span class="text-2xl font-bold text-[#292820]
                         dark:text-[#E7E5DC]">
              ${subtotal.toLocaleString()} ${currency}
            </span>

          </div>

          <!-- Checkout Button -->
          <button type="button"
            class="mt-7 flex w-full items-center justify-center gap-2
                   rounded-full bg-[#075e50] px-5 py-4 font-semibold
                   text-white transition hover:bg-[#064b40]
                   dark:bg-[#75CDBB] dark:text-[#17201B]
                   dark:hover:bg-[#8ADBCB]">

            Proceed to Checkout

            <i class="fa-solid fa-arrow-right-long"></i>

          </button>

          <!-- Continue Shopping -->
          <button type="button"
            class="mt-3 w-full rounded-full border border-[#8a9b8d]
                   bg-transparent px-5 py-4 font-semibold text-[#315e51]
                   transition hover:bg-[#f5f1e6]
                   dark:border-[#9AD9CD] dark:text-[#9AD9CD]
                   dark:hover:bg-[#25271F]">

            Continue Shopping

          </button>

          <!-- Trust Message -->
          <div class="mt-6 border-t border-[#e6e0d3] pt-5
                      dark:border-[#2B2C26]">

            <p class="flex items-center gap-2 text-sm text-[#777366]
                      dark:text-[#A6A69C]">

              <span class="material-symbols-outlined text-[#075e50]
                           dark:text-[#9AD9CD]">
                verified
              </span>

              Packed with care by our partner workshops.

            </p>

          </div>

        </aside>

      </div>
    </main>
    `;
}