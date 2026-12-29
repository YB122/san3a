const baseClasses =
  "inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-colors duration-200";

export function PrimaryButton(label, className = "", onClick = "", attributes = "") {
  return `<button type="button" onclick="${onClick}" ${attributes} class="${baseClasses} ${className} border-0 bg-[#155B50] text-white hover:bg-[#0F493F] hover:opacity-90 dark:bg-[#92D3C5] dark:text-[#003730] dark:hover:bg-[#77BBAE]">${label}</button>`;
}

export function SecondaryButton(label, className = "", onClick = "", ariaLabel = "") {
  const ariaLabelAttribute = ariaLabel ? ` aria-label="${ariaLabel}"` : "";
  return `<button type="button" onclick="${onClick}" ${ariaLabelAttribute} class="${baseClasses} ${className} border border-[#155B50] bg-[#FEFCF7] text-[#155B50] hover:bg-[#155B50]/10 dark:border-[#92D3C5] dark:bg-transparent dark:text-[#92D3C5] dark:hover:bg-[#92D3C5]/10">${label}</button>`;
}

export function DisabledButton(label, className = "", onClick = "") {
  return `<button type="button" onclick="${onClick}" disabled aria-disabled="true" class="${baseClasses} ${className} border-0 cursor-not-allowed bg-[#98AB97] text-white dark:bg-[#3F4946] dark:text-[#89938F]">${label}</button>`;
}

