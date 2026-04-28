<script>
  /**
   * MobileLayout — Wrapper mobile com Glass-nav e Bottom Navigation.
   */
  let { children } = $props();
</script>

<!-- Top Navigation Anchor -->
<header class="fixed top-0 w-full max-w-[480px] left-1/2 -translate-x-1/2 z-50 glass-nav border-b border-surface-container-high/50 shadow-lg flex justify-between items-center px-6 h-16">
  <span class="text-lg font-black tracking-tighter text-primary uppercase drop-shadow-sm">Achadinhos TechHome</span>
  <div class="flex gap-4">
    <button class="text-outline hover:text-primary active:scale-90 transition-all duration-200" aria-label="Pesquisar">
      <span class="material-symbols-outlined text-[22px]">search</span>
    </button>
    <button class="relative text-outline hover:text-primary active:scale-90 transition-all duration-200" aria-label="Notificações">
      <span class="material-symbols-outlined text-[22px]">notifications</span>
      <span class="absolute top-0 right-0 w-2 h-2 bg-secondary-container rounded-full ring-2 ring-background"></span>
    </button>
  </div>
</header>

<!-- Page Content -->
<div class="w-full max-w-[480px] mx-auto pt-24 px-5 pb-32 flex flex-col items-center min-h-screen">
  {@render children()}
</div>

<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-4 w-[92%] max-w-[440px] left-1/2 -translate-x-1/2 z-50 glass-nav border border-surface-container-high/60 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex justify-around items-center h-20 px-4">
  <a href="/" class="flex flex-col items-center justify-center text-primary bg-primary/10 rounded-2xl px-4 py-2 active:scale-90 transition-all duration-300">
    <span class="material-symbols-outlined text-[28px]">local_fire_department</span>
    <span class="text-[10px] font-bold uppercase tracking-wider mt-0.5">Deals</span>
  </a>
  <a href="#" class="flex flex-col items-center justify-center text-outline hover:text-primary transition-all active:scale-90 duration-300 px-4 py-2">
    <span class="material-symbols-outlined text-[26px]">search</span>
    <span class="text-[10px] font-bold uppercase tracking-wider mt-0.5 opacity-70">Search</span>
  </a>
  <a href="#" class="flex flex-col items-center justify-center text-outline hover:text-primary transition-all active:scale-90 duration-300 px-4 py-2">
    <span class="material-symbols-outlined text-[26px]">bookmark</span>
    <span class="text-[10px] font-bold uppercase tracking-wider mt-0.5 opacity-70">Saved</span>
  </a>
  <a href="#" class="flex flex-col items-center justify-center text-outline hover:text-primary transition-all active:scale-90 duration-300 px-4 py-2">
    <span class="material-symbols-outlined text-[26px]">person</span>
    <span class="text-[10px] font-bold uppercase tracking-wider mt-0.5 opacity-70">Profile</span>
  </a>
</nav>
