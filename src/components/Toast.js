const types = {
  wishlist: {
    title: "Saved to Wishlist",
    icon: "fa-solid fa-heart",
    iconClasses:
      "bg-[#A85F3F] text-white dark:bg-[#FFB597] dark:text-[#562005]",
    toastClasses:
      "border-[#A85F3F]/40 dark:border-[#FFB597]/40",
  },
  cart: {
    title: "Added to Cart",
    icon: "fa-solid fa-cart-shopping",
    iconClasses:
      "bg-[#155B50] text-white dark:bg-[#92D3C5] dark:text-[#003730]",
    toastClasses:
      "border-[#155B50]/35 dark:border-[#92D3C5]/40",
  },
  success: {
    title: "Success",
    icon: "fa-solid fa-check",
    iconClasses:
      "bg-[#155B50] text-white dark:bg-[#92D3C5] dark:text-[#003730]",
    toastClasses:
      "border-[#155B50]/35 dark:border-[#92D3C5]/40",
  },
  failed: {
    title: "Action Required",
    icon: "fa-solid fa-circle-exclamation",
    iconClasses:
      "bg-[#BA1A1A] text-white dark:bg-[#FFB4AB] dark:text-[#690004]",
    toastClasses:
      "border-[#BA1A1A]/45 dark:border-[#FFB4AB]/45",
  },
};

function normalizeOptions(options, defaultTitle) {
  return typeof options === "string"
    ? { message: options, title: defaultTitle }
    : { title: defaultTitle, duration: 4000, ...options };
}

function getContainer() {
  let container = document.getElementById("toast-container");
  if (container) return container;

  container = document.createElement("div");
  container.id = "toast-container";
  container.setAttribute("aria-live", "polite");
  container.className =
    "pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-3 px-4 sm:top-6";
  document.body.append(container);
  return container;
}

function showToast(type, options = {}) {
  const toastType = types[type];

  const {
    title,
    message = "",
    duration = 4000,
  } = normalizeOptions(options, toastType.title);

  const container = getContainer();

  const toast = document.createElement("div");

  toast.setAttribute("role", type === "failed" ? "alert" : "status");

  toast.className = `
    pointer-events-auto
    flex w-full items-center gap-3
    rounded-xl border
    bg-[#FEFCF7] px-4 py-3.5
    text-[#292A25] shadow-lg
    transition-all duration-500
    dark:bg-[#292A25] dark:text-[#E4E3DB]
    sm:w-[420px]
    ${toastType.toastClasses}
    -translate-y-32 opacity-0
  `;

  toast.innerHTML = `
    <span
      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${toastType.iconClasses}"
      aria-hidden="true"
    >
      <i class="${toastType.icon} text-base"></i>
    </span>

    <div class="min-w-0 flex-1">
      <p class="text-sm font-bold leading-snug">${title}</p>

      <p class="mt-0.5 truncate text-sm text-[#605E56] dark:text-[#BFC9C5]">${message}</p>
    </div>

    <button
      type="button"
      aria-label="Dismiss notification"
      class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#605E56] hover:bg-[#E4D6BD]/60 dark:text-[#BFC9C5] dark:hover:bg-[#3F4946]"
    >
      <i class="fa-solid fa-xmark text-base" aria-hidden="true"></i>
    </button>
  `;


  const closeButton = toast.querySelector("button");

  let timer;
  let isDismissing = false;

  const dismiss = () => {
    if (isDismissing) return;

    isDismissing = true;

    window.clearTimeout(timer);

    toast.classList.remove("translate-y-0", "opacity-100");

    toast.classList.add("-translate-y-32", "opacity-0");

    window.setTimeout(() => {
      toast.remove();
    }, 500);
  };

  closeButton.addEventListener("click", dismiss);

  container.append(toast);

  requestAnimationFrame(() => {
    if (isDismissing) return;

    toast.classList.remove("-translate-y-32");

    toast.classList.add("translate-y-0", "opacity-100");
  });

  timer = window.setTimeout(dismiss, Math.max(0, duration));

  return dismiss;
}

export const showWishlistToast = (options) => showToast("wishlist", options);
export const showAddToCartToast = (options) => showToast("cart", options);
export const showSuccessToast = (options) => showToast("success", options);
export const showFailedToast = (options) => showToast("failed", options);


