<script>
  /**
   * SecuritySpinner — Componente de verificação de segurança visual com estética premium.
   * Exibe um spinner por 1.5s antes de revelar o conteúdo do card.
   * Melhora a confiança do usuário e reduz bounce rate.
   */
  let { onComplete } = $props();

  let progress = $state(0);
  let status = $state('Verificando segurança do link...');

  $effect(() => {
    const steps = [
      { delay: 400, progress: 30, text: 'Verificando segurança do link...' },
      { delay: 800, progress: 60, text: 'Validando disponibilidade...' },
      { delay: 1200, progress: 85, text: 'Aplicando desconto especial...' },
      { delay: 1500, progress: 100, text: 'Pronto! ✓' }
    ];

    const timers = steps.map((step) =>
      setTimeout(() => {
        progress = step.progress;
        status = step.text;
        if (step.progress === 100) {
          setTimeout(() => onComplete?.(), 300);
        }
      }, step.delay)
    );

    return () => timers.forEach(clearTimeout);
  });
</script>

<div class="flex flex-col items-center justify-center gap-6 py-12 animate-fade-in-up">
  <!-- Spinner Ring -->
  <div class="relative">
    <div
      class="w-16 h-16 rounded-full border-4 border-surface-container"
    >
    </div>
    <div
      class="absolute inset-0 w-16 h-16 rounded-full border-4 border-transparent animate-spin-slow border-t-primary border-r-primary/30"
    >
    </div>
  </div>

  <!-- Progress Bar -->
  <div class="w-56 h-1.5 bg-surface-container rounded-full overflow-hidden border border-outline-variant/20">
    <div
      class="h-full rounded-full transition-all duration-500 ease-out bg-primary"
      style="width: {progress}%; box-shadow: 0 0 12px var(--color-primary);"
    ></div>
  </div>

  <!-- Status Text -->
  <p class="text-sm font-medium text-text-secondary text-center tracking-wide">
    {status}
  </p>
</div>
