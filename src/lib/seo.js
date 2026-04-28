/**
 * Helpers de SEO compartilhados entre versões web e mobile.
 *
 * @module $lib/seo
 */

/**
 * Gera a URL absoluta de uma imagem para uso em OG tags.
 * @param {string} imagePath
 * @param {string} siteUrl
 * @returns {string}
 */
export function getAbsoluteImageUrl(imagePath, siteUrl) {
  if (imagePath.startsWith('http')) return imagePath;
  return `${siteUrl}${imagePath}`;
}

/** Constantes de branding reutilizáveis */
export const SITE_NAME = 'Achadinhos TechHome';
export const SITE_DESCRIPTION =
  'Curadoria diária das melhores ofertas em tecnologia, smart home e gadgets com preços imbatíveis.';
