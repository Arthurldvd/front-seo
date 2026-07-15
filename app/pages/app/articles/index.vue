<script setup lang="ts">
import type { Article, ArticleStatus } from '~/types/content'

definePageMeta({ layout: 'dashboard' })
useSeoMeta({ title: 'Contenus — ContentPilot' })

const articles = useArticles()

const { data, refresh } = await useAsyncData('articles', () => articles.list())

const modalOpen = ref(false)
const statusFilter = ref<ArticleStatus | 'ALL'>('ALL')
const search = ref('')

const statusItems = [
  { label: 'Tous', value: 'ALL' },
  ...(Object.keys(articleStatusLabel) as ArticleStatus[]).map((value) => ({
    label: articleStatusLabel[value],
    value,
  })),
]

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  return (data.value ?? [])
    .filter((article) => statusFilter.value === 'ALL' || article.status === statusFilter.value)
    .filter(
      (article) =>
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.topic.toLowerCase().includes(query),
    )
})

const onGenerated = async (article: Article) => {
  await refresh()
  await navigateTo(`/app/articles/${article.id}`)
}
</script>

<template>
  <div>
    <PageHeader title="Contenus" description="Vos articles et posts générés par l'IA.">
      <template #actions>
        <UButton icon="i-lucide-sparkles" @click="() => { modalOpen = true }">Générer un contenu</UButton>
      </template>
    </PageHeader>

    <div v-if="data?.length" class="mb-4 flex flex-wrap items-center justify-end gap-3">
      <UInput
        v-model="search"
        icon="i-lucide-search"
        placeholder="Rechercher un contenu…"
        class="w-full sm:w-64"
      />
      <USelect v-model="statusFilter" :items="statusItems" class="w-48" />
    </div>

    <EmptyState
      v-if="!data?.length"
      icon="i-lucide-file-text"
      title="Aucun contenu"
      description="Lancez votre première génération pour démarrer."
    >
      <UButton icon="i-lucide-sparkles" @click="() => { modalOpen = true }">Générer un contenu</UButton>
    </EmptyState>

    <div v-else-if="!filtered.length" class="py-12 text-center text-sm text-muted">
      Aucun contenu ne correspond à votre recherche.
    </div>

    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ArticleCard v-for="article in filtered" :key="article.id" :article="article" />
    </div>

    <GenerateArticleModal v-model:open="modalOpen" @generated="onGenerated" />
  </div>
</template>
