import { footer } from "../components/Footer.js";

export function ourStory() {
  return /*html*/ `
    <div dir="ltr" class="min-h-screen bg-[#FAF6EE] text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <main>
        <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5A2B] dark:text-[#92D3C5]">
            Our Heritage · Est. 2019
          </p>

          <h1
  data-typewriter
  class="mt-3 max-w-2xl font-serif text-4xl font-bold leading-tight text-stone-900 dark:text-stone-100 sm:text-5xl lg:text-6xl"
>
  Born from Clay, Loom, and Quiet Patience.
</h1>

          <p class="mt-5 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
            San'a (صَنْعَه — The Art of Making) began with a simple conviction: everyday objects should carry the warmth of the hands that shaped them. We partner directly with independent ceramicists, weavers, and woodcarvers across family-run workshops.
          </p>

          <figure class="mt-10">
            <div class="overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800">
              <img
                src="./public/images/slider/accessories.webp"
                alt="Artisan hand-stitching leather and linen in a sunlit workshop"
                class="h-64 w-full object-cover sm:h-96 'lg:h-[460px]'"
              />
            </div>
            <figcaption class="mt-3 font-mono text-xs text-stone-500 dark:text-stone-400">
              Morning crafting session at one of our independent partner workshops.
            </figcaption>
          </figure>
        </section>
        <section class="bg-[#FEFCF7] py-14 dark:bg-stone-900 sm:py-20">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 class="font-serif text-3xl font-bold text-stone-900 dark:text-stone-100 sm:text-4xl">
              What Guides Every Piece
            </h2>
            <p class="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              Three quiet commitments shape how we source materials, price our work, and honor regional craft traditions.
            </p>

            <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <article class="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-6 dark:border-stone-800 dark:bg-stone-800/60">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE4D3] text-[#155B50] dark:bg-stone-700 dark:text-[#92D3C5]">
                  <i class="fa-regular fa-hand text-base"></i>
                </div>
                <h3 class="mt-5 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  Shaped by Hand
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  Each vessel, throw, and serving board carries the subtle thumbprint of its maker—never stamped by a factory line.
                </p>
              </article>

              <article class="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-6 dark:border-stone-800 dark:bg-stone-800/60">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE4D3] text-[#155B50] dark:bg-stone-700 dark:text-[#92D3C5]">
                  <i class="fa-solid fa-leaf text-base"></i>
                </div>
                <h3 class="mt-5 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  Rooted in Origin
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  Raw local clay, unbleached wool, and pruned olive wood sourced within 80 kilometers of each studio.
                </p>
              </article>

              <article class="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-6 dark:border-stone-800 dark:bg-stone-800/60">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE4D3] text-[#155B50] dark:bg-stone-700 dark:text-[#92D3C5]">
                  <i class="fa-solid fa-certificate text-base"></i>
                </div>
                <h3 class="mt-5 font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  Fair Maker Direct
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  72% of every purchase returns directly to the artisan collective, funding paid apprenticeships for younger makers.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div class="overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800">
              <img
                src="./public/images/slider/woodworks.webp"
                alt="Artisan working inside a traditional workshop"
                class="'aspect-[4/3]' w-full object-cover"
              />
            </div>

            <div>
              <h2 class="font-serif text-3xl font-bold leading-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
                Inside the Courtyard Workshops
              </h2>

              <p class="mt-5 text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
                Rather than holding mass inventory in distant warehouses, San'a works in seasonal small batches. When a wood-fired kiln opens or loom finishes a bolt of linen, those pieces are numbered, photographed, and shared directly with our community.
              </p>

              <p class="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
                This unhurried rhythm preserves centuries-old glazing recipes and joinery techniques that would otherwise disappear under industrial timelines.
              </p>

              <div class="mt-8 grid grid-cols-3 gap-6 border-t border-[#E6DDD0] pt-6 dark:border-stone-800">
                <div>
                  <p data-count="48" class="font-serif text-2xl font-bold text-[#155B50] dark:text-[#92D3C5] sm:text-3xl">
  0
</p>
                  <p class="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                    Partner Studios
                  </p>
                </div>

                <div>
                  <p data-count="14" class="font-serif text-2xl font-bold text-[#155B50] dark:text-[#92D3C5] sm:text-3xl">
  0
</p>
                  <p class="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                    Regional Guilds
                  </p>
                </div>

                <div>
                  <p data-count="100" data-suffix="%" class="font-serif text-2xl font-bold text-[#155B50] dark:text-[#92D3C5] sm:text-3xl">
  0%
</p>
                  <p class="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                    Small-Batch
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      ${footer()}
    </div>
  `;
}
export function initOurStory(container = document) {
    var title = container.querySelector("[data-typewriter]");
  if (title) {
    var fullText = title.textContent.trim();
    title.textContent = "";
    title.classList.add("border-r-2", "border-[#155B50]", "dark:border-[#92D3C5]", "pr-1");

    var i = 0;
    function typeNext() {
      if (i < fullText.length) {
        title.textContent += fullText.charAt(i);
        i++;
        setTimeout(typeNext, 45);
      } else {
        setTimeout(function () {
          title.classList.remove("border-r-2", "border-[#155B50]", "dark:border-[#92D3C5]", "pr-1");
        }, 600);
      }
    }

    typeNext();
  }
  var counters = container.querySelectorAll("[data-count]");
  if (!counters.length) return;

  function animateCounter(el) {
    var target = Number(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1200;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var value = Math.floor(progress * target);
      el.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(function (el) {
    observer.observe(el);
  });
}