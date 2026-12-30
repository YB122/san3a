const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#product" },
  { label: "Our Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

const iconButtonClasses =
  "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-colors duration-200 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white dark:border-[#F7F3E8]/25 dark:bg-[#F7F3E8]/15 dark:text-[#F7F3E8] dark:hover:bg-[#F7F3E8]/25";

const themeStorageKey = "navbar-theme";

function getInitialTheme() {
  const savedTheme = localStorage.getItem(themeStorageKey);
  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }
  const initialTheme = "dark";
  localStorage.setItem(themeStorageKey, "dark");
  return initialTheme;
}

function applyDocumentTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function hasStoredUserId() {
  return Boolean(getUserId());
}

function getHashLink() {
  const hash = normalizeRouteHash(window.location.hash);
  return navLinks.find((link) => link.href === hash)?.label ?? "Home";
}

function normalizeRouteHash(hash) {
  const route = (hash || "").toLowerCase();
  if (route === "#shop" || route === "#/product" || route === "#product") {
    return "#product";
  }
  return route || "#home";
}

export function getUserId() {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return "";

  let parsedUser;
  try {
    parsedUser = JSON.parse(storedUser);
  } catch {
    return "";
  }

  if (
    typeof parsedUser !== "object" ||
    parsedUser === null ||
    Array.isArray(parsedUser)
  ) return "";

  const userId = parsedUser.id;
  if (typeof userId !== "string" && typeof userId !== "number") return "";
  return String(userId).trim();
}

function getCollectionKey(collection) {
  const userId = getUserId();
  if (userId) return `${collection}:${userId}`;
  return `guest-${collection}`;
}

function getCartKey() {
  return getCollectionKey("cart");
}

function getWishlistKey() {
  return getCollectionKey("wishlist");
}

function getStoredCollectionCount(key) {
  const stored = localStorage.getItem(key);
  if (!stored) return 0;

  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      const isCart = key.startsWith("cart:") || key === "guest-cart";
      if (isCart) {
        return parsed.reduce((total, entry) => {
          if (typeof entry === "object" && entry !== null) {
            const quantity = Number(entry.quantity);
            return total + (Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 1);
          }
          return total + 1;
        }, 0);
      }
      return parsed.length;
    }
    if (typeof parsed === "number" && Number.isFinite(parsed)) return parsed;
    return 0;
  } catch {
    const numericValue = Number(stored);
    return stored.trim() && Number.isFinite(numericValue) ? numericValue : 0;
  }
}

