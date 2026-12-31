import { context, contextLoadPromise } from "../Context.js";
import { ProductCard } from "../components/ProductCard.js";
import {
  addToCart,
  addToWishlist,
  getWishlistItems,
  removeFromWishlist,
} from "../components/NavBar.js";
import {
  showAddToCartToast,
  showWishlistToast,
} from "../components/Toast.js";

export default function Product() {
  return `
    <main id="catalog" class="min-h-[60vh] bg-[#F7F3E8] text-[#292A25] dark:bg-[#13140F] dark:text-[#E4E3DB]">
      <section class="border-b border-[#D2C5AD] bg-[#EFE1C7] dark:border-[#3F4946] dark:bg-[#1F201B]">
        <div class="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-8 md:px-6 md:py-10 lg:px-12 lg:py-16">
          <nav aria-label="Breadcrumb" class="flex items-center gap-2 font-[Spline_Sans_Mono] text-[12px] text-[#605E56] dark:text-[#BFC9C5]">
            <a href="#home" class="hover:text-[#155B50] dark:hover:text-[#92D3C5]">Home</a>
            <span aria-hidden="true">/</span>
            <span>Shop</span>
            <span aria-hidden="true">/</span>
            <span class="text-[#155B50] dark:text-[#92D3C5]">Handmade Crafts</span>
          </nav>

          <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div class="flex max-w-2xl flex-col gap-2">
              <h1 class="font-[Gelasio] text-[28px] font-semibold leading-[34px] text-[#292A25] md:text-[36px] md:leading-[44px] dark:text-[#E4E3DB]">
                Handcrafted Products
              </h1>
              <p class="max-w-xl text-[14px] leading-[22px] text-[#605E56] md:text-[16px] md:leading-[26px] dark:text-[#BFC9C5]">
                Discover ceramics, pottery, accessories, crochet, and woodworks shaped in small batches by independent makers.
              </p>
            </div>
            <p id="results-count" class="shrink-0 font-[Spline_Sans_Mono] text-[12px] tabular-nums text-[#605E56] dark:text-[#BFC9C5]">
              Catalog products
            </p>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-[1440px] px-4 py-6 md:px-6 md:py-8 lg:px-12 lg:py-14">
        <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <div class="flex items-center justify-between lg:hidden">
            <button id="mobile-filter-toggle" type="button" aria-expanded="false" aria-controls="filter-sidebar" class="inline-flex items-center gap-2 rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-4 py-2.5 text-[14px] font-bold text-[#292A25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">tune</span>
              Filters
            </button>
          </div>

          <button id="filter-drawer-backdrop" type="button" aria-label="Close filters" hidden class="fixed inset-0 z-40 bg-black/50 lg:hidden"></button>

          <aside id="filter-sidebar" aria-labelledby="filter-title" tabindex="-1" class="hidden flex-col gap-5 rounded-lg border border-[#D2C5AD]/70 bg-[#FEFCF7] p-5 lg:col-span-3 lg:flex lg:gap-7 lg:p-6 dark:border-[#3F4946]/70 dark:bg-[#1B1C17]">
            <div class="flex items-center justify-between border-b border-[#D2C5AD]/70 pb-3 dark:border-[#3F4946]/70">
              <h2 id="filter-title" class="text-[18px] font-bold text-[#292A25] dark:text-[#E4E3DB]">Filter Pieces</h2>
              <div class="flex items-center gap-3">
                <button id="sidebar-reset-btn" type="button" class="text-[12px] font-bold text-[#155B50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50] dark:text-[#92D3C5]">Reset all</button>
                <button id="mobile-filter-close" type="button" aria-label="Close filters" class="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#292A25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50] lg:hidden dark:text-[#E4E3DB]">
                  <span class="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
              </div>
            </div>

            <fieldset class="flex flex-col gap-2.5 lg:gap-3">
              <legend class="mb-1 text-[16px] font-bold text-[#292A25] dark:text-[#E4E3DB]">Category</legend>
              <div id="category-filter-options" class="flex flex-col gap-2.5 lg:gap-3"></div>
            </fieldset>

            <fieldset class="flex flex-col gap-2.5 border-t border-[#D2C5AD]/60 pt-4 lg:gap-3 dark:border-[#3F4946]/60">
              <legend class="mb-1 text-[16px] font-bold text-[#292A25] dark:text-[#E4E3DB]">Material</legend>
              <div id="material-filter-options" class="flex flex-col gap-2.5 lg:gap-3"></div>
            </fieldset>

            <div class="flex flex-col gap-3 border-t border-[#D2C5AD]/60 pt-4 dark:border-[#3F4946]/60">
              <div class="flex items-center justify-between">
                <label for="price-range" class="text-[16px] font-bold">Max Price</label>
                <span id="price-range-value" class="font-[Spline_Sans_Mono] text-[12px] text-[#155B50] dark:text-[#92D3C5]">EGP</span>
              </div>
              <input id="price-range" type="range" min="0" max="2000" step="50" value="2000" class="w-full accent-[#155B50]">
            </div>

            <div class="flex flex-col gap-2 border-t border-[#D2C5AD]/60 pt-4 dark:border-[#3F4946]/60">
              <label for="rating-filter" class="text-[16px] font-bold">Minimum rating</label>
              <select id="rating-filter" class="w-full rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-4 py-2.5 text-[14px] text-[#292A25] outline-none focus:border-[#155B50] focus:ring-1 focus:ring-[#155B50] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]">
                <option value="0">All ratings</option>
                <option value="4">4 stars &amp; up</option>
                <option value="4.5">4.5 stars &amp; up</option>
                <option value="4.8">4.8 stars &amp; up</option>
              </select>
            </div>

            <fieldset class="flex flex-col gap-2.5 border-t border-[#D2C5AD]/60 pt-4 lg:gap-3 dark:border-[#3F4946]/60">
              <legend class="mb-1 text-[16px] font-bold text-[#292A25] dark:text-[#E4E3DB]">Availability</legend>
              <label class="flex items-center gap-3 text-[14px]"><input id="availability-in-stock" type="checkbox" checked class="accent-[#155B50]">In Stock Only</label>
            </fieldset>
            <button id="mobile-filter-apply" type="button" class="w-full rounded-full bg-[#155B50] px-5 py-3 text-[14px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50] lg:hidden dark:bg-[#92D3C5] dark:text-[#003730]">
              Apply filters
            </button>
          </aside>

          <div class="flex flex-col gap-5 lg:col-span-9">
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div class="relative">
                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[18px] text-[#605E56] dark:text-[#BFC9C5]" aria-hidden="true">search</span>
                <input id="catalog-search-input" type="search" aria-label="Search products or makers..." placeholder="Search products or makers..." class="w-full rounded-full border border-[#D2C5AD] bg-[#FEFCF7] py-2.5 pl-11 pr-4 text-[14px] text-[#292A25] outline-none focus:border-[#155B50] focus:ring-1 focus:ring-[#155B50] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]">
              </div>
              <div class="flex items-center gap-3">
                <label for="sort-select" class="shrink-0 text-[12px] font-bold text-[#605E56] dark:text-[#BFC9C5]">Sort by</label>
                <select id="sort-select" class="min-w-40 rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-4 py-2.5 text-[14px] text-[#292A25] outline-none dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            <div id="active-filters-bar" class="flex min-h-0 flex-wrap items-center gap-2"></div>

            <div id="catalog-grid" class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4" aria-live="polite">
              <p class="col-span-full rounded-lg border border-[#D2C5AD] bg-[#FEFCF7] p-8 text-center text-[14px] text-[#605E56] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#BFC9C5]">
                Product catalog loading area
              </p>
            </div>

            <div id="empty-state" hidden class="rounded-lg border border-[#D2C5AD] bg-[#FEFCF7] p-8 text-center dark:border-[#3F4946] dark:bg-[#1B1C17]">
              <h2 class="text-[24px] font-semibold">No products match</h2>
              <p class="mt-2 text-[14px] text-[#605E56] dark:text-[#BFC9C5]">Try clearing a filter or widening your search.</p>
              <button id="empty-reset-btn" type="button" class="mt-4 rounded-full bg-[#155B50] px-5 py-2.5 text-[14px] font-bold text-white dark:bg-[#92D3C5] dark:text-[#003730]">Clear All Filters</button>
            </div>

            <nav id="pagination-nav" aria-label="Pagination" class="flex w-full max-w-full items-center justify-between gap-1 border-t border-[#D2C5AD] pt-5 dark:border-[#3F4946]">
              <button id="prev-page-btn" type="button" aria-label="Previous page" class="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-2 py-2 text-[12px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50] dark:border-[#3F4946] dark:bg-[#1B1C17]">
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">chevron_left</span>
                <span class="hidden sm:inline">Previous</span>
              </button>
              <div id="page-numbers" class="flex min-w-0 items-center justify-center gap-1"></div>
              <button id="next-page-btn" type="button" aria-label="Next page" class="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-2 py-2 text-[12px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50] dark:border-[#3F4946] dark:bg-[#1B1C17]">
                <span class="hidden sm:inline">Next</span>
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">chevron_right</span>
              </button>
            </nav>
          </div>
        </div>
      </section>
    </main>
  `;
}

