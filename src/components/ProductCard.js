import { PrimaryButton, SecondaryButton } from "./Button.js";

export function ProductCard(product, onClick = "") {
  const material = product.materials?.[0] ?? "";
  const image = product.mainImage || product.images?.[0] || "";
  const cardAttributes = onClick ? ` onclick="${onClick}"` : "";

  return `
    <article${cardAttributes} class="flex h-full w-full cursor-pointer flex-col gap-2.5 rounded-[10px] border border-[#D2C5AD]/70 bg-[#FEFCF7] p-3 shadow-sm transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50] dark:border-[#3F4946]/70 dark:bg-[#1F201B]">
      <div class="relative aspect-square w-full overflow-hidden rounded-md bg-[#EFE1C7] dark:bg-[#292A25]">
        <img src="${image}" alt="${product.name}" class="h-full w-full object-cover" />
        <span class="absolute right-2 top-2 [&>button]:h-8 [&>button]:w-8 [&>button]:p-0 [&>button]:border-[#D2C5AD] [&>button]:bg-[#F7F3E8]/95 [&>button]:text-[#292A25] [&>button]:hover:text-[#904C2D] dark:[&>button]:border-[#3F4946] dark:[&>button]:bg-[#13140F]/95 dark:[&>button]:text-[#E4E3DB]">
          ${SecondaryButton(
            '<i class="fa-regular fa-heart text-[16px]" aria-hidden="true"></i>',
            "h-8 w-8 !p-0",
            "",
            `Favorite ${product.name}`,
          )}
        </span>
      </div>

      <header class="flex flex-1 flex-col gap-1">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[12px] leading-4 text-[#605E56] dark:text-[#BFC9C5]">${material}</span>
          <span class="inline-flex items-center gap-0.5 text-[12px] tabular-nums text-[#292A25] dark:text-[#E4E3DB]">
            <i class="fa-solid fa-star text-[13px] text-[#A85F3F]" aria-hidden="true"></i>
            ${Number(product.rating).toFixed(1)}
          </span>
        </div>
        <h2 class="text-[14px] font-bold leading-snug text-[#292A25] dark:text-[#E4E3DB]">${product.name}</h2>
        <p class="pt-0.5 text-[12px] tabular-nums text-[#292A25] dark:text-[#E4E3DB]">${product.currency} ${Number(product.price).toFixed(2)}</p>
      </header>

      <footer class="pt-1">
        ${PrimaryButton(
          '<span class="material-symbols-outlined text-[16px]" aria-hidden="true">shopping_bag</span><span>Add to Cart</span>',
          "w-full gap-1.5 px-3 py-2",
          "",
        )}
      </footer>
    </article>
  `;
}
