export const context = {
  categories: [],
  products: [],
  makers: [],
};

export const categories = context.categories;
export const products = context.products;
export const makers = context.makers;

const catalogUrl = new URL("../public/data/products.json", import.meta.url);

export async function loadContext() {
  const response = await fetch(catalogUrl);

  if (!response.ok) {
    throw new Error(`Unable to load catalog (${response.status}).`);
  }

  const data = await response.json();

  categories.splice(0, categories.length, ...(data.categories ?? []));
  products.splice(0, products.length, ...(data.products ?? []));
  makers.splice(0, makers.length, ...(data.makers ?? []));
  // console.log(context);

  return context;
}

export const contextLoadPromise = loadContext();
contextLoadPromise.catch((error) => {
  console.error(error);
});
