import { PrimaryButton, SecondaryButton } from "../components/Button.js";

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = String(value);
  return element.innerHTML;
}

function hasText(value) {
  return typeof value === "string" && Boolean(value.trim());
}

function isValidOrder(order) {
  return Boolean(
    order &&
    typeof order === "object" &&
    !Array.isArray(order) &&
    hasText(String(order.orderId || order.id || "")) &&
    typeof order.createdAt === "string" &&
    Number.isFinite(Date.parse(order.createdAt)) &&
    Array.isArray(order.items) &&
    order.items.length > 0
  );
}

export function loadLatestOrder(userId) {
  if (!hasText(userId)) return { status: "error" };

  try {
    const storedOrders = localStorage.getItem(`order:${userId}`);
    if (storedOrders === null) return { status: "empty" };

    const orders = JSON.parse(storedOrders);
    if (!Array.isArray(orders)) return { status: "error" };
    if (orders.length === 0) return { status: "empty" };

    const latestOrder = orders
      .filter(isValidOrder)
      .sort((first, second) =>
        Date.parse(second.createdAt) - Date.parse(first.createdAt)
      )[0];

    return latestOrder
      ? { status: "ready", order: latestOrder }
      : { status: "error" };
  } catch {
    return { status: "error" };
  }
}

export function getSafeImagePath(value) {
  if (!hasText(value)) return "";

  try {
    const imageUrl = new URL(value, window.location.href);
    if (
      imageUrl.origin !== window.location.origin ||
      !["http:", "https:"].includes(imageUrl.protocol)
    ) return "";

    return `${imageUrl.pathname}${imageUrl.search}${imageUrl.hash}`;
  } catch {
    return "";
  }
}

function formatMoney(amount, currency) {
  if (!Number.isFinite(amount)) return "—";
  if (!hasText(currency)) return amount.toLocaleString("en-EG");

  const code = currency.trim().toUpperCase();
  try {
    return new Intl.NumberFormat("en-EG", {
      style: "currency",
      currency: code,
      currencyDisplay: "code",
    }).format(amount);
  } catch {
    return `${amount.toLocaleString("en-EG")} ${code}`;
  }
}