function readCart(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map((entry) => {
        const id =
          typeof entry === "object" && entry !== null ? entry.id : entry;
        if (id === undefined || id === null || id === "") return null;

        const quantity =
          typeof entry === "object" && entry !== null
            ? Number(entry.quantity)
            : 1;

        return {
          id,
          quantity:
            Number.isFinite(quantity) && quantity > 0
              ? Math.floor(quantity)
              : 1,
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function saveCart(key, cart) {
  localStorage.setItem(key, JSON.stringify(cart));
  const count = getStoredCollectionCount(key);
  document.dispatchEvent(
    new CustomEvent("navbar:cart-updated", { detail: { count } }),
  );
  return count;
}

function getItemId(item) {
  return typeof item === "object" && item !== null ? item.id : item;
}

function updateStoredCollection(key, item, unique) {
  let collection = [];
  try {
    const stored = localStorage.getItem(key);
    const parsed = stored ? JSON.parse(stored) : [];
    if (Array.isArray(parsed)) collection = parsed;
  } catch {
    collection = [];
  }

  if (
    !unique ||
    !collection.some((entry) => JSON.stringify(entry) === JSON.stringify(item))
  ) {
    collection.push(item);
  }

  localStorage.setItem(key, JSON.stringify(collection));
  const count = getStoredCollectionCount(key);
  const collectionName = key.startsWith("cart:") || key === "guest-cart"
    ? "cart"
    : "wishlist";
  document.dispatchEvent(
    new CustomEvent(`navbar:${collectionName}-updated`, { detail: { count } }),
  );
  return count;
}

export function addToCart(item, requestedQuantity) {
  const key = getCartKey();
  const productId = getItemId(item);
  if (productId === undefined || productId === null || productId === "") return 0;

  const quantityValue =
    requestedQuantity ??
    (typeof item === "object" && item !== null ? item.quantity : undefined) ??
    1;
  const quantity = Number(quantityValue);
  const normalizedQuantity =
    Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 1;
  const cart = readCart(key);
  const existingEntry = cart.find(
    (entry) => String(entry.id) === String(productId),
  );

  if (existingEntry) {
    existingEntry.quantity += normalizedQuantity;
  } else {
    cart.push({ id: productId, quantity: normalizedQuantity });
  }

  return saveCart(key, cart);
}

export function decreaseCartItem(item) {
  const key = getCartKey();
  const productId = getItemId(item);
  if (productId === undefined || productId === null || productId === "") return 0;

  const cart = readCart(key);
  const existingEntry = cart.find(
    (entry) => String(entry.id) === String(productId),
  );

  if (!existingEntry) return getStoredCollectionCount(key);

  existingEntry.quantity -= 1;
  return saveCart(
    key,
    existingEntry.quantity > 0
      ? cart
      : cart.filter((entry) => String(entry.id) !== String(productId)),
  );
}

export function removeFromCart(item) {
  const key = getCartKey();
  const productId = getItemId(item);
  if (productId === undefined || productId === null || productId === "") return 0;

  const cart = readCart(key).filter(
    (entry) => String(entry.id) !== String(productId),
  );
  return saveCart(key, cart);
}

export function addToWishlist(item) {
  const productId = typeof item === "object" && item !== null ? item.id : item;
  if (productId === undefined || productId === null || productId === "") return 0;
  return updateStoredCollection(getWishlistKey(), productId, true);
}

export function removeFromWishlist(item) {
  const productId = typeof item === "object" && item !== null ? item.id : item;
  if (productId === undefined || productId === null || productId === "") return 0;

  const key = getWishlistKey();
  let wishlist = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(parsed)) wishlist = parsed;
  } catch {
    wishlist = [];
  }

  wishlist = wishlist.filter((id) => String(id) !== String(productId));
  localStorage.setItem(key, JSON.stringify(wishlist));
  const count = wishlist.length;
  document.dispatchEvent(
    new CustomEvent("navbar:wishlist-updated", { detail: { count } }),
  );
  return count;
}

export function getWishlistItems() {
  try {
    const parsed = JSON.parse(localStorage.getItem(getWishlistKey()) ?? "[]");
    return Array.isArray(parsed)
      ? parsed
        .filter((id) => id !== undefined && id !== null && id !== "")
        .map(String)
      : [];
  } catch {
    return [];
  }
}

export function NavBar() {
  applyDocumentTheme(getInitialTheme());
  const activeLink = getHashLink();
  const cartCount = getStoredCollectionCount(getCartKey());
  const wishlistCount = getStoredCollectionCount(getWishlistKey());
  const loggedIn = hasStoredUserId();
  const links = navLinks
    .map((link) => {
      const active = link.label === activeLink;
      return `<a href="${link.href}" data-navbar-link data-desktop-link class="border-b-2 py-1 font-[Lato] text-[14px] font-bold leading-5 tracking-[0.25px] transition-colors duration-200 ${active ? "border-current text-white dark:text-[#F7F3E8]" : "border-transparent text-[#F7F3E8] hover:text-white"}">${link.label}</a>`;
    })
    .join("");

  const mobileLinks = navLinks
    .map((link) => {
      const active = link.label === activeLink;
      return `<a href="${link.href}" data-navbar-link data-mobile-link class="rounded-md px-3 py-2.5 font-[Lato] text-[14px] font-bold ${active ? "bg-[#155B50]/10 text-[#155B50] dark:bg-[#92D3C5]/15 dark:text-[#92D3C5]" : "text-[#292A25] dark:text-[#F7F3E8]"}">${link.label}</a>`;
    })
    .join("");

  const profileLinks = loggedIn
    ? `<a href="#orders" class="block px-4 py-2.5 text-sm hover:bg-black/5 dark:hover:bg-white/10">Orders</a><button type="button" data-navbar-action="logout" class="block w-full px-4 py-2.5 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10">Logout</button>`
    : `<a href="#signup" class="block px-4 py-2.5 text-sm hover:bg-black/5 dark:hover:bg-white/10">Sign Up</a><a href="#login" class="block px-4 py-2.5 text-sm hover:bg-black/5 dark:hover:bg-white/10">Login</a>`;

  const logoClasses = "h-9 w-auto object-contain";
  const logoPill = "bg-[#F7F3E8]";
  const logoSrc = "./public/images/logo/logo.png";

  return `
    <header id="site-navbar" class="sticky top-0 z-40 border-b border-white/15 bg-[#155B50] text-white dark:border-[#F7F3E8]/15 dark:bg-[#155B50]">
      <div class="mx-auto flex h-16 items-center justify-between gap-3 px-4 md:h-20 md:px-6 lg:gap-6 lg:px-10 xl:max-w-[1440px] xl:px-page-margin">
        <div class="flex items-center gap-2.5">
          <button id="navbar-menu-btn" type="button" class="${iconButtonClasses} md:hidden" aria-controls="navbar-mobile-nav" aria-expanded="false" aria-label="Toggle navigation menu">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">menu</span>
          </button>
          <a href="#home" aria-label="San'a home" class="inline-flex shrink-0 items-center gap-3 rounded-full px-3.5 py-1.5 ${logoPill} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <img src="${logoSrc}" alt="San'a | صَنْعَه — The Art of Making" class="${logoClasses}" />
          </a>
        </div>

        <nav aria-label="Primary navigation" class="hidden items-center gap-5 md:flex lg:gap-8">
          ${links}
        </nav>

        <div class="flex items-center gap-2">
          <button id="navbar-theme-btn" type="button" class="${iconButtonClasses}" aria-label="Switch to dark mode" aria-pressed="false">
            <span id="navbar-theme-icon" class="material-symbols-outlined text-[20px]" aria-hidden="true">dark_mode</span>
          </button>
          <button type="button" data-navbar-action="cart" class="${iconButtonClasses}" aria-label="Open shopping cart">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">shopping_bag</span>
            <span id="navbar-cart-count" data-navbar-count class="absolute -right-1 -top-1 ${cartCount > 0 ? "flex" : "hidden"} h-5 min-w-5 items-center justify-center rounded-full bg-[#A85F3F] px-1 font-[Spline_Sans_Mono] text-[12px] text-white tabular-nums">${cartCount}</span>
          </button>
          <button type="button" data-navbar-action="wishlist" class="${iconButtonClasses}" aria-label="Open wishlist">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">favorite</span>
            <span id="navbar-wishlist-count" data-navbar-count class="absolute -right-1 -top-1 ${wishlistCount > 0 ? "flex" : "hidden"} h-5 min-w-5 items-center justify-center rounded-full bg-[#A85F3F] px-1 font-[Spline_Sans_Mono] text-[12px] text-white tabular-nums">${wishlistCount}</span>
          </button>
          <div class="relative">
            <button id="navbar-profile-btn" type="button" class="${iconButtonClasses}" aria-controls="navbar-profile-menu" aria-expanded="false" aria-label="Open profile menu">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">person</span>
            </button>
            <div id="navbar-profile-menu" class="absolute right-0 mt-2 hidden w-40 overflow-hidden rounded-md border border-black/10 bg-[#FEFCF7] py-1 text-[#292A25] shadow-lg dark:border-white/10 dark:bg-[#1B1C17] dark:text-[#F7F3E8]">
              ${profileLinks}
            </div>
          </div>
        </div>
      </div>

      <nav id="navbar-mobile-nav" aria-label="Mobile navigation" class="hidden border-t border-[#D2C5AD] bg-[#FEFCF7] px-4 py-4 md:hidden dark:bg-[#1B1C17]">
        <div class="flex flex-col gap-1">
          ${mobileLinks}
        </div>
      </nav>
    </header>

    <div id="navbar-cart-overlay" class="fixed inset-0 z-50 hidden bg-[#292A25]/50">
      <aside class="ml-auto h-full w-full max-w-md bg-[#FEFCF7] p-6 text-[#292A25] shadow-xl dark:bg-[#1B1C17] dark:text-[#F7F3E8]" role="dialog" aria-modal="true" aria-labelledby="navbar-cart-title">
        <div class="flex items-center justify-between">
          <h2 id="navbar-cart-title" class="font-[Gelasio] text-2xl">Shopping Cart</h2>
          <button type="button" data-navbar-close="cart" class="material-symbols-outlined" aria-label="Close shopping cart">close</button>
        </div>
        <p class="mt-6 text-sm">Your cart is empty.</p>
      </aside>
    </div>

    <div id="navbar-wishlist-overlay" class="fixed inset-0 z-50 hidden bg-[#292A25]/50">
      <aside class="ml-auto h-full w-full max-w-md bg-[#FEFCF7] p-6 text-[#292A25] shadow-xl dark:bg-[#1B1C17] dark:text-[#F7F3E8]" role="dialog" aria-modal="true" aria-labelledby="navbar-wishlist-title">
        <div class="flex items-center justify-between">
          <h2 id="navbar-wishlist-title" class="font-[Gelasio] text-2xl">Wishlist</h2>
          <button type="button" data-navbar-close="wishlist" class="material-symbols-outlined" aria-label="Close wishlist">close</button>
        </div>
        <p class="mt-6 text-sm">Your wishlist is empty.</p>
      </aside>
    </div>
  `;
}

export function setupNavBar() {
  const menuButton = document.getElementById("navbar-menu-btn");
  const mobileNav = document.getElementById("navbar-mobile-nav");
  const profileButton = document.getElementById("navbar-profile-btn");
  const profileMenu = document.getElementById("navbar-profile-menu");
  const themeButton = document.getElementById("navbar-theme-btn");
  const themeIcon = document.getElementById("navbar-theme-icon");

  const updateActiveLinks = () => {
    const activeHash = normalizeRouteHash(window.location.hash);
    document.querySelectorAll("[data-navbar-link]").forEach((link) => {
      const active = link.getAttribute("href") === activeHash;

      if (link.hasAttribute("data-desktop-link")) {
        link.className =
          "border-b-2 py-1 font-[Lato] text-[14px] font-bold leading-5 tracking-[0.25px] transition-colors duration-200 " +
          (active
            ? "border-current text-white dark:text-[#F7F3E8]"
            : "border-transparent text-[#F7F3E8] hover:text-white");
      } else {
        link.className =
          "rounded-md px-3 py-2.5 font-[Lato] text-[14px] font-bold " +
          (active
            ? "bg-[#155B50]/10 text-[#155B50] dark:bg-[#92D3C5]/15 dark:text-[#92D3C5]"
            : "text-[#292A25] dark:text-[#F7F3E8]");
      }

      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  const updateCount = (key, count) => {
    const badge = document.getElementById(`navbar-${key}-count`);
    if (!badge) return;
    badge.textContent = String(count);
    badge.classList.toggle("hidden", count <= 0);
    badge.classList.toggle("flex", count > 0);
  };

  updateActiveLinks();
  updateCount("cart", getStoredCollectionCount(getCartKey()));
  updateCount("wishlist", getStoredCollectionCount(getWishlistKey()));
  window.addEventListener("hashchange", updateActiveLinks);
  document.addEventListener("navbar:cart-updated", (event) =>
    updateCount("cart", event.detail.count),
  );
  document.addEventListener("navbar:wishlist-updated", (event) =>
    updateCount("wishlist", event.detail.count),
  );

  const startTheme = getInitialTheme();

  const applyTheme = (isDark) => {
    applyDocumentTheme(isDark ? "dark" : "light");
    themeButton?.setAttribute("aria-pressed", String(isDark));
    themeButton?.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );
    if (themeIcon) themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
  };

  applyTheme(startTheme === "dark");

  themeButton?.addEventListener("click", () => {
    const isDark = !document.documentElement.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem(themeStorageKey, isDark ? "dark" : "light");
  });

  menuButton?.addEventListener("click", () => {
    const isOpen = !mobileNav?.classList.contains("hidden");
    mobileNav?.classList.toggle("hidden", isOpen);
    menuButton.setAttribute("aria-expanded", String(!isOpen));
  });

  profileButton?.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !profileMenu?.classList.contains("hidden");
    profileMenu?.classList.toggle("hidden", isOpen);
    profileButton.setAttribute("aria-expanded", String(!isOpen));
  });

  document.addEventListener("click", (event) => {
    if (
      !profileMenu?.contains(event.target) &&
      event.target !== profileButton
    ) {
      profileMenu?.classList.add("hidden");
      profileButton?.setAttribute("aria-expanded", "false");
    }
  });

  const openOverlay = (name) => {
    document
      .getElementById(`navbar-${name}-overlay`)
      ?.classList.remove("hidden");
  };

  document.querySelectorAll("[data-navbar-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.navbarAction;
      if (action === "cart" || action === "wishlist") openOverlay(action);
    });
  });

  document.querySelectorAll("[data-navbar-close]").forEach((button) => {
    button.addEventListener("click", () => {
      document
        .getElementById(`navbar-${button.dataset.navbarClose}-overlay`)
        ?.classList.add("hidden");
    });
  });

  ["cart", "wishlist"].forEach((name) => {
    document
      .getElementById(`navbar-${name}-overlay`)
      ?.addEventListener("click", (event) => {
        if (event.target === event.currentTarget)
          event.currentTarget.classList.add("hidden");
      });
  });
}
