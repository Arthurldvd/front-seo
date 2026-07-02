<script setup lang="ts">
import type { CurationItem, CurationItemStatus } from '~/types/curation'

defineProps<{ item: CurationItem; selected?: boolean }>()
const emit = defineEmits<{
  status: [status: CurationItemStatus]
  remove: []
  select: []
}>()
</script>

<template>
  <UCard :class="selected ? 'ring-2 ring-primary' : ''">
    <div class="flex items-start gap-3">
      <UCheckbox
        :model-value="selected"
        class="mt-1"
        @update:model-value="emit('select')"
      />
      <ULink :to="item.link" target="_blank" class="min-w-0 flex-1 font-semibold hover:text-primary">
        {{ item.title }}
      </ULink>
      <UBadge :color="itemStatusColor[item.status]" variant="subtle" class="shrink-0">
        {{ itemStatusLabel[item.status] }}
      </UBadge>
    </div>

    <p v-if="item.summary" class="mt-2 line-clamp-3 text-sm text-muted">{{ item.summary }}</p>

    <div class="mt-3 flex items-center gap-2 text-xs text-muted">
      <UIcon name="i-lucide-calendar" class="size-3.5" />
      {{ formatDate(item.publishedAt) }}
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-2">
      <UButton
        v-if="item.status !== 'KEPT'"
        size="xs"
        icon="i-lucide-bookmark"
        @click="emit('status', 'KEPT')"
      >
        Retenir
      </UButton>
      <UButton
        v-if="item.status !== 'DISCARDED'"
        size="xs"
        color="neutral"
        variant="subtle"
        icon="i-lucide-x"
        @click="emit('status', 'DISCARDED')"
      >
        Écarter
      </UButton>
      <UButton
        size="xs"
        color="error"
        variant="ghost"
        icon="i-lucide-trash-2"
        class="ml-auto"
        @click="emit('remove')"
      />
    </div>
  </UCard>
</template>
