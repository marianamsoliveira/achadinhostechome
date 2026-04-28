<script>
  /**
   * Mobile Landing — Link in Bio (Stitch Mobile Layout).
   * Layout inspirado no projeto Stitch ID: 13131444586377258474.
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

<!-- Profile Header Section -->
<section class="flex flex-col items-center text-center mb-8 animate-fade-in-up" style="animation-delay: 50ms;">
  <div class="relative w-24 h-24 mb-4">
    <div class="absolute inset-0 bg-primary-container rounded-full animate-pulse opacity-20"></div>
    <img 
      src="/logo.png" 
      alt="{SITE_NAME} Logo" 
      class="w-24 h-24 rounded-full border-4 border-surface-container-high shadow-xl object-cover relative z-10" 
      width="96"
      height="96"
    />
  </div>
  <h2 class="text-2xl font-bold text-on-surface mb-2">{SITE_NAME}</h2>
  <p class="text-base text-text-secondary px-4">{SITE_DESCRIPTION}</p>
</section>

<!-- High-Priority Affiliate Links -->
<div class="w-full flex flex-col gap-4 mb-12 animate-fade-in-up" style="animation-delay: 100ms;">
  {#each products as product}
    <a 
      href={`/p/${product.id}`}
      class="group relative w-full bg-surface-container/40 backdrop-blur-md border border-surface-container-high/60 p-4 rounded-2xl flex items-center gap-4 transition-all hover:bg-surface-container/60 hover:border-primary/30 active:scale-[0.98] shadow-[0_4px_20px_rgba(0,0,0,0.2)] overflow-hidden"
    >
      <div class="w-16 h-16 bg-surface-container-high/80 rounded-xl flex items-center justify-center shrink-0 shadow-inner overflow-hidden">
        {#if product.image}
          <img src={product.image} alt={product.name} class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        {:else}
          <span class="material-symbols-outlined text-3xl text-primary/80 group-hover:scale-110 transition-transform duration-300">
            {getFallbackIcon(product.name)}
          </span>
        {/if}
      </div>

      <div class="flex flex-col flex-1 gap-0.5">
        <span class="font-bold text-[13px] uppercase tracking-wider text-outline opacity-80">Achadinho do Dia</span>
        <span class="text-on-surface font-bold text-[17px] leading-tight group-hover:text-primary transition-colors line-clamp-2">{product.name}</span>
      </div>

      <div class="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container-high/50 text-outline group-hover:text-primary group-hover:bg-primary/10 transition-all">
        <span class="material-symbols-outlined text-xl group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
      </div>
    </a>
  {/each}
</div>

<!-- Newsletter Section -->
<section class="w-full bg-gradient-to-br from-surface-container to-surface-container-low border border-surface-container-high/50 p-7 rounded-[2rem] mb-12 animate-fade-in-up shadow-inner relative overflow-hidden" style="animation-delay: 200ms;">
  <div class="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
  <h3 class="text-xl font-black text-on-surface mb-2 flex items-center gap-2">
    <span class="material-symbols-outlined text-primary">notifications_active</span>
    Price Alerts
  </h3>
  <p class="text-sm text-outline mb-6 leading-relaxed">Receba alertas de baixas históricas diretamente no seu e-mail e não perca nenhuma oferta.</p>
  <form class="flex flex-col gap-3" onsubmit={(e) => e.preventDefault()}>
    <div class="relative">
      <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">mail</span>
      <input 
        class="w-full h-14 pl-12 pr-4 bg-surface-container-lowest/50 border border-surface-container-high rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 text-on-surface placeholder:text-outline/60 transition-all" 
        placeholder="Seu melhor e-mail" 
        type="email"
      />
    </div>
    <button class="w-full h-14 bg-primary text-on-primary font-black rounded-2xl active:scale-95 transition-all hover:bg-primary-container shadow-lg shadow-primary/10 flex items-center justify-center gap-2" type="submit">
      Ativar Alertas Agora
      <span class="material-symbols-outlined text-xl">bolt</span>
    </button>
  </form>
</section>

<!-- Footer -->
<footer class="w-full py-12 mb-4 border-t border-surface-container-high/30 flex flex-col items-center gap-8 text-center animate-fade-in-up" style="animation-delay: 300ms;">
  <div class="flex gap-4">
    {#each socialLinks as social}
      <a href={social.href} class="w-12 h-12 flex items-center justify-center bg-surface-container-high/50 text-outline hover:text-primary hover:bg-primary/5 rounded-2xl transition-all active:scale-90" aria-label={social.name}>
        <span class="material-symbols-outlined text-2xl">{social.icon}</span>
      </a>
    {/each}
  </div>
  
  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
      <span class="text-primary font-black uppercase tracking-[0.2em] text-[11px]">{SITE_NAME}</span>
      <p class="text-[11px] font-medium tracking-wide text-outline/60 uppercase">Curadoria de Tecnologia</p>
    </div>
    
    <div class="flex flex-wrap justify-center gap-x-6 gap-y-2">
      <a href="#" class="text-xs font-semibold text-text-secondary hover:text-primary transition-all">Privacy Policy</a>
      <a href="#" class="text-xs font-semibold text-text-secondary hover:text-primary transition-all">Terms of Service</a>
      <a href="#" class="text-xs font-semibold text-text-secondary hover:text-primary transition-all">Contact</a>
    </div>
    
    <p class="text-[10px] text-outline/40 mt-2">© 2024 {SITE_NAME}. Built with Precision.</p>
  </div>
</footer>
