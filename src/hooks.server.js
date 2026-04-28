import { env } from '$env/dynamic/private';
import { detectDevice } from '$lib/server/device.js';

/**
 * Security headers + Device Detection.
 * Protege contra clickjacking, MIME sniffing e controla referrer.
 * Injeta `event.locals.device` para uso nos layouts.
 *
 * @type {import('@sveltejs/kit').Handle}
 */
export async function handle({ event, resolve }) {
  // ── Device Detection (SSR) ──
  const userAgent = event.request.headers.get('user-agent') || '';
  event.locals.device = detectDevice(userAgent);

  const response = await resolve(event);

  // ── Security Headers ──
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://connect.facebook.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https: blob:",
      "connect-src 'self' https://www.facebook.com https://connect.facebook.net",
      "frame-src 'none'"
    ].join('; ')
  );

  // ── Cache Headers para assets estáticos ──
  const url = event.url.pathname;
  if (url.match(/\.(webp|png|svg|jpg|jpeg|ico|woff2?)$/)) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }

  return response;
}
