// The default export is imported without braces because ProductDetails
// uses "export default" in its component file.
import ProductDetails from "../components/ProductDetails.js"

// NavBar returns an HTML string, while setupNavBar attaches the
// menu, profile, theme, cart, and wishlist listeners after insertion.
import { NavBar, setupNavBar } from "../components/NavBar.js"

// ProductCard returns an HTML string for one product card.
import { ProductCard } from "../components/ProductCard.js"

// createMeetTheMakers returns a DOM section element, not an HTML string.
import { createMeetTheMakers } from "../components/makers.js"

// footer returns the complete Footer HTML string.
import { footer } from "../components/Footer.js"

// The invalid-product preview uses the existing Not Found page.
import { notFoundPage } from "./NotFound.js"

// Loads the complete JSON database.
// "async" means the function waits for browser work before returning.
export async function loadProducts() {
  // fetch asks the browser to retrieve the JSON file.
  const response =
    await fetch("./public/data/products.json")

  // response.ok is true for successful HTTP statuses such as 200.
  // If the file is missing or the server fails, throw an explicit error.
  if (!response.ok) {
    throw new Error(
      `Unable to load products: ${response.status}`
    )
  }

  // response.json converts the JSON text into a JavaScript object.
  return response.json()
}



// Extracts the product ID from the hash route "#product/#cer-01".
export function getProductIdFromHash() {
  // This exact prefix identifies the Product ID route.
  const prefix = "#product/#"

  // window.location.hash contains the browser address after the # symbol.
  const hash = window.location.hash

  // A different route, such " #shop", is not a Product ID route.
  if (!hash.startsWith(prefix)) {
    return null
  }

  // Remove "#product/#" and keep only the encoded ID.
  const encodedId = hash.slice(prefix.length)

  // "#product/#" without an ID is invalid.
  if (!encodedId) {
    return null
  }

  // Decode URL characters such as %20 back to their original characters.
  return decodeURIComponent(encodedId)
}




// Finds one product object inside database.products.
export function findProductById(database, productId) {
  // Array.find checks each product from left to right.
  // It returns the first product whose id exactly equals productId.
  return database.products.find(
    product => product.id === productId
  )
}




// Gets one product by ID.
// The optional database parameter prevents repeated JSON loading.
export async function getProductById(id, database) {
  // Missing IDs should not trigger a JSON request.
  if (!id) {
    return undefined
  }

  // If a database was supplied, use it.
  // Otherwise, load products.json using loadProducts().
  // ?? means "use the left value unless it is null or undefined".
  const productDatabase =
    database ?? await loadProducts()

  // Reuse the existing lookup helper instead of duplicating .find().
  return findProductById(productDatabase, id)
}

// Finds the maker whose id equals the product's makerId.
export function findMakerById(database, makerId) {
  return database.makers.find(
    maker => maker.id === makerId
  )
}

// Returns related products from the same category.
export function getRelatedProducts(database, product, limit = 4) {
  return database.products
    // filter keeps only products that pass every condition.
    .filter(
      related =>
        // Related products must have the same category.
        related.category === product.category &&
        // Never show the currently open product as a related card.
        related.id !== product.id
    )
    // Slice limits the result to the requested number, default 4.
    .slice(0, limit)
}

// Creates the inline JavaScript string expected by ProductCard's onClick
// parameter. ProductCard inserts this string into an article onclick.
function getProductCardClick(productId) {
  return `window.location.hash='product/#${encodeURIComponent(productId)}'`
}

// The makers component expects "craft", but products.json provides
// "specialty". This adapter adds craft without changing the component.
function adaptMaker(maker) {
  return {
    ...maker,
    craft: maker.specialty,
  }
}

