<script>
  /**
   * Web Landing — Desktop Link in Bio (Stitch Web Layout).
   * Layout inspirado no projeto Stitch ID: 13131444586377258474 (Desktop).
   */
  import { env } from '$env/dynamic/public';
  import { socialLinks } from '$lib/data/links.js';
  import { SITE_NAME, SITE_DESCRIPTION, getAbsoluteImageUrl } from '$lib/seo.js';

  let { products = [] } = $props();

  const siteUrl = env.PUBLIC_SITE_URL || '';
  const ogImage = getAbsoluteImageUrl('/logo.png', siteUrl);

  /** 
   * Determina o ícone baseado no nome ou categoria (heurística simples)
   */
  function getFallbackIcon(name = '') {
    const n = name.toLowerCase();
    if (n.includes('celular') || n.includes('iphone') || n.includes('smartphone')) return 'smartphone';
    if (n.includes('fone') || n.includes('headset')) return 'headphones';
    if (n.includes('relogio') || n.includes('watch')) return 'watch';
    if (n.includes('casa') || n.includes('smart')) return 'home_iot_device';
    return 'shopping_cart';
  }
</script>

<svelte:head>
  <title>{SITE_NAME} — Ofertas e Links</title>
  <meta name="description" content={SITE_DESCRIPTION} />
  <meta property="og:title" content="{SITE_NAME} — Ofertas e Links" />
  <meta property="og:description" content={SITE_DESCRIPTION} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={siteUrl} />
  <meta property="og:image" content={ogImage} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main class="w-full max-w-[540px] px-6 py-20 flex-1 flex flex-col items-center gap-12 relative z-10">
  <!-- Header / Logo -->
  <header class="flex flex-col items-center text-center gap-4 w-full animate-fade-in-up">
    <div class="relative group">
      <div class="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/30 transition-all duration-500"></div>
      <div class="w-28 h-28 rounded-full overflow-hidden border-2 border-surface-container-high shadow-2xl relative z-10 p-1 bg-background">
        <img src="/logo.png" alt="{SITE_NAME} Logo" class="w-full h-full object-cover rounded-full" width="112" height="112" />
      </div>
    </div>
    <div class="flex flex-col gap-1">
      <h1 class="text-3xl font-black text-primary tracking-tight">{SITE_NAME}</h1>
      <p class="text-base font-medium text-text-secondary max-w-[340px] leading-relaxed">{SITE_DESCRIPTION}</p>
    </div>
  </header>

  <!-- Affiliate Links List -->
  <div class="w-full flex flex-col gap-5 animate-fade-in-up" style="animation-delay: 100ms;">
    {#each products as product}
      <a 
        href={`/p/${product.id}`}
        class="group relative w-full bg-surface-container/30 backdrop-blur-md border border-surface-container-high/50 rounded-2xl p-3 flex items-center shadow-lg hover:bg-surface-container/50 hover:border-primary/40 transition-all duration-300 active:scale-[0.99]"
      >
        <div class="w-14 h-14 bg-surface-container-high/80 rounded-xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300 overflow-hidden">
          {#if product.image}
            <img src={product.image} alt={product.name} class="w-full h-full object-cover" />
          {:else}
            <span class="material-symbols-outlined text-3xl text-primary drop-shadow-sm">
              {getFallbackIcon(product.name)}
            </span>
          {/if}
        </div>

        <div class="flex-1 px-5 flex flex-col justify-center gap-0.5">
          <span class="font-bold text-xs uppercase tracking-[0.1em] text-outline opacity-70 group-hover:text-primary/70 transition-colors">Curadoria TecHome</span>
          <span class="font-bold text-lg text-on-surface group-hover:text-primary transition-colors leading-tight line-clamp-1">{product.name}</span>
        </div>

        <div class="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high/40 text-outline group-hover:text-primary group-hover:bg-primary/10 transition-all mr-2">
          <span class="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </div>
      </a>
    {/each}
  </div>

  <!-- Secondary Action / Newsletter -->
  <div class="w-full bg-gradient-to-br from-surface-container/40 to-surface-container-low/40 backdrop-blur-xl rounded-3xl p-8 border border-surface-container-high/50 flex flex-col gap-4 items-center text-center animate-fade-in-up shadow-2xl relative overflow-hidden" style="animation-delay: 200ms;">
    <div class="absolute -bottom-10 -left-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
    <div class="flex flex-col gap-1">
      <span class="font-black text-lg text-on-surface">Alertas de Preço em Tempo Real</span>
      <p class="text-sm text-text-secondary">Seja o primeiro a saber quando o preço cair.</p>
    </div>
    <form class="flex w-full gap-3 mt-2" onsubmit={(e) => e.preventDefault()}>
      <div class="relative flex-1">
        <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">mail</span>
        <input 
          class="w-full bg-surface-container-lowest/50 border border-surface-container-high rounded-xl pl-10 pr-3 py-3 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 placeholder:text-outline/50 text-sm transition-all" 
          placeholder="seu@email.com" 
          type="email"
        />
      </div>
      <button class="bg-primary text-on-primary font-black text-sm px-6 rounded-xl hover:bg-primary-container transition-all active:scale-95 shadow-lg shadow-primary/20">Assinar</button>
    </form>
  </div>
</main>

<!-- Social Footer -->
<footer class="w-full max-w-[540px] py-10 flex flex-col items-center gap-8 border-t border-surface-container-high/30 mt-auto animate-fade-in-up" style="animation-delay: 300ms;">
  <div class="flex justify-center gap-4">
    {#each socialLinks as social}
      <a 
        href={social.href} 
        aria-label={social.name}
        class="w-12 h-12 flex items-center justify-center bg-surface-container/50 text-outline hover:text-primary hover:bg-primary/5 rounded-2xl transition-all active:scale-90 shadow-sm"
      >
        <span class="material-symbols-outlined text-2xl">{social.icon}</span>
      </a>
    {/each}
  </div>
  
  <div class="flex flex-col items-center gap-3">
    <div class="flex gap-6">
      <a href="#" class="text-xs font-bold text-text-secondary hover:text-primary transition-all uppercase tracking-widest">Privacy</a>
      <a href="#" class="text-xs font-bold text-text-secondary hover:text-primary transition-all uppercase tracking-widest">Terms</a>
      <a href="#" class="text-xs font-bold text-text-secondary hover:text-primary transition-all uppercase tracking-widest">Contact</a>
    </div>
    <p class="text-[10px] text-outline/50 uppercase tracking-[0.2em]">{SITE_NAME} © 2024 • Excellence in Tech</p>
  </div>
</footer>
