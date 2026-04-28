/**
 * Device Detection — SSR-only.
 * Analisa o User-Agent para determinar se o dispositivo é mobile ou desktop.
 *
 * @module $lib/server/device
 */

const MOBILE_UA_REGEX =
  /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i;

const TABLET_UA_REGEX = /iPad|Android(?!.*Mobile)|Tablet/i;

/**
 * Detecta o tipo de dispositivo a partir do User-Agent.
 * Tablets são tratados como 'web' (viewport ≥ 768px geralmente).
 *
 * @param {string} userAgent
 * @returns {'mobile' | 'web'}
 */
export function detectDevice(userAgent) {
  if (!userAgent) return 'web';

  // Tablet → web (telas grandes o suficiente)
  if (TABLET_UA_REGEX.test(userAgent)) return 'web';

  // Mobile → mobile
  if (MOBILE_UA_REGEX.test(userAgent)) return 'mobile';

  return 'web';
}

/**
 * Helper rápido.
 * @param {string} userAgent
 * @returns {boolean}
 */
export function isMobile(userAgent) {
  return detectDevice(userAgent) === 'mobile';
}
