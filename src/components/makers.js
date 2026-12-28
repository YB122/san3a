var defMakers = [
  {
    id: "maker-01",
    name: "Mariam Hassan",
    location: "Fayoum, Egypt",
    specialty: "Ceramic artist",
    category: "ceramics",
    bio: "Mariam creates glazed ceramics with expressive colors and organic shapes. Her studio celebrates the small variations that make handmade tableware and decorative pieces unique.",
    image: "./public/images/makers/maker-01.webp",
  },
  {
    id: "maker-02",
    name: "Mahmoud Abdelrahman",
    location: "Qena, Egypt",
    specialty: "Potter",
    category: "pottery",
    bio: "Mahmoud shapes earthenware vessels inspired by traditional Egyptian pottery. His work brings together earthy clay finishes, hand-painted motifs and timeless forms.",
    image: "./public/images/makers/maker-02.webp",
  },
  {
    id: "maker-03",
    name: "Nour El-Sayed",
    location: "Cairo, Egypt",
    specialty: "Jewelry designer",
    category: "accessories",
    bio: "Nour designs handmade accessories combining colorful beads, delicate metalwork and expressive patterns. Her pieces are intended to bring a personal touch to everyday wear.",
    image: "./public/images/makers/maker-03.webp",
  }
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
                ${maker.specialty} · ${maker.location}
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