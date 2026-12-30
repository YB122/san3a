# Order Page Implementation Plan

## Scope and design references

Build the order confirmation page from the four supplied Stitch references:

- Desktop light: `stitch_san_a_artisan_crafts_marketplace/order_confirmation_desktop_light/code.html`
- Desktop dark: `stitch_san_a_artisan_crafts_marketplace/order_confirmation_desktop_dark/code.html`
- Tablet light: `stitch_san_a_artisan_crafts_marketplace/order_confirmation_tablet_light/code.html`
- Mobile light: `stitch_san_a_artisan_crafts_marketplace/order_confirmation_mobile_light/code.html`

Use one responsive page implementation that follows the existing app theme. Do not duplicate the shared navbar or footer.
Checkout/order creation and saving to `order:<userId>` are owned by another developer; this task consumes that storage contract and does not change checkout.

## Ordered tasks

### 1. Use the existing route and confirm auth/order behavior — Done

- Use the hash route `#orders` (URL form `/#orders`), already recognized by `src/main.js`. Do not introduce `/orders` unless SPA fallback and direct-path routing are separately configured.
- The `user` localStorage key is expected to contain an object shaped like `{ name, email, password, id }`. A missing key, invalid JSON, or missing/empty `id` is unauthenticated; redirect to `#login`.
- Read only `id` for the order key (`order:<id>`); the order page does not need to read or use `password`.
- For multiple stored orders, show the most recent valid order by `createdAt`, matching the single-order confirmation design.
- Login and signup screens are owned by another developer. This task only redirects unauthenticated users to `#login`; do not implement or modify login/signup pages.

**Completion:** Route, redirect target, user-ID formats, and multi-order behavior are documented. Login/signup implementation is explicitly out of scope.

### 2. Add order-page route integration and access guard — Done

- Wire `#orders` into the app route handler and render `Order.js` inside the existing app shell.
- Reuse the shared user-ID helper, validating the agreed `{ name, email, password, id }` user object and deriving the order identity from `id`.
- Redirect missing, malformed, or ID-less user data to `#login` without rendering order content.
- Keep login/signup page implementation out of scope; the destination is provided by the other developer.

**Completion:** The authenticated order route renders; missing, malformed, or ID-less users are redirected to `#login`.

### 3. Load, validate, and select stored order data — Done

- Read `order:<userId>` and parse it as an array.
- Treat a missing key and an empty array as “no order yet.”
- Keep validation focused on what is needed to identify and sort an order: an object with `orderId` or `id`, a valid `createdAt`, and a non-empty `items` array. Other display fields may be missing and should use fallbacks when rendered.
- Select the most recent valid order by `createdAt`; show a clear error state for malformed JSON, a non-array value, or when no valid records exist.
- Escape rendered user/order text and reject unsafe or cross-origin image paths.

**Completion:** Valid order records are selected and rendered safely; missing, empty, or invalid data has an intentional state.

### 4. Build the confirmation content — Done

- Show confirmation/status, order ID, a thank-you message using the customer's name, and the order date.
- Show shipping destination, delivery method/cost, and payment method.
- Render each ordered item with image, name, quantity, unit/line price, and currency.
- Show subtotal, shipping cost, and total from the stored order. Format money using the order currency and do not substitute hardcoded design sample values.
- Include the design's Continue Shopping and Return Home actions using actual app routes.
- Use the shared `PrimaryButton` and `SecondaryButton` components for page actions.

**Completion:** All visible order details come from the selected stored order.

### 5. Implement the no-order experience — Done

- For a missing order key or an empty order array, show an appropriate no-order state.
- Provide a clear action to the product catalog (`#product`).
- Keep the no-order state distinct from malformed-data and unauthenticated states.

**Completion:** Users with no order see a useful empty state; they are not shown sample confirmation data.

### 6. Match responsive and theme designs — Done

- Match the desktop confirmation hierarchy: success panel, shipping/delivery details, item list, and price summary.
- Adapt spacing, typography, buttons, address layout, and item rows for tablet and mobile.
- Support light and dark modes through the existing app theme mechanism.
- Check narrow viewports for overflow and long customer/item/address values.

**Completion:** One implementation follows all four references across breakpoints and both themes.
**Verification:** Checked mobile (390px), tablet (768px), and desktop (1440px) layouts for horizontal overflow; confirmed light and dark page backgrounds.

### 7. Accessibility and robustness pass — Done

- Use semantic headings, sections, and accessible labels.
- Provide useful alternative text for product images and a fallback when an image is unavailable.
- Ensure keyboard focus is visible and all links/actions are usable without a pointer.
- Avoid injecting untrusted localStorage content as raw HTML.

**Completion:** Core order details and actions are accessible and safely rendered.

### 8. Verify the order page — Done

Test at minimum:

- Missing `user`, malformed `user`, and valid user IDs.
- Missing `order:<userId>`, empty array, one order, and multiple orders using the agreed selection behavior.
- Invalid JSON and incomplete order records.
- Multiple items, missing images, non-EGP currencies, and long text.
- Given an order saved by the checkout developer under the expected per-user key, the page displays its values.
- Mobile, tablet, desktop, light theme, and dark theme.
- Redirect unauthenticated users to `#login` and verify the product-catalog navigation action. Login-screen rendering is owned by the other developer.

**Completion:** Auth gating, order rendering, empty/error states, and responsive/theme behavior pass focused checks against the agreed storage contract.
**Verification:** Confirmed latest-order selection, stored USD formatting, escaped text, broken-image fallback, keyboard-focusable shared buttons, and both navigation actions in the browser.

## Repository observations before implementation

- `src/pages/Order.js` now loads the user's stored orders and renders the responsive confirmation and empty/error states.
- `src/main.js` renders `#orders` inside the shared app shell and redirects unauthenticated users to `#login`. Login/signup rendering is owned by another developer.
- `src/pages/Checkout.js` currently saves orders under the shared `san3a_orders` key in this worktree. This is noted for coordination only; the checkout developer owns changing it to `order:<userId>`.
- The order confirmation references contain static example data and their own header/footer. Reuse the page content/design only; use real order data and the existing shared app shell.

## Progress

- Tasks 1–8 are complete.
- The page implementation depends on checkout providing the agreed `order:<userId>` array contract.