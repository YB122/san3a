const baseClasses =
  "inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold";

export function PrimaryButton(label, className = "", onClick = "") {
  return `<button type="button" onclick="${onClick}" class="${baseClasses} ${className}  border-0 bg-[#155B50] text-white dark:bg-[#92D3C5] dark:text-[#003730]">${label}</button>`;
}

export function SecondaryButton(label, className = "", onClick = "") {
  return `<button type="button" onclick="${onClick}" class="${baseClasses} ${className} border border-[#155B50] bg-[#FEFCF7] text-[#155B50] dark:border-[#92D3C5] dark:bg-transparent dark:text-[#92D3C5]">${label}</button>`;
}

export function DisabledButton(label, className = "", onClick = "") {
  return `<button type="button" onclick="${onClick}" class="${baseClasses} ${className} border-0 cursor-not-allowed bg-[#98AB97] text-white dark:bg-[#3F4946] dark:text-[#89938F]" disabled aria-disabled="true">${label}</button>`;
}