function formatLabel(value, fallback) {
  if (!hasText(value)) return fallback;
  const label = value.replace(/[-_]/g, " ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderOrderItem(item, orderCurrency) {
  const name = hasText(item?.name) ? item.name : "Handmade piece";
  const quantity = Number.isInteger(item?.qty) && item.qty > 0 ? item.qty : 1;
  const price = Number.isFinite(item?.price) && item.price >= 0
    ? item.price
    : Number.NaN;
  const currency = item?.currency || orderCurrency;
  const imagePath = getSafeImagePath(item?.mainImage);
  const lineTotal = Number.isFinite(price) ? price * quantity : Number.NaN;

  return `
    <div class="flex items-center gap-3 sm:gap-4">
      <div class="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#EFE1C7] dark:bg-[#292A25] sm:h-16 sm:w-16">
        ${imagePath ? `<img data-order-item-image src="${escapeHtml(imagePath)}" alt="${escapeHtml(name)}" class="h-full w-full object-cover">` : ""}
        <span data-order-image-placeholder ${imagePath ? "hidden" : ""} class="material-symbols-outlined text-2xl text-[#605E56] dark:text-[#BFC9C5]" aria-hidden="true">image</span>
      </div>
      <div class="min-w-0 flex-1">
        <p class="break-words font-[Gelasio] text-[15px] font-semibold text-[#292A25] dark:text-[#E4E3DB]">${escapeHtml(name)}</p>
        <p class="mt-1 text-[12px] text-[#605E56] dark:text-[#BFC9C5]">Qty ${quantity} · ${escapeHtml(formatMoney(price, currency))} each</p>
      </div>
      <span class="shrink-0 text-right font-[Spline_Sans_Mono] text-[12px] tabular-nums text-[#292A25] dark:text-[#E4E3DB]">${escapeHtml(formatMoney(lineTotal, currency))}</span>
    </div>
  `;
}

function renderPage(content) {
  return `
    <main id="orders-page" class="min-h-[60vh] bg-[#F7F3E8] px-4 py-8 text-[#292A25] dark:bg-[#13140F] dark:text-[#E4E3DB] sm:py-14">
      <div class="mx-auto flex w-full max-w-3xl flex-col gap-6">
        ${content}
      </div>
    </main>
  `;
}

export default function Order(userId) {
  const result = loadLatestOrder(userId);

  if (result.status === "empty") {
    return renderPage(`
      <section class="rounded-xl border border-[#D2C5AD]/70 bg-[#FEFCF7] p-8 text-center dark:border-[#3F4946]/70 dark:bg-[#1B1C17]">
        <h1 class="font-[Gelasio] text-2xl font-semibold">No orders yet</h1>
        <p class="mt-3 text-[14px] text-[#605E56] dark:text-[#BFC9C5]">You have not placed an order yet.</p>
        <div class="mt-6">${PrimaryButton("Continue Shopping", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50]", "window.location.hash = '#product'")}</div>
      </section>
    `);
  }

  if (result.status === "error") {
    return renderPage(`
      <section role="alert" class="rounded-xl border border-[#D2C5AD]/70 bg-[#FEFCF7] p-8 text-center dark:border-[#3F4946]/70 dark:bg-[#1B1C17]">
        <h1 class="font-[Gelasio] text-2xl font-semibold">Order details unavailable</h1>
        <p class="mt-3 text-[14px] text-[#605E56] dark:text-[#BFC9C5]">We could not read valid order details. Please try again later.</p>
      </section>
    `);
  }

  const order = result.order;
  const customer = order.customer ?? {};
  const address = order.shippingAddress ?? {};
  const delivery = order.delivery ?? {};
  const payment = order.payment ?? {};
  const orderId = order.orderId || order.id;
  const customerName = hasText(customer.fullName) ? customer.fullName : "there";
  const recipientName = hasText(customer.fullName)
    ? customer.fullName
    : "Recipient unavailable";
  const orderStatus = formatLabel(order.status, "Confirmed");
  const addressLines = [
    address.street,
    [address.city, address.postalCode].filter(hasText).join(" "),
    address.country,
  ].filter(hasText);
  const itemsHtml = order.items.map((item) =>
    renderOrderItem(item, order.currency),
  ).join("");
  const currency = order.currency;
  const shippingCost = Number.isFinite(order.shippingCost)
    ? order.shippingCost
    : delivery.cost;

  return renderPage(`
    <section class="flex flex-col items-center gap-4 rounded-xl border border-[#D2C5AD]/70 bg-[#FEFCF7] p-6 text-center shadow-sm dark:border-[#3F4946]/70 dark:bg-[#1B1C17] sm:p-9">
      <div class="flex h-14 w-14 items-center justify-center rounded-full bg-[#155B50]/10 text-[#155B50] dark:bg-[#92D3C5]/15 dark:text-[#92D3C5] sm:h-16 sm:w-16">
        <span class="material-symbols-outlined text-[32px]" aria-hidden="true">check_circle</span>
      </div>
      <p class="font-[Spline_Sans_Mono] text-[12px] uppercase tracking-wider text-[#605E56] dark:text-[#BFC9C5]">Order #${escapeHtml(orderId)}</p>
      <h1 class="text-balance font-[Gelasio] text-2xl font-semibold sm:text-3xl">Thank you, ${escapeHtml(customerName)}. Your order is ${escapeHtml(orderStatus.toLowerCase())}.</h1>
      <p class="text-[14px] text-[#605E56] dark:text-[#BFC9C5]">Placed ${escapeHtml(formatDate(order.createdAt))}${hasText(customer.email) ? ` · Confirmation for ${escapeHtml(customer.email)}` : ""}</p>
      <span class="rounded-full bg-[#155B50]/10 px-3 py-1 text-[12px] font-semibold text-[#155B50] dark:bg-[#92D3C5]/15 dark:text-[#92D3C5]">${escapeHtml(orderStatus)}</span>
      <div class="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
        ${PrimaryButton("Continue Shopping", "w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50]", "window.location.hash = '#product'")}
        ${SecondaryButton("Return to Home", "w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155B50]", "window.location.hash = '#home'", "Return to Home")}
      </div>
    </section>

    <section class="flex flex-col gap-6 rounded-xl border border-[#D2C5AD]/70 bg-[#FEFCF7] p-5 shadow-sm dark:border-[#3F4946]/70 dark:bg-[#1B1C17] sm:p-8">
      <div class="grid grid-cols-1 gap-6 border-b border-[#D2C5AD]/70 pb-6 dark:border-[#3F4946]/70 sm:grid-cols-2">
        <div class="flex flex-col gap-1">
          <h2 class="font-[Gelasio] text-[18px] font-semibold">Shipping To</h2>
          <p class="text-[14px] text-[#605E56] dark:text-[#BFC9C5]">${escapeHtml(recipientName)}</p>
          ${addressLines.length ? addressLines.map((line) => `<p class="text-[14px] text-[#605E56] dark:text-[#BFC9C5]">${escapeHtml(line)}</p>`).join("") : '<p class="text-[14px] text-[#605E56] dark:text-[#BFC9C5]">Address unavailable</p>'}
        </div>
        <div class="flex flex-col gap-1">
          <h2 class="font-[Gelasio] text-[18px] font-semibold">Delivery &amp; Payment</h2>
          <p class="text-[14px] text-[#605E56] dark:text-[#BFC9C5]">${escapeHtml(formatLabel(delivery.method, "Delivery method unavailable"))}</p>
          <p class="text-[13px] text-[#605E56] dark:text-[#BFC9C5]">Shipping: ${escapeHtml(formatMoney(shippingCost, currency))}</p>
          <p class="mt-2 text-[13px] text-[#605E56] dark:text-[#BFC9C5]">Payment: ${escapeHtml(formatLabel(payment.method, "Payment method unavailable"))}</p>
        </div>
      </div>

      <div class="flex flex-col gap-4 border-b border-[#D2C5AD]/70 pb-6 dark:border-[#3F4946]/70">
        <h2 class="font-[Gelasio] text-xl font-semibold">Items Ordered</h2>
        ${itemsHtml}
      </div>

      <div class="flex flex-col gap-2 text-[14px]">
        <div class="flex items-center justify-between gap-4 text-[#605E56] dark:text-[#BFC9C5]">
          <span>Subtotal</span><span class="shrink-0 font-[Spline_Sans_Mono] tabular-nums text-[#292A25] dark:text-[#E4E3DB]">${escapeHtml(formatMoney(order.subtotal, currency))}</span>
        </div>
        <div class="flex items-center justify-between gap-4 text-[#605E56] dark:text-[#BFC9C5]">
          <span>Shipping</span><span class="shrink-0 font-[Spline_Sans_Mono] tabular-nums text-[#292A25] dark:text-[#E4E3DB]">${escapeHtml(formatMoney(shippingCost, currency))}</span>
        </div>
        <div class="mt-2 flex items-center justify-between gap-4 border-t border-[#D2C5AD]/70 pt-4 dark:border-[#3F4946]/70">
          <span class="font-[Gelasio] text-lg font-semibold">Total Paid</span>
          <span class="shrink-0 font-[Gelasio] text-xl font-semibold tabular-nums">${escapeHtml(formatMoney(order.total, currency))}</span>
        </div>
      </div>
    </section>
  `);
}

export function setupOrderPage(container = document) {
  container.querySelectorAll("[data-order-item-image]").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.nextElementSibling?.removeAttribute("hidden");
    }, { once: true });
  });
}