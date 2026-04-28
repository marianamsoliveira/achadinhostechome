<script>
  /**
   * Página de erro customizada — Dark Theme.
   */
  import { page } from '$app/stores';
  import { SITE_NAME } from '$lib/seo.js';

  const statusCode = $derived($page.status);
  const message = $derived($page.error?.message || 'Página não encontrada');
</script>

<svelte:head>
  <title>Erro {statusCode} — {SITE_NAME}</title>
</svelte:head>

<main class="min-h-screen flex items-center justify-center p-4 bg-background">
  <div class="max-w-sm w-full bg-surface-container-high rounded-3xl shadow-xl overflow-hidden border border-outline-variant p-8 text-center animate-fade-in-up">
    <img
      src="/logo.svg"
      alt={SITE_NAME}
      width="120"
      height="120"
      class="w-16 h-16 object-contain mx-auto mb-6"
    />

    <div class="text-6xl font-bold mb-4 text-secondary-container">
      {statusCode}
    </div>

    <h1 class="text-lg font-bold mb-2 text-on-surface">
      {message}
    </h1>

    <p class="text-sm text-text-secondary mb-6">
      O produto que você procura pode ter sido removido ou o link está incorreto.
    </p>

    <a
      href="/"
      class="inline-block w-full py-3.5 px-6 rounded-2xl font-bold text-on-primary text-sm transition-all duration-200 ease-out active:scale-95 text-center no-underline bg-primary hover:bg-primary-container"
      style="box-shadow: 0 6px 20px -4px rgba(78, 222, 163, 0.3);"
    >
      ← Voltar ao Início
    </a>
  </div>
</main>
