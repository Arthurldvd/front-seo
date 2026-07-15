<script setup lang="ts">
const { agency } = useAuth()
const { primary, settings } = useNavigation()

defineEmits<{ navigate: [] }>()
</script>

<template>
  <div class="flex h-full flex-col gap-6 p-4">
    <div class="flex items-center gap-2 px-2">
      <UIcon name="i-lucide-sparkles" class="size-6 text-primary" />
      <div class="min-w-0">
        <p class="truncate text-sm font-semibold">{{ agency?.name ?? 'ContentPilot' }}</p>
        <p class="text-xs text-muted">Content marketing</p>
      </div>
    </div>

    <nav class="flex flex-1 flex-col gap-6">
      <div class="flex flex-col gap-1">
        <ULink
          v-for="link in primary"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-elevated hover:text-default"
          active-class="bg-elevated text-default font-medium"
          @click="$emit('navigate')"
        >
          <UIcon :name="link.icon" class="size-4" />
          {{ link.label }}
        </ULink>
      </div>

      <div class="flex flex-col gap-1">
        <p class="px-3 text-xs font-semibold uppercase tracking-wide text-dimmed">Réglages</p>
        <ULink
          v-for="link in settings"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-elevated hover:text-default"
          active-class="bg-elevated text-default font-medium"
          @click="$emit('navigate')"
        >
          <UIcon :name="link.icon" class="size-4" />
          {{ link.label }}
        </ULink>
      </div>
    </nav>
  </div>
</template>
