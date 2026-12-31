import { createHeroSlider, initHeroSlider } from "../components/Hero-slider.js";
import CollectionCard from "../components/CollectionCard.js";
import { ProductCard } from "../components/ProductCard.js";
import { createMeetTheMakers } from "../components/makers.js";
import { footer } from "../components/Footer.js";

function toHtml(part) {
  return typeof part === "string" ? part : part.outerHTML;
}

function renderFeaturedGrid(products, activeCategory) {
  var list = products.filter(function (p) {
    if (activeCategory === "all") return p.featured;
    return p.category === activeCategory;
  });

  return list
    .slice(0, 4)
    .map(function (product) {
      return ProductCard(product);
    })
    .join("");
}

export function Home(data) {
  var categories = (data && data.categories) || [];
  var products = (data && data.products) || [];
  var makers = ((data && data.makers) || []).slice(0, 3).map(function (m) {
    return Object.assign({}, m, { craft: m.craft || m.specialty });
  });

  var filterButtons = [{ id: "all", name: "All" }].concat(
    categories.map(function (cat) {
      return { id: cat.id, name: cat.name };
    })
  );

  return /*html*/ `
    <div class="min-h-screen bg-[#FAF6EE] text-stone-900 dark:bg-stone-950 dark:text-stone-100">

      <main>
        ${toHtml(createHeroSlider())}

        <!-- Curated Collections -->
        <section id="collections" class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 class="font-serif text-3xl font-bold sm:text-4xl">Curated Collections</h2>
              <p class="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-300 sm:text-base">
                Explore handcrafted collections across Egypt's living craft traditions.
              </p>
            </div>
            <a href="#shop" class="inline-flex items-center gap-1.5 text-sm font-medium text-[#155B50] hover:underline dark:text-[#92D3C5]">
              <span>Browse all collections</span>
              <i class="fa-solid fa-arrow-right text-xs"></i>
            </a>
          </div>
          <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            ${categories
              .map(function (category) {
                return /*html*/ `
                  <div data-collection="${category.id}" class="cursor-pointer">
                    ${CollectionCard(category)}
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- Featured Products -->
        <section id="shop" class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 class="font-serif text-3xl font-bold sm:text-4xl">Featured Products</h2>
              <p class="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-300 sm:text-base">
                Small-batch favorites selected from our artisans' latest work.
              </p>
            </div>
            <div data-home-filters class="flex flex-wrap items-center gap-2">
              ${filterButtons
                .map(function (btn, idx) {
                  var active = idx === 0;
                  return /*html*/ `
                    <button
                      type="button"
                      data-filter="${btn.id}"
                      class="rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-[#155B50] bg-[#155B50] text-white"
                          : "border-stone-300 bg-white text-stone-700 hover:border-[#155B50] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
                      }"
                    >
                      ${btn.name}
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>

          <div data-featured-grid class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            ${renderFeaturedGrid(products, "all")}
          </div>

          <div class="mt-10 text-center">
            <a
              href="#shop"
              class="inline-block rounded-full border border-stone-300 bg-white px-7 py-2.5 text-sm font-medium text-stone-800 transition hover:border-[#155B50] hover:text-[#155B50] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              View All Products
            </a>
          </div>
        </section>

        <!-- Meet the Makers -->
        <div id="makers">
          ${toHtml(createMeetTheMakers(makers))}
        </div>
      </main>

      ${footer()}
      <button
  id="scroll-top-btn"
  type="button"
  aria-label="Back to top"
  class="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#155B50] text-white shadow-lg opacity-0 pointer-events-none transition-all duration-300 hover:bg-[#1a6e61] dark:bg-[#92D3C5] dark:text-[#003730] cursor-pointer"
>
  <i class="fa-solid fa-arrow-up text-sm"></i>
</button>
    </div>
  `;
}

function initHomeFilters(container, products) {
  var buttons = container.querySelectorAll("[data-filter]");
  var grid = container.querySelector("[data-featured-grid]");
  var collectionCards = container.querySelectorAll("[data-collection]");

  collectionCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var catId = card.getAttribute("data-collection");
      window.location.hash = "#product?category=" + encodeURIComponent(catId);
    });
  });
  if (!buttons.length || !grid) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selected = btn.getAttribute("data-filter");
      grid.innerHTML = renderFeaturedGrid(products, selected);

      buttons.forEach(function (b) {
        var active = b === btn;
        b.className =
          "rounded-full border px-4 py-1.5 text-xs font-medium transition " +
          (active
            ? "border-[#155B50] bg-[#155B50] text-white"
            : "border-stone-300 bg-white text-stone-700 hover:border-[#155B50] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200");
      });
    });
  });
}

export async function loadHome(container) {
  var res = await fetch("./public/data/products.json");
  var data = await res.json();
  container.innerHTML = Home(data);
  initHeroSlider(container);
  initHomeFilters(container, data.products || []);
  initScrollToTop(container);
}
function initScrollToTop(container) {
  var btn = container.querySelector("#scroll-top-btn");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btn.classList.remove("opacity-0", "pointer-events-none");
    } else {
      btn.classList.add("opacity-0", "pointer-events-none");
    }
  });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}