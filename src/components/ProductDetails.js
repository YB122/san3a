export default function ProductDetails(product) {

    const categoryName = product.category
        ? product.category.charAt(0).toUpperCase() + product.category.slice(1)
        : "";

    const images = [
        product.mainImage,
        ...(product.images || [])
    ].filter((image, index, array) =>
        image && array.indexOf(image) === index
    );

    const materials = product.materials || [];
    const colors = product.colors || [];

    return `
        <section class="min-h-screen bg-[#f7f4e9] dark:bg-stone-950
                        text-stone-800 dark:text-stone-100
                        px-6 py-8 md:px-10 lg:px-12">

            <div class="max-w-7xl mx-auto grid grid-cols-1
                        lg:grid-cols-2 gap-10 lg:gap-14">

                <!-- Product Images -->
                <div class="flex flex-col gap-4"
                     data-product-gallery>

                    <!-- Main Image -->
                    <div class="overflow-hidden rounded-2xl
                                aspect-[4/3] bg-stone-200 dark:bg-stone-800">

                        <img
                            data-main-product-image
                            src="${images[0] || ""}"
                            alt="${product.name}"
                            class="w-full h-full object-cover
                                   transition-opacity duration-300"
                        >

                    </div>

                    <!-- Thumbnail Images -->
                    <div class="grid grid-cols-3 gap-4">

                        ${images.slice(0, 3).map((image, index) => `
                            <button
                                type="button"
                                data-product-image
                                onmouseenter="
                                    const gallery = this.closest('[data-product-gallery]');

                                    const mainImage = gallery.querySelector('[data-main-product-image]');

                                    mainImage.src = this.querySelector('img').src;

                                    gallery.querySelectorAll('[data-product-image]').forEach(thumbnail => {
                                        thumbnail.classList.remove('border-emerald-800', 'dark:border-emerald-400');
                                        thumbnail.classList.add('border-transparent');
                                    });

                                    this.classList.remove('border-transparent');
                                    this.classList.add('border-emerald-800', 'dark:border-emerald-400');
                                "
                                onfocus="
                                    const gallery = this.closest('[data-product-gallery]');

                                    const mainImage = gallery.querySelector('[data-main-product-image]');

                                    mainImage.src = this.querySelector('img').src;

                                    gallery.querySelectorAll('[data-product-image]').forEach(thumbnail => {
                                        thumbnail.classList.remove('border-emerald-800', 'dark:border-emerald-400');
                                        thumbnail.classList.add('border-transparent');
                                    });

                                    this.classList.remove('border-transparent');
                                    this.classList.add('border-emerald-800', 'dark:border-emerald-400');
                                "
                                class="overflow-hidden rounded-xl
                                       aspect-[4/3] border-2
                                       transition-all duration-300
                                       hover:scale-105 hover:shadow-lg
                                       hover:border-emerald-700
                                       dark:hover:border-emerald-400
                                       ${index === 0
                                           ? "border-emerald-800 dark:border-emerald-400"
                                           : "border-transparent"}"
                            >
                                <img
                                    src="${image}"
                                    alt="${product.name} image ${index + 1}"
                                    class="w-full h-full object-cover
                                           transition-opacity duration-300
                                           hover:opacity-70"
                                >
                            </button>
                        `).join("")}

                    </div>

                </div>

                <!-- Product Information -->
                <div class="flex flex-col gap-6">

                    <!-- Category and Stock -->
                    <div class="flex items-center justify-between
                                flex-wrap gap-3">

                        <span class="text-xs uppercase tracking-widest
                                     font-semibold text-[#9a7058]
                                     dark:text-[#c49a7b]">
                            ${categoryName}
                        </span>

                        <span class="rounded-full px-4 py-2 text-xs
                                     font-medium inline-flex items-center gap-2
                                     ${product.stock > 0
                                         ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                                         : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"}">

                            <span class="w-2 h-2 rounded-full
                                         ${product.stock > 0
                                             ? "bg-emerald-500"
                                             : "bg-red-500"}">
                            </span>

                            ${product.stock > 0
                                ? "In Stock · Ready to Ship"
                                : "Out of Stock"}

                        </span>

                    </div>

                    <!-- Product Name -->
                    <h1 class="font-serif text-3xl md:text-4xl
                               font-bold leading-tight
                               text-stone-900 dark:text-white">
                        ${product.name}
                    </h1>

                    <!-- Price and Rating -->
                    <div class="flex items-center justify-between
                                flex-wrap gap-3">

                        <span class="text-2xl font-semibold
                                     text-stone-900 dark:text-white">
                            ${product.price} ${product.currency || "EGP"}
                        </span>

                        <div class="text-sm text-stone-500
                                    dark:text-stone-400">

                            <i class="fa-solid fa-star
                                      text-yellow-500 mr-1"></i>

                            <span class="font-semibold text-stone-800
                                         dark:text-stone-200">
                                ${product.rating}
                            </span>

                            <span>
                                (${product.reviewCount} reviews)
                            </span>

                        </div>

                    </div>

                    <!-- Description -->
                    <p class="text-stone-600 dark:text-stone-300
                              leading-7 text-base">
                        ${product.description}
                    </p>

                    <div class="border-t border-stone-300
                                dark:border-stone-700"></div>

                    <!-- Quantity -->
                    <div class="flex items-center gap-5">

                        <span class="font-medium text-sm
                                     text-stone-800 dark:text-stone-200">
                            Quantity
                        </span>

                        <div class="flex items-center gap-5
                                    rounded-full border border-stone-300
                                    dark:border-stone-700
                                    bg-white dark:bg-stone-800
                                    px-4 py-2">

                            <button
                                type="button"
                                id="decrease-quantity"
                                class="text-stone-600 dark:text-stone-300
                                       hover:text-emerald-800
                                       dark:hover:text-emerald-400">
                                <i class="fa-solid fa-minus"></i>
                            </button>

                            <span id="product-quantity"
                                  class="text-sm font-medium
                                         text-stone-800 dark:text-white">
                                1
                            </span>

                            <button
                                type="button"
                                id="increase-quantity"
                                class="text-stone-600 dark:text-stone-300
                                       hover:text-emerald-800
                                       dark:hover:text-emerald-400">
                                <i class="fa-solid fa-plus"></i>
                            </button>

                        </div>

                    </div>

                    <!-- Action Buttons -->
                    <div class="grid grid-cols-1 sm:grid-cols-3
                                gap-3">

                        <button
                            type="button"
                            class="sm:col-span-2 rounded-full
                                   bg-emerald-900 dark:bg-emerald-700
                                   text-white py-4 px-5 font-semibold
                                   hover:bg-emerald-800
                                   dark:hover:bg-emerald-600
                                   transition-colors">
                            Add to Cart
                        </button>

                        <button
                            type="button"
                            class="rounded-full
                                   border border-emerald-900
                                   dark:border-emerald-400
                                   text-emerald-900 dark:text-emerald-400
                                   bg-transparent py-4 px-4 font-semibold
                                   hover:bg-emerald-50
                                   dark:hover:bg-emerald-900/30
                                   transition-colors">
                            <i class="fa-regular fa-heart mr-2"></i>
                            Add to Wishlist
                        </button>

                    </div>

                    <!-- Product Specifications -->
                    <div class="rounded-2xl
                                border border-stone-200
                                dark:border-stone-700
                                bg-white/80 dark:bg-stone-900
                                p-6 shadow-sm">

                        <h2 class="text-lg font-semibold mb-5
                                   text-stone-900 dark:text-white">
                            Product Specifications
                        </h2>

                        <div class="grid grid-cols-1 sm:grid-cols-2
                                    gap-6">

                            <!-- Materials -->
                            <div>
                                <h3 class="font-semibold text-sm mb-2
                                           text-stone-800 dark:text-stone-200">
                                    Materials
                                </h3>

                                <p class="text-sm text-stone-500
                                          dark:text-stone-400 leading-6">
                                    ${materials.length
                                        ? materials.join(", ")
                                        : "Not specified"}
                                </p>
                            </div>

                            <!-- Material Details -->
                            <div>
                                <h3 class="font-semibold text-sm mb-2
                                           text-stone-800 dark:text-stone-200">
                                    Material Details
                                </h3>

                                <p class="text-sm text-stone-500
                                          dark:text-stone-400 leading-6">
                                    ${product.materialDetails?.length
                                        ? product.materialDetails.join(", ")
                                        : "Not specified"}
                                </p>
                            </div>

                            <!-- Colors -->
                            <div>
                                <h3 class="font-semibold text-sm mb-2
                                           text-stone-800 dark:text-stone-200">
                                    Available Colors
                                </h3>

                                <p class="text-sm text-stone-500
                                          dark:text-stone-400 leading-6">
                                    ${colors.length
                                        ? colors.join(", ")
                                        : "Not specified"}
                                </p>
                            </div>

                            <!-- Stock -->
                            <div>
                                <h3 class="font-semibold text-sm mb-2
                                           text-stone-800 dark:text-stone-200">
                                    Available Quantity
                                </h3>

                                <p class="text-sm text-stone-500
                                          dark:text-stone-400 leading-6">
                                    ${product.stock ?? 0} items
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    `;
}