var defMakers = [
  {
    name: "Amina Mansour",
    craft: "Master Potter",
    location: "Fez",
    bio: "Throws raw local clay on a kick wheel and finishes each vessel with mineral ash glazes.",
    image: "./public/images/makers/maker-01.webp",
  },
  {
    name: "Tariq Al-Hadid",
    craft: "Woodcarver",
    location: "Amman",
    bio: "Shapes fallen olive branches into heirloom serving bowls using traditional hand gouges and beeswax.",
    image: "./public/images/makers/maker-02.webp",
  },
  {
    name: "Layla Haddad",
    craft: "Textile Weaver",
    location: "Salt",
    bio: "Dyes unbleached highland wool with pomegranate rind and madder root before weaving on a floor loom.",
    image: "./public/images/makers/maker-04.webp",
  },
];

export function createMeetTheMakers(makers = defMakers) {
  return /*html*/ `
    <section dir="ltr" class="bg-[#F3E8D2] dark:bg-stone-900 py-14 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100">
          Meet the Makers
        </h2>
        <p class="mt-2 max-w-2xl text-sm sm:text-base text-stone-600 dark:text-stone-300">
          Behind every vessel, weave, and carving is an independent artisan keeping regional craft alive.
        </p>

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          ${makers
            .map(
              (maker) => /*html*/ `
            <article class="rounded-2xl bg-white p-4 shadow-sm dark:bg-stone-800">
              <div class="aspect-square overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-700">
                <img
                  src="${maker.image}"
                  alt="${maker.name}"
                  class="h-full w-full object-cover object-top"
                />
              </div>
              <h3 class="mt-4 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                ${maker.name}
              </h3>
              <p class="mt-1 text-xs font-medium text-[#8B5A2B] dark:text-[#92D3C5]">
                ${maker.craft} · ${maker.location}
              </p>
              <p class="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                ${maker.bio}
              </p>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}