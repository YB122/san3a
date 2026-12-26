export default function CollectionCard(category) {
    return `
        <div class="relative group overflow-hidden rounded-2xl">

            <!-- Category Image -->
            <img
                src="${category.image}"
                alt="${category.name}"
                class="w-full h-64 object-cover
                       transition-transform duration-500
                       group-hover:scale-110"
            >

            <!-- Gradient Overlay -->
            <div class="absolute inset-0
                        bg-gradient-to-t from-black/80
                        via-black/20 to-transparent">
            </div>

            <!-- Category Information -->
            <div class="absolute bottom-0 left-0 p-5 text-white">

                <h3 class="text-2xl font-bold mb-2">
                    ${category.name}
                </h3>

                <p class="text-sm text-white/90 leading-6 pr-14">
                    ${category.description}
                </p>

                <!-- Arrow Button -->
                <button
                    type="button"
                    class="absolute bottom-5 right-5
                           w-8 h-8 rounded-full
                           bg-[#f7f4e9] text-stone-900
                           flex items-center justify-center
                           text-xl
                           hover:scale-110
                           transition-transform"
                    aria-label="View ${category.name} collection"
                >
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>

        </div>
    `;
}