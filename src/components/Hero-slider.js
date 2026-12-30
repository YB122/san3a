import { PrimaryButton, SecondaryButton } from "./Button.js";

var defaultSlides = [
  {
    tagline: "The Art of Making.",
    title: "Every Piece Has a Story.",
    description:
      "Discover small-batch ceramics, hand-loomed textiles, and carved woodwork crafted by independent artisans preserving living traditions.",
    primaryCta: { label: "Explore Collection", href: "#shop" },
    secondaryCta: { label: "Our Story", href: "#story" },
    image: "./public/images/slider/woodworks.webp",
    alt: "Artisan working with carved wood in a sunlit workshop",
  },
  {
    tagline: "Shaped by Hand.",
    title: "Timeless Raw Ceramics.",
    description:
      "Wheel-thrown stoneware and mineral-glazed vessels crafted in small batches by master potters across the region.",
    primaryCta: { label: "Shop Ceramics", href: "#shop" },
    secondaryCta: { label: "Meet the Makers", href: "#makers" },
    image: "./public/images/slider/pottery.webp",
    alt: "Handmade ceramic vessels arranged on a wooden shelf",
  },
  {
    tagline: "Woven Heritage.",
    title: "Textiles Dyed by Nature.",
    description:
      "Heirloom rugs and throws loomed from unbleached wool using botanical dyes like pomegranate rind and madder root.",
    primaryCta: { label: "Explore Textiles", href: "#shop" },
    secondaryCta: { label: "Our Story", href: "#story" },
    image: "./public/images/slider/crochet.webp",
    alt: "Handmade crochet and woven wool textile",
  },
  {
    tagline: "The Art of Making.",
    title: "Functional Olive Woodwork.",
    description:
      "Serving bowls, spoons, and table pieces hand-carved from fallen olive branches and finished with pure beeswax.",
    primaryCta: { label: "View Woodwork", href: "#shop" },
    secondaryCta: { label: "Meet the Makers", href: "#makers" },
    image: "./public/images/slider/ceramics.webp",
    alt: "Handmade ceramic pieces displayed in a studio",
  },
  {
    tagline: "Threaded with Care.",
    title: "Handcrafted Jewelry & Leather.",
    description:
      "Beaded bracelets, braided leather cuffs, and knotted macramé accents thoughtfully assembled by hand using natural stones, wood, and cord.",
    primaryCta: { label: "Shop Accessories", href: "#shop" },
    secondaryCta: { label: "Meet the Makers", href: "#makers" },
    image: "./public/images/slider/accessories.webp",
    alt: "Artisan hands assembling beaded jewelry and braided leather bracelets on a linen cloth",
  },
];

export function createHeroSlider(slides = defaultSlides) {
  var section = document.createElement("section");
  section.setAttribute("aria-label", "Featured handmade crafts");
  section.setAttribute("dir", "ltr");
  section.className = "relative overflow-hidden bg-stone-900";

  section.innerHTML = `
    <div class="relative h-125 sm:h-140 lg:h-155">
      <!-- Slides Track -->
      <div data-track class="flex h-full">
        ${slides
          .map(
            (slide) => `
          <div class="relative min-w-full h-full shrink-0">
            <!-- Fallback gradient visible until image loads -->
            <div class="absolute inset-0 bg-linear-to-br from-[#2d2620] via-[#4a3b30] to-[#134e46]"></div>

            <!-- Background Image -->
            <img
              src="${slide.image}"
              alt="${slide.alt}"
              class="absolute inset-0 h-full w-full object-cover"
              onerror="this.style.display='none'"
            />

            <!-- Overlay -->
            <div class="absolute inset-0 bg-black/45 dark:bg-black/60"></div>

            <!-- Centered Content -->
            <div class="relative z-10 flex h-full flex-col items-center justify-center px-12 sm:px-16 text-center text-white">
              <!-- Logo -->
              <div class="mb-2">
                <img
                  src="./public/images/logo/logo.png"
                  alt="San'a logo"
                  class="h-14 w-auto sm:h-16 object-contain brightness-0 invert"
                  onerror="this.style.display='none'"
                />
              </div>

              <p class="mb-4 text-xs sm:text-sm font-medium tracking-wider text-stone-100/90">
                ${slide.tagline}
              </p>

              <h1 class="max-w-3xl font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                ${slide.title}
              </h1>

              <p class="mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-stone-100/90">
                ${slide.description}
              </p>

              <!-- hero Buttons -->
              <div class="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                ${PrimaryButton(slide.primaryCta.label)}
                ${SecondaryButton(slide.secondaryCta.label)}
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <!--  Arrow  -->
      <button
        type="button"
        data-prev
        aria-label="Previous slide"
        class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/55 dark:bg-white/15 dark:hover:bg-white/25"
      >
        <i class="fa-solid fa-chevron-left text-sm"></i>
      </button>

      <!-- Arrow -->
      <button
        type="button"
        data-next
        aria-label="Next slide"
        class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/55 dark:bg-white/15 dark:hover:bg-white/25"
      >
        <i class="fa-solid fa-chevron-right text-sm"></i>
      </button>

      <!-- Pagination Dots -->
      <div
        data-dots
        class="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
      >
        ${slides
          .map(
            (_, idx) => `
          <button
            type="button"
            data-dot="${idx}"
            aria-label="Go to slide ${idx + 1}"
            aria-current="${idx === 0 ? "true" : "false"}"
            class="h-2 rounded-full ${
              idx === 0 ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
            }"
          ></button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  return section;
}
export function initHeroSlider(container = document) {
  var track = container.querySelector("[data-track]");
  var prevBtn = container.querySelector("[data-prev]");
  var nextBtn = container.querySelector("[data-next]");
  var dots = container.querySelectorAll("[data-dot]");

  if (!track || !dots.length) return;

  var current = 0;
  var total = dots.length;
  var timer = null;

  track.style.transition = "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
track.style.willChange = "transform";

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = "translateX(-" + current * 100 + "%)";

    dots.forEach(function (dot, i) {
      var active = i === current;
      dot.setAttribute("aria-current", active ? "true" : "false");
      dot.className =
  "h-2 rounded-full transition-all duration-300 " +
  (active ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80");
    });
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(function () {
      goTo(current + 1);
    }, 5000);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      goTo(current - 1);
      startAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goTo(current + 1);
      startAuto();
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      var idx = Number(dot.getAttribute("data-dot"));
      goTo(idx);
      startAuto();
    });
  });
track.addEventListener("mouseenter", function () {
  clearInterval(timer);
});
track.addEventListener("mouseleave", startAuto);
  startAuto();
}