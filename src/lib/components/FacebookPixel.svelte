<script>
  /**
   * FacebookPixel — Injeta o script do Meta Pixel dinamicamente.
   * Lê o ID da variável de ambiente PUBLIC_FB_PIXEL_ID.
   * Não renderiza nada se o ID não estiver configurado.
   */
  import { env } from '$env/dynamic/public';
  import { onMount } from 'svelte';

  const pixelId = env.PUBLIC_FB_PIXEL_ID;
  const isConfigured = pixelId && pixelId !== 'YOUR_PIXEL_ID';

  onMount(() => {
    if (!isConfigured || typeof window === 'undefined') return;

    // Evita inicialização duplicada
    if (window.fbq) return;

    /* eslint-disable */
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */

    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  });
</script>

<svelte:head>
  {#if isConfigured}
    <!-- noscript fallback para Facebook Pixel -->
    {@html `<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" alt="" /></noscript>`}
  {/if}
</svelte:head>
