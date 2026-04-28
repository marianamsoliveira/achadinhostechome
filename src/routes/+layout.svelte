<script>
  /**
   * Root Layout — Carrega CSS global e Facebook Pixel.
   * A detecção de dispositivo é feita no server (hooks.server.js)
   * e exposta via +layout.server.js → data.device.
   */
  import './layout.css';
  import FacebookPixel from '$lib/components/FacebookPixel.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href="/logo.svg" />
</svelte:head>

<FacebookPixel />
{@render children()}
