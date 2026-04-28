import { redirect } from '@sveltejs/kit';
import { getProductById } from '$lib/server/products.server.js';

/**
 * Product page load — Compartilhado (rota raiz).
 * Busca o produto e redireciona via 302 server-side quando ?go=1.
 *
 * @type {import('./$types').PageServerLoad}
 */
export async function load({ params, url }) {
  const product = await getProductById(params.id);

  // Se o query param ?go=1 estiver presente, faz o redirect 302 server-side
  if (url.searchParams.get('go') === '1') {
    throw redirect(302, product.affiliateUrl);
  }

  return { product };
}
