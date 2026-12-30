import { ProductCard } from "../components/ProductCard.js";

export default function Wishlist(wishlistItems) {

    // Empty Wishlist State
    if (wishlistItems.length === 0) {
        return `
            <main class="min-h-screen bg-[#f5f1e6] px-6 py-7 md:px-12
                        dark:bg-[#131311]">

                <div class="mb-6 border-b border-[#ded8c9] pb-5
                            dark:border-[#2B2C26]">

                    <div class="mb-2 flex items-center gap-2 text-sm
                                text-[#777366] dark:text-[#A6A69C]">
                        <span>Home</span>
                        <span>/</span>
                        <span>Wishlist</span>
                    </div>

                    <h1 class="font-serif text-2xl font-bold
                               text-[#292820] dark:text-[#E7E5DC]">
                        My Wishlist
                    </h1>

                </div>

                <section class="flex min-h-[60vh] flex-col
                                items-center justify-center text-center">

                    <div class="mb-6 flex h-24 w-24 items-center
                                justify-center rounded-full
                                bg-[#e9e3d5] dark:bg-[#25271F]">

                        <i class="fa-regular fa-heart
                                  text-4xl text-[#075e50]
                                  dark:text-[#9AD9CD]"></i>

                    </div>

                    <h2 class="mb-4 font-serif text-3xl font-bold
                               text-[#292820] dark:text-[#E7E5DC]">
                        Your Wishlist is Empty
                    </h2>

                    <p class="max-w-md text-base leading-7
                              text-[#777366] dark:text-[#A6A69C]">
                        Save the handmade pieces you love and find
                        them here whenever you need them.
                    </p>

                    <button type="button"
                        class="mt-8 rounded-full border border-[#8a9b8d]
                               bg-transparent px-8 py-4 font-semibold
                               text-[#315e51] transition-all duration-300
                               hover:border-[#075e50] hover:bg-[#075e50]
                               hover:text-white
                               dark:border-[#9AD9CD] dark:text-[#9AD9CD]
                               dark:hover:bg-[#75CDBB]
                               dark:hover:text-[#17201B]">

                        Continue Shopping

                    </button>

                </section>

            </main>
        `;
    }

    // Generate Wishlist Product Cards
    const productsHTML = wishlistItems.map(item => {

        const product = item.product;

        return `
            <div class="wishlist-card relative">

                <div class="wishlist-product [&>article>div>span]:hidden"
                     data-product-id="${product.id}">
                    ${ProductCard(product)}
                </div>

                <!-- Filled Wishlist Heart -->
                <button type="button"
                    data-action="remove"
                    data-product-id="${product.id}"
                    aria-label="Remove ${product.name} from wishlist"
                    class="absolute right-5 top-5 z-10
                           flex h-8 w-8 items-center justify-center
                           rounded-full border border-[#D2C5AD]
                           bg-[#F7F3E8]/95
                           dark:border-[#3F4946]
                           dark:bg-[#13140F]/95
                           transition-transform duration-200
                           hover:scale-110">

                    <i class="fa-solid fa-heart text-[16px]
                              text-[#904C2D]"
                       aria-hidden="true"></i>

                </button>

            </div>
        `;

    }).join("");

    return `
        <main class="min-h-screen bg-[#f5f1e6] px-6 py-7 md:px-12
                    dark:bg-[#131311]">

            <div class="mb-6 border-b border-[#ded8c9] pb-5
                        dark:border-[#2B2C26]">

                <div class="mb-2 flex items-center gap-2 text-sm
                            text-[#777366] dark:text-[#A6A69C]">

                    <span>Home</span>
                    <span>/</span>
                    <span>Wishlist</span>

                </div>

                <h1 class="font-serif text-2xl font-bold
                           text-[#292820] dark:text-[#E7E5DC]">
                    My Wishlist
                </h1>

            </div>

            <section>

                <div class="mb-6 flex items-center justify-between">

                    <h2 class="font-serif text-2xl font-semibold
                               text-[#292820] dark:text-[#E7E5DC]">
                        Saved Items
                    </h2>

                    <span class="text-sm text-[#777366]
                                 dark:text-[#A6A69C]">
                        ${wishlistItems.length} Items
                    </span>

                </div>

                <div class="grid grid-cols-1 gap-6
                            sm:grid-cols-2
                            lg:grid-cols-3
                            xl:grid-cols-4">

                    ${productsHTML}

                </div>

            </section>

        </main>
    `;
}