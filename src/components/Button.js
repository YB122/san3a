const baseClasses =
  "inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-colors duration-200";

export function PrimaryButton(label) {
  return `<button type="button" class="${baseClasses} border-0 bg-[#155B50] text-white hover:bg-[#0F493F] dark:bg-[#92D3C5] dark:text-[#003730] dark:hover:bg-[#77BBAE]">${label}</button>`;
}

export function SecondaryButton(label) {
  return `<button type="button" class="${baseClasses} border border-[#155B50] bg-[#FEFCF7] text-[#155B50] hover:bg-[#155B50]/10 dark:border-[#92D3C5] dark:bg-transparent dark:text-[#92D3C5] dark:hover:bg-[#92D3C5]/10">${label}</button>`;
}

export function DisabledButton(label) {
  return `<button type="button" disabled aria-disabled="true" class="${baseClasses} border-0 cursor-not-allowed bg-[#98AB97] text-white dark:bg-[#3F4946] dark:text-[#89938F]">${label}</button>`;
}
