<script>
  /**
   * Rota raiz — Roteador condicional Web/Mobile.
   * Importa e renderiza o componente correto baseado no device detectado via SSR.
   */
  import MobilePage from '$lib/pages/MobileLanding.svelte';
  import WebPage from '$lib/pages/WebLanding.svelte';
  import MobileLayout from '$lib/layouts/MobileLayout.svelte';
  import WebLayout from '$lib/layouts/WebLayout.svelte';

  let { data } = $props();

  const isMobile = $derived(data.device === 'mobile');
</script>

{#if isMobile}
  <MobileLayout>
    <MobilePage products={data.products} />
  </MobileLayout>
{:else}
  <WebLayout>
    <WebPage products={data.products} />
  </WebLayout>
{/if}
