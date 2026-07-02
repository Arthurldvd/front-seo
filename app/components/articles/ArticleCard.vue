<script setup lang="ts">
import type { Article } from '~/types/content'

defineProps<{ article: Article }>()
</script>

<template>
  <ULink :to="`/app/articles/${article.id}`">
    <UCard class="h-full transition-shadow hover:shadow-md">
      <div class="flex items-center gap-2 text-xs text-muted">
        <UIcon :name="contentTypeIcon[article.contentType]" class="size-4" />
        {{ contentTypeLabel[article.contentType] }}
      </div>

      <h3 class="mt-2 line-clamp-2 font-semibold">{{ article.title }}</h3>
      <p class="mt-1 line-clamp-2 text-sm text-muted">{{ article.content }}</p>

      <div class="mt-4 flex flex-wrap items-center gap-2">
        <UBadge :color="seoScoreColor(article.seoScore)" variant="soft">
          SEO {{ article.seoScore }}
        </UBadge>
        <UBadge :color="articleStatusColor[article.status]" variant="subtle">
          {{ articleStatusLabel[article.status] }}
        </UBadge>
        <span class="ml-auto text-xs text-muted">{{ formatDate(article.createdAt) }}</span>
      </div>
    </UCard>
  </ULink>
</template>