// Builds the complete Product ID page HTML string.
// relatedProducts defaults to [] so the page still renders without cards.
export function productIdPage(product, relatedProducts = []) {
  // Converts "ceramics" to "Ceramics" for the breadcrumb.
  const categoryName =
    product.category.charAt(0).toUpperCase() +
    product.category.slice(1)

  // Convert each related product object into ProductCard HTML.
  // .join("") combines every card string into one HTML string.
  const relatedCards = relatedProducts
    .map(
      related =>
        ProductCard(
          related,
          getProductCardClick(related.id),
        )
    )
    .join("")

  return /*html*/ `
    // NavBar() returns HTML, so interpolation inserts it into the page.
    ${NavBar()}

    <main id="product-id-page" class="bg-[#F7F3E8] text-[#292A25] dark:bg-stone-950 dark:text-stone-100">
      // Breadcrumb navigation explains where the user is.
      <nav
        aria-label="Breadcrumb"
        class="mx-auto max-w-7xl px-6 py-4 text-xs text-stone-600 dark:text-stone-300 md:px-10 lg:px-12"
      >
        <ol class="flex flex-wrap items-center gap-2">
          // Home route.
          <li>
            <a href="#home" class="hover:underline">Home</a>
          </li>
          <li aria-hidden="true">/</li>
          // Shop route.
          <li>
            <a href="#shop" class="hover:underline">Shop</a>
          </li>
          <li aria-hidden="true">/</li>
          // Category route currently uses the Shop route.
          <li>
            <a href="#shop" class="hover:underline">${categoryName}</a>
          </li>
          <li aria-hidden="true">/</li>
          // aria-current="page" identifies the current breadcrumb item.
          <li aria-current="page" class="font-semibold text-[#155B50] dark:text-[#92D3C5]">
            ${product.name}
          </li>
        </ol>
      </nav>

      // data-product-details is a marker for the existing details section.
      <div data-product-details>
        // ProductDetails is a default export and returns an HTML string.
        ${ProductDetails(product)}
      </div>

      // data-maker-section is an empty placeholder.
      // previewProductIdPage replaces it with a DOM section element.
      <div data-maker-section></div>

      // Related products section.
      <section class="px-6 py-12 md:px-10 lg:px-12">
        <div class="mx-auto max-w-7xl">
          <h2 class="font-serif text-3xl font-bold text-stone-900 dark:text-stone-100 sm:text-4xl">
            Related Products
          </h2>
          <p class="mt-2 text-sm text-stone-600 dark:text-stone-300">
            More handmade pieces from the same collection.
          </p>

          // If related cards exist, show a responsive grid.
          // Otherwise, show an empty-state message.
          ${
            relatedCards
              ? `<div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  ${relatedCards}
                </div>`
              : `<p class="mt-8 text-sm text-stone-600 dark:text-stone-300">
                  No related products are available.
                </p>`
          }
        </div>
      </section>
    </main>

    // footer() returns an HTML string.
    ${footer()}
  `
}

// Reads the current hash, loads/uses the database, finds the product,
// and returns Product ID page HTML or null for an invalid ID.
export async function renderProductIdPage(database) {
  // Extract "cer-01" from "#product/#cer-01".
  const id =
    getProductIdFromHash()

  // Use a supplied database for tests/reuse.
  // Otherwise load products.json.
  const productDatabase =
    database ?? await loadProducts()

  // getProductById is async, so await receives the product object.
  const product =
    await getProductById(id, productDatabase)

  // Missing or invalid product IDs return null.
  if (!product) {
    return null
  }

  // Find products from the same category, excluding the current product.
  const relatedProducts =
    getRelatedProducts(productDatabase, product)

  // Pass both the product and related products to the page composer.
  return productIdPage(product, relatedProducts)
}

// Browser-only preview entry point.
// It modifies #app temporarily and does not change shared main.js/index.html.
export async function previewProductIdPage() {
  // Find the application root created by index.html.
  const app =
    document.getElementById("app")

  // A missing #app is a real configuration error.
  if (!app) {
    throw new Error("The #app element was not found")
  }

  // Load the complete database for the preview.
  const database =
    await loadProducts()

  // Create the page HTML using the current hash route.
  const html =
    await renderProductIdPage(database)

  // Invalid IDs use the existing Not Found page.
  if (!html) {
    const notFoundHtml = notFoundPage()

    app.innerHTML = notFoundHtml
    setupNavBar()

    return notFoundHtml
  }

  // Insert the complete Product ID HTML into #app.
  app.innerHTML = html

  // NavBar HTML is inserted now, so setupNavBar can attach listeners.
  setupNavBar()

  // Find the current product again to locate its maker.
  const product =
    findProductById(
      database,
      getProductIdFromHash(),
    )

  // The maker is only needed when the product exists.
  const maker =
    product
      ? findMakerById(database, product.makerId)
      : undefined

  // Find the empty maker placeholder created by productIdPage().
  const makerSlot =
    app.querySelector("[data-maker-section]")

  // replaceWith accepts a DOM element, so createMeetTheMakers can be used.
  if (makerSlot && maker) {
    makerSlot.replaceWith(
      createMeetTheMakers([
        adaptMaker(maker),
      ]),
    )
  }

  // Return the generated HTML for console inspection/reuse.
  return html
}