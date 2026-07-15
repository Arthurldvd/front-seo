<template>
  <div class="flex min-h-screen items-center justify-center bg-muted p-4">
    <div class="w-full max-w-md">
      <div class="mb-8 flex items-center justify-center gap-2">
        <UIcon name="i-lucide-sparkles" class="size-7 text-primary" />
        <span class="text-xl font-bold">ContentPilot</span>
      </div>
      <slot />
    </div>
  </div>
</template>
