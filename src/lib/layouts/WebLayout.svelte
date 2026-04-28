<script>
  /**
   * WebLayout — Wrapper desktop com centralização.
   */
  let { children } = $props();
</script>

<div class="min-h-screen w-full flex flex-col items-center bg-background relative overflow-x-hidden">
  <!-- Decorative background elements -->
  <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-screen pointer-events-none overflow-hidden opacity-20">
    <div class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]"></div>
    <div class="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-secondary-container/10 rounded-full blur-[100px]"></div>
  </div>

  <div class="relative z-10 w-full flex flex-col items-center">
    {@render children()}
  </div>
</div>