export async function setupProductPage() {
  const toggle = document.getElementById("mobile-filter-toggle");
  const sidebar = document.getElementById("filter-sidebar");
  const backdrop = document.getElementById("filter-drawer-backdrop");
  const closeButton = document.getElementById("mobile-filter-close");
  const applyButton = document.getElementById("mobile-filter-apply");
  const grid = document.getElementById("catalog-grid");
  let previousFocus = null;
  let drawerOpen = false;

  const closeMobileDrawer = () => {
    if (!drawerOpen || !sidebar || !toggle || !backdrop) return;
    drawerOpen = false;
    sidebar.classList.remove(
      "fixed",
      "inset-y-0",
      "left-0",
      "z-50",
      "h-dvh",
      "max-h-dvh",
      "w-[min(88vw,22rem)]",
      "overflow-y-auto",
      "rounded-none",
      "shadow-2xl",
    );
    sidebar.classList.add("hidden");
    sidebar.removeAttribute("role");
    sidebar.removeAttribute("aria-modal");
    backdrop.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    window.removeEventListener("resize", closeOnDesktopResize);
    sidebar.removeEventListener("keydown", trapDrawerFocus);
    if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
      previousFocus.focus();
    }
    previousFocus = null;
  };

  const closeOnDesktopResize = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      closeMobileDrawer();
    }
  };

  const trapDrawerFocus = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMobileDrawer();
      return;
    }
    if (event.key !== "Tab" || !sidebar) return;

    const focusable = [...sidebar.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )].filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      sidebar.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (toggle && sidebar && backdrop) {
    toggle.addEventListener("click", () => {
      if (drawerOpen) return;
      drawerOpen = true;
      previousFocus = document.activeElement;
      sidebar.classList.remove("hidden");
      sidebar.classList.add(
        "fixed",
        "inset-y-0",
        "left-0",
        "z-50",
        "h-dvh",
        "max-h-dvh",
        "w-[min(88vw,22rem)]",
        "overflow-y-auto",
        "rounded-none",
        "shadow-2xl",
      );
      sidebar.setAttribute("role", "dialog");
      sidebar.setAttribute("aria-modal", "true");
      backdrop.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      sidebar.addEventListener("keydown", trapDrawerFocus);
      window.addEventListener("resize", closeOnDesktopResize);
      closeButton?.focus();
    });
  }

  closeButton?.addEventListener("click", closeMobileDrawer);
  applyButton?.addEventListener("click", closeMobileDrawer);
  backdrop?.addEventListener("click", closeMobileDrawer);

  if (!grid) return;

  try {
    await contextLoadPromise;

    const state = {
category:new URLSearchParams(window.location.hash.split("?")[1] || "").get("category") || "all",
      materials: [],
      maxPrice: 2000,
      inStockOnly: true,
      minRating: 0,
      search: "",
      sort: "featured",
      page: 1,
    };
    const favoriteIds = getWishlistItems();
    const PAGE_SIZE = 12;

    const categoryOptions = document.getElementById("category-filter-options");
    const materialOptions = document.getElementById("material-filter-options");
    const priceRange = document.getElementById("price-range");
    const priceRangeValue = document.getElementById("price-range-value");
    const availability = document.getElementById("availability-in-stock");
    const ratingFilter = document.getElementById("rating-filter");
    const searchInput = document.getElementById("catalog-search-input");
    const sortSelect = document.getElementById("sort-select");
    const activeFiltersBar = document.getElementById("active-filters-bar");
    const resultsCount = document.getElementById("results-count");
    const emptyState = document.getElementById("empty-state");
    const paginationNav = document.getElementById("pagination-nav");

    const formatPrice = (price) =>
      `EGP ${Number(price).toLocaleString("en-EG")}`;

    const renderCategoryOptions = () => {
      if (!categoryOptions) return;
      const allCategories = [
        { id: "all", name: "All Categories" },
        ...context.categories,
      ];
      categoryOptions.innerHTML = allCategories.map((category) => `
        <label class="flex items-center gap-3 text-[14px]">
          <input type="radio" name="category" value="${category.id}" ${state.category === category.id ? "checked" : ""} class="accent-[#155B50]">
          ${category.name}
        </label>
      `).join("");
    };

    const renderMaterialOptions = () => {
      if (!materialOptions) return;
      const materials = [...new Set(context.products.flatMap((product) =>
        Array.isArray(product.materials) ? product.materials : [],
      ))].sort();
      materialOptions.innerHTML = materials.map((material) => `
        <label class="flex items-center gap-3 text-[14px]">
          <input type="checkbox" value="${material}" ${state.materials.includes(material) ? "checked" : ""} class="material-checkbox accent-[#155B50]">
          ${material}
        </label>
      `).join("");
    };

    const makerName = (product) =>
      context.makers.find((maker) => maker.id === product.makerId)?.name ?? "";

    const getFilteredProducts = () => {
      const search = state.search.toLowerCase();
      const filtered = context.products.filter((product) => {
        if (state.category !== "all" && product.category !== state.category) return false;
        if (state.materials.length &&
            !state.materials.some((material) => product.materials?.includes(material))) return false;
        if (Number(product.price) > state.maxPrice) return false;
        if (state.inStockOnly && Number(product.stock) <= 0) return false;
        if (Number(product.rating) < state.minRating) return false;
        if (search &&
            !`${product.name} ${product.description ?? ""} ${makerName(product)}`
              .toLowerCase()
              .includes(search)) return false;
        return true;
      });

      if (state.sort === "price-asc") {
        return filtered.sort((a, b) => Number(a.price) - Number(b.price));
      }
      if (state.sort === "price-desc") {
        return filtered.sort((a, b) => Number(b.price) - Number(a.price));
      }
      if (state.sort === "newest") {
        return [...filtered].reverse();
      }
      return filtered.sort((a, b) =>
        Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      );
    };

    const renderChips = () => {
      if (!activeFiltersBar) return;
      const chips = [];
      if (state.category !== "all") {
        const category = context.categories.find((item) => item.id === state.category);
        chips.push({ type: "category", label: category?.name ?? state.category });
      }
      state.materials.forEach((material) =>
        chips.push({ type: "material", value: material, label: material }),
      );
      if (state.maxPrice < 2000) {
        chips.push({ type: "price", label: `Up to ${formatPrice(state.maxPrice)}` });
      }
      if (state.inStockOnly) {
        chips.push({ type: "availability", label: "In stock" });
      }
      if (state.minRating > 0) {
        chips.push({ type: "rating", label: `${state.minRating} stars & up` });
      }

      activeFiltersBar.innerHTML = chips.map((chip) => `
        <button type="button" data-chip-type="${chip.type}" ${chip.value ? `data-chip-value="${chip.value}"` : ""} class="inline-flex items-center gap-1 rounded-full border border-[#D2C5AD] bg-[#EFE1C7] px-3 py-1 text-[12px] font-bold text-[#292A25] dark:border-[#3F4946] dark:bg-[#292A25] dark:text-[#E4E3DB]">
          ${chip.label}
          <span class="material-symbols-outlined text-[14px]" aria-hidden="true">close</span>
        </button>
      `).join("");
    };

    const renderCatalog = () => {
      const filtered = getFilteredProducts();
      const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
      if (state.page > totalPages && totalPages > 0) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const pageProducts = filtered.slice(start, start + PAGE_SIZE);
      grid.innerHTML = pageProducts
        .map((product) =>
          ProductCard(product, "", favoriteIds.includes(String(product.id))),
        )
        .join("");
      grid.toggleAttribute("hidden", filtered.length === 0);
      emptyState?.toggleAttribute("hidden", filtered.length !== 0);
      paginationNav?.toggleAttribute("hidden", filtered.length === 0);
      renderPagination(filtered.length);
      if (resultsCount) {
        resultsCount.textContent = filtered.length === 0
          ? "0 products"
          : `Showing ${start + 1}-${Math.min(start + PAGE_SIZE, filtered.length)} of ${filtered.length} products`;
      }
      renderChips();
    };

    const renderPagination = (totalItems) => {
      const totalPages = Math.ceil(totalItems / PAGE_SIZE);
      const pageNumbers = document.getElementById("page-numbers");
      const prevPageButton = document.getElementById("prev-page-btn");
      const nextPageButton = document.getElementById("next-page-btn");

      if (pageNumbers) {
        pageNumbers.innerHTML = Array.from({ length: totalPages }, (_, index) => index + 1)
          .map((page) => `
            <button type="button" data-page="${page}" aria-current="${page === state.page ? "page" : "false"}" aria-label="Go to page ${page}" class="${page === state.page ? "bg-[#155B50] text-white dark:bg-[#92D3C5] dark:text-[#003730]" : "border border-[#D2C5AD] bg-[#FEFCF7] text-[#292A25] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]"} h-9 min-w-9 rounded-full px-2 text-[12px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50]">
              ${page}
            </button>
          `).join("");
      }
      if (prevPageButton) prevPageButton.disabled = state.page <= 1;
      if (nextPageButton) nextPageButton.disabled = state.page >= totalPages;
    };

    const resetFilters = () => {
      state.category = "all";
      state.materials = [];
      state.maxPrice = 2000;
      state.inStockOnly = true;
      state.minRating = 0;
      state.search = "";
      state.sort = "featured";
      state.page = 1;
      if (priceRange) priceRange.value = "2000";
      if (priceRangeValue) priceRangeValue.textContent = "Up to EGP 2,000";
      if (availability) availability.checked = true;
      if (ratingFilter) ratingFilter.value = "0";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "featured";
      renderCategoryOptions();
      renderMaterialOptions();
      renderCatalog();
    };

    renderCategoryOptions();
    renderMaterialOptions();

    categoryOptions?.addEventListener("change", (event) => {
      if (event.target.name !== "category") return;
      state.category = event.target.value;
      state.page = 1;
      renderCatalog();
    });

    materialOptions?.addEventListener("change", () => {
      state.materials = [...materialOptions.querySelectorAll(".material-checkbox:checked")]
        .map((input) => input.value);
      state.page = 1;
      renderCatalog();
    });

    priceRange?.addEventListener("input", () => {
      state.maxPrice = Number(priceRange.value);
      if (priceRangeValue) {
        priceRangeValue.textContent = `Up to ${formatPrice(state.maxPrice)}`;
      }
      state.page = 1;
      renderCatalog();
    });

    availability?.addEventListener("change", () => {
      state.inStockOnly = availability.checked;
      state.page = 1;
      renderCatalog();
    });

    ratingFilter?.addEventListener("change", () => {
      state.minRating = Number(ratingFilter.value);
      state.page = 1;
      renderCatalog();
    });

    searchInput?.addEventListener("input", () => {
      state.search = searchInput.value.trim();
      state.page = 1;
      renderCatalog();
    });

    sortSelect?.addEventListener("change", () => {
      state.sort = sortSelect.value;
      state.page = 1;
      renderCatalog();
    });

    document.getElementById("sidebar-reset-btn")?.addEventListener("click", resetFilters);
    document.getElementById("empty-reset-btn")?.addEventListener("click", resetFilters);

    document.getElementById("prev-page-btn")?.addEventListener("click", () => {
      if (state.page <= 1) return;
      state.page -= 1;
      renderCatalog();
    });

    document.getElementById("next-page-btn")?.addEventListener("click", () => {
      const totalPages = Math.ceil(getFilteredProducts().length / PAGE_SIZE);
      if (state.page >= totalPages) return;
      state.page += 1;
      renderCatalog();
    });

    document.getElementById("page-numbers")?.addEventListener("click", (event) => {
      const pageButton = event.target.closest("[data-page]");
      if (!pageButton) return;
      state.page = Number(pageButton.dataset.page);
      renderCatalog();
    });

    grid.addEventListener("click", (event) => {
      const favoriteButton = event.target.closest("[data-favorite-toggle]");
      if (favoriteButton) {
        const productId = favoriteButton.dataset.productId;
        const isFavorite = favoriteIds.includes(productId);
        const product = context.products.find(
          (item) => String(item.id) === productId,
        );
        if (!product) {
          throw new Error(`Product not found: ${productId}`);
        }

        if (isFavorite) {
          removeFromWishlist(productId);
          favoriteIds.splice(favoriteIds.indexOf(productId), 1);
        } else {
          addToWishlist(productId);
          favoriteIds.push(productId);
        }
        showWishlistToast({
          title: isFavorite ? "Removed from Wishlist" : "Saved to Wishlist",
          message: `${product.name} ${isFavorite ? "removed from" : "added to"} your wishlist.`,
        });
        renderCatalog();
        return;
      }

      const addToCartButton = event.target.closest("[data-add-to-cart]");
      if (addToCartButton) {
        const product = context.products.find(
          (item) => String(item.id) === addToCartButton.dataset.productId,
        );
        if (!product) {
          throw new Error(`Product not found: ${addToCartButton.dataset.productId}`);
        }

        addToCart(product.id);
        showAddToCartToast({
          message: `${product.name} added to your cart.`,
        });
        return;
      }

      const card = event.target.closest("article");
      if (card && card.dataset.productId) {
        window.location.hash = `#product/${encodeURIComponent(card.dataset.productId)}`;
      }
    });

    grid.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("button")) return;
      const card = target.closest("article");
      if (card && card.dataset.productId) {
        event.preventDefault();
        window.location.hash = `#product/${encodeURIComponent(card.dataset.productId)}`;
      }
    });

    activeFiltersBar?.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-chip-type]");
      if (!chip) return;
      const type = chip.dataset.chipType;
      if (type === "category") {
        state.category = "all";
        renderCategoryOptions();
        categoryOptions?.querySelector('input[value="all"]')?.setAttribute("checked", "");
      }
      if (type === "material") {
        state.materials = state.materials.filter((item) => item !== chip.dataset.chipValue);
        renderMaterialOptions();
      }
      if (type === "price") {
        state.maxPrice = 2000;
        if (priceRange) priceRange.value = "2000";
        if (priceRangeValue) priceRangeValue.textContent = "Up to EGP 2,000";
      }
      if (type === "availability") {
        state.inStockOnly = false;
        if (availability) availability.checked = false;
      }
      if (type === "rating") {
        state.minRating = 0;
        if (ratingFilter) ratingFilter.value = "0";
      }
      state.page = 1;
      renderCatalog();
    });

    if (priceRangeValue) priceRangeValue.textContent = "Up to EGP 2,000";
    renderCatalog();
  } catch (error) {
    grid.innerHTML = `
      <p class="col-span-full rounded-lg border border-[#D2C5AD] bg-[#FEFCF7] p-8 text-center text-[14px] text-[#BA1A1A] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#FFB4AB]">
        Unable to load products.
      </p>
    `;
  }
}

export { Product };