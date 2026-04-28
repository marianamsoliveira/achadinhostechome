import { getProducts } from '$lib/server/products.server.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
  const products = await getProducts();
  return {
    products
  };
}
