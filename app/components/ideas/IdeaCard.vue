<script setup lang="ts">
import type { Idea, IdeaStatus } from '~/types/content'

defineProps<{ idea: Idea }>()
const emit = defineEmits<{
  status: [status: IdeaStatus]
  write: []
  remove: []
}>()
</script>

<template>
  <UCard>
    <div class="flex items-start justify-between gap-3">
      <h3 class="font-semibold">{{ idea.title }}</h3>
      <UBadge :color="ideaStatusColor[idea.status]" variant="subtle" class="shrink-0">
        {{ ideaStatusLabel[idea.status] }}
      </UBadge>
    </div>

    <p class="mt-2 text-sm text-muted">{{ idea.angle }}</p>

    <div v-if="idea.keywords.length" class="mt-3 flex flex-wrap gap-1">
      <UBadge v-for="keyword in idea.keywords" :key="keyword" color="neutral" variant="subtle">
        {{ keyword }}
      </UBadge>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-2">
      <UButton size="xs" icon="i-lucide-pen-line" @click="emit('write')">Rédiger</UButton>
      <UButton
        v-if="idea.status !== 'KEPT'"
        size="xs"
        color="neutral"
        variant="subtle"
        icon="i-lucide-bookmark"
        @click="emit('status', 'KEPT')"
      >
        Retenir
      </UButton>
      <UButton
        v-if="idea.status !== 'DISCARDED'"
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
