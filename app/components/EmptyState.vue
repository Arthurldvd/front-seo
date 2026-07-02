<script setup lang="ts">
defineProps<{ icon: string; title: string; description?: string }>()
</script>

<template>
  <div
    class="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-default px-6 py-16 text-center"
  >
    <div class="rounded-full bg-elevated p-3">
      <UIcon :name="icon" class="size-6 text-muted" />
    </div>
    <div>
      <p class="font-medium">{{ title }}</p>
      <p v-if="description" class="mt-1 text-sm text-muted">{{ description }}</p>
    </div>
    <slot />
  </div>
</template>
