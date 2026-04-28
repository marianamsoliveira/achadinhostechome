/**
 * Root layout server load — expõe device type para todos os layouts filhos.
 * @type {import('./$types').LayoutServerLoad}
 */
export async function load({ locals }) {
  return {
    device: locals.device || 'web'
  };
}
