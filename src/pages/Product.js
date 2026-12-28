import { context, contextLoadPromise } from "../Context.js";
import { ProductCard } from "../components/ProductCard.js";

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
            <button id="mobile-filter-toggle" type="button" aria-expanded="false" aria-controls="filter-sidebar" class="inline-flex items-center gap-2 rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-4 py-2.5 text-[14px] font-bold text-[#292A25] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">tune</span>
              Filters
            </button>
          </div>

          <aside id="filter-sidebar" class="hidden flex-col gap-5 rounded-lg border border-[#D2C5AD]/70 bg-[#FEFCF7] p-5 lg:col-span-3 lg:flex lg:gap-7 lg:p-6 dark:border-[#3F4946]/70 dark:bg-[#1B1C17]">
            <div class="flex items-center justify-between border-b border-[#D2C5AD]/70 pb-3 dark:border-[#3F4946]/70">
              <h2 class="text-[18px] font-bold text-[#292A25] dark:text-[#E4E3DB]">Filter Pieces</h2>
              <button id="sidebar-reset-btn" type="button" class="text-[12px] font-bold text-[#155B50] dark:text-[#92D3C5]">Reset all</button>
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

            <fieldset class="flex flex-col gap-2.5 border-t border-[#D2C5AD]/60 pt-4 lg:gap-3 dark:border-[#3F4946]/60">
              <legend class="mb-1 text-[16px] font-bold text-[#292A25] dark:text-[#E4E3DB]">Availability</legend>
              <label class="flex items-center gap-3 text-[14px]"><input id="availability-in-stock" type="checkbox" checked class="accent-[#155B50]">In Stock Only</label>
            </fieldset>
          </aside>

          <div class="flex flex-col gap-5 lg:col-span-9">
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div class="relative">
                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[18px] text-[#605E56] dark:text-[#BFC9C5]" aria-hidden="true">search</span>
                <input id="catalog-search-input" type="search" placeholder="Search products or makers..." class="w-full rounded-full border border-[#D2C5AD] bg-[#FEFCF7] py-2.5 pl-11 pr-4 text-[14px] text-[#292A25] outline-none focus:border-[#155B50] focus:ring-1 focus:ring-[#155B50] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]">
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
              <button id="prev-page-btn" type="button" class="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-2 py-2 text-[12px] font-bold dark:border-[#3F4946] dark:bg-[#1B1C17]">
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">chevron_left</span>
                <span class="hidden sm:inline">Previous</span>
              </button>
              <div id="page-numbers" class="flex min-w-0 items-center justify-center gap-1"></div>
              <button id="next-page-btn" type="button" class="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D2C5AD] bg-[#FEFCF7] px-2 py-2 text-[12px] font-bold dark:border-[#3F4946] dark:bg-[#1B1C17]">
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
  const grid = document.getElementById("catalog-grid");

  if (toggle && sidebar) {
    toggle.addEventListener("click", () => {
      const isHidden = sidebar.classList.contains("hidden");
      sidebar.classList.toggle("hidden", !isHidden);
      sidebar.classList.toggle("flex", isHidden);
      toggle.setAttribute("aria-expanded", String(isHidden));
    });
  }

  if (!grid) return;

  try {
    await contextLoadPromise;

    const state = {
      category: "all",
      materials: [],
      maxPrice: 2000,
      inStockOnly: true,
      search: "",
      sort: "featured",
      page: 1,
    };
    const PAGE_SIZE = 12;

    const categoryOptions = document.getElementById("category-filter-options");
    const materialOptions = document.getElementById("material-filter-options");
    const priceRange = document.getElementById("price-range");
    const priceRangeValue = document.getElementById("price-range-value");
    const availability = document.getElementById("availability-in-stock");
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
      grid.innerHTML = pageProducts.map((product) => ProductCard(product)).join("");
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
            <button type="button" data-page="${page}" aria-current="${page === state.page ? "page" : "false"}" class="${page === state.page ? "bg-[#155B50] text-white dark:bg-[#92D3C5] dark:text-[#003730]" : "border border-[#D2C5AD] bg-[#FEFCF7] text-[#292A25] dark:border-[#3F4946] dark:bg-[#1B1C17] dark:text-[#E4E3DB]"} h-9 min-w-9 rounded-full px-2 text-[12px] font-bold">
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
      state.search = "";
      state.sort = "featured";
      state.page = 1;
      if (priceRange) priceRange.value = "2000";
      if (priceRangeValue) priceRangeValue.textContent = "Up to EGP 2,000";
      if (availability) availability.checked = true;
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