import { NavBar, setupNavBar } from "../components/NavBar.js"
import { footer } from "../components/Footer.js"
import {
  PrimaryButton,
  SecondaryButton,
} from "../components/Button.js"

export function notFoundPage() {
  return /*html*/ `
    ${NavBar()}

    <main
      id="not-found-page"
      class="min-h-screen bg-[#F7F3E8] text-[#292A25] dark:bg-stone-950 dark:text-stone-100"
    >
      <section
        class="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-16 text-center sm:py-20"
      >
        <div class="relative flex w-full flex-col items-center">
          <p
            aria-hidden="true"
            class="font-serif font-bold leading-none text-[#E5DCCB] dark:text-stone-800"
            style="font-size: clamp(7rem, 24vw, 12rem); line-height: .82;"
          >
            404
          </p>

          <svg
            aria-hidden="true"
            viewBox="0 0 220 190"
            class="-mt-14 h-40 w-40 sm:-mt-16 sm:h-44 sm:w-44"
          >
            <path
              d="M93 18h34l6 28c29 10 45 34 45 65 0 34-21 64-68 64s-68-30-68-64c0-31 16-55 45-65l6-28Z"
              fill="#A85F3F"
            />
            <path
              d="M92 18h36"
              fill="none"
              stroke="#8B4A2C"
              stroke-width="10"
              stroke-linecap="round"
            />
            <path
              d="M53 96c27 13 87 13 114 0M55 126c26 12 85 12 110 0"
              fill="none"
              stroke="#F7F3E8"
              stroke-width="7"
              stroke-linecap="round"
            />
            <path
              d="M110 45c-13 18-26 31-42 43M110 45c13 18 27 31 42 43"
              fill="none"
              stroke="#F7F3E8"
              stroke-width="6"
              stroke-linecap="round"
            />
            <path
              d="M110 45c-8 11-10 20-4 29 6 8 14 11 15 21"
              fill="none"
              stroke="#F7F3E8"
              stroke-width="5"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <h1 class="mt-2 font-serif text-3xl font-bold text-[#155B50] dark:text-[#92D3C5] sm:text-4xl">
          Oops! A piece is missing.
        </h1>

        <p class="mt-3 max-w-2xl text-sm leading-7 text-stone-600 dark:text-stone-300 sm:text-base">
          The page you're looking for may have moved or no longer exists.
        </p>

        <div class="mt-8 flex flex-wrap justify-center gap-3">
          ${PrimaryButton(
            "Return to Home",
            "",
            "window.location.hash='home'",
          )}
          ${SecondaryButton(
            "View Products",
            "",
            "window.location.hash='shop'",
          )}
        </div>
      </section>
    </main>

    ${footer()}
  `
}

export function previewNotFoundPage() {
  const app =
    document.getElementById("app")

  if (!app) {
    throw new Error("The #app element was not found")
  }

  const html = notFoundPage()

  app.innerHTML = html
  setupNavBar()

  return html
}
