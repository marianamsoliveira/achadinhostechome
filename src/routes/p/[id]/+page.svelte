<script>
  /**
   * Página do Produto — Roteador Web/Mobile.
   * Exibe SecuritySpinner → dispara Pixel → redirect 302 server-side.
   */
  import { env } from '$env/dynamic/public';
  import SecuritySpinner from '$lib/components/SecuritySpinner.svelte';
  import { SITE_NAME, getAbsoluteImageUrl } from '$lib/seo.js';

  import MobileLayout from '$lib/layouts/MobileLayout.svelte';
  import WebLayout from '$lib/layouts/WebLayout.svelte';

  let { data } = $props();

  const product = $derived(data.product);
  const isMobile = $derived(data.device === 'mobile');
  const siteUrl = env.PUBLIC_SITE_URL || '';
  const ogImage = $derived(getAbsoluteImageUrl(product.image, siteUrl));

  function handleVerificationComplete() {
    // Dispara o Pixel do Facebook antes de redirecionar
    if (typeof window !== 'undefined' && typeof window.fbq !== 'undefined') {
      window.fbq('track', 'Lead', {
        content_name: product.name,
        content_category: 'affiliate_redirect'
      });
    }

    // Redirect 302 server-side via ?go=1
    setTimeout(() => {
      window.location.href = `/p/${product.id}?go=1`;
    }, 300);
  }
</script>

<svelte:head>
  <title>{product.name} — {SITE_NAME}</title>
  <meta name="description" content="Compre {product.name} com desconto exclusivo na loja oficial. Oferta por tempo limitado!" />
  <link rel="canonical" href={`${siteUrl}/p/${product.id}`} />

  <!-- Open Graph -->
  <meta property="og:type" content="product" />
  <meta property="og:title" content="{product.name} — {SITE_NAME}" />
  <meta property="og:description" content="Desconto exclusivo aplicado automaticamente. Aproveite!" />
  <meta property="og:image" content={ogImage} />
  <meta property="og:url" content={`${siteUrl}/p/${product.id}`} />
  <meta property="og:site_name" content={SITE_NAME} />

  <!-- Twitter/X -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{product.name} — {SITE_NAME}" />
  <meta name="twitter:description" content="Desconto exclusivo aplicado automaticamente. Aproveite!" />
  <meta name="twitter:image" content={ogImage} />

  <link rel="preload" as="image" href={product.image} />
</svelte:head>

{#if isMobile}
  <MobileLayout>
    <section class="flex-1 flex items-center justify-center w-full mt-24 px-4">
      <div class="max-w-sm w-full bg-surface-container-high rounded-3xl shadow-xl overflow-hidden border border-outline-variant p-6 animate-fade-in-up">
        <div class="flex items-center justify-center mb-2">
          <img
            src="/logo.svg"
            alt={SITE_NAME}
            width="120"
            height="120"
            class="w-14 h-14 object-contain"
          />
        </div>
        <SecuritySpinner onComplete={handleVerificationComplete} />
      </div>
    </section>
  </MobileLayout>
{:else}
  <WebLayout>
    <main class="flex-1 flex items-center justify-center w-full p-4 bg-background">
      <div class="max-w-md w-full bg-surface-container-high rounded-3xl shadow-xl overflow-hidden border border-outline-variant p-8 animate-fade-in-up">
        <div class="flex items-center justify-center mb-4">
          <img
            src="/logo.svg"
            alt={SITE_NAME}
            width="120"
            height="120"
            class="w-16 h-16 object-contain"
          />
        </div>
        <SecuritySpinner onComplete={handleVerificationComplete} />
      </div>
    </main>
  </WebLayout>
{/if}
