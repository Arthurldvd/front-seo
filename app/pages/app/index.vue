<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
useSeoMeta({ title: 'Tableau de bord — ContentPilot' })

const { user, agency, isAdmin } = useAuth()
const articles = useArticles()
const ideas = useIdeas()
const curation = useCuration()

const { data } = await useAsyncData('dashboard', async () => {
  const [articleList, ideaList, items] = await Promise.all([
    articles.list(),
    ideas.list(),
    curation.listItems('NEW'),
  ])
  return { articleList, ideaList, items }
})

const stats = computed(() => [
  {
    label: 'Contenus',
    value: data.value?.articleList.length ?? 0,
    icon: 'i-lucide-file-text',
    to: '/app/articles',
  },
  {
    label: 'Idées',
    value: data.value?.ideaList.length ?? 0,
    icon: 'i-lucide-lightbulb',
    to: '/app/ideas',
  },
  {
    label: 'À trier',
    value: data.value?.items.length ?? 0,
    icon: 'i-lucide-rss',
    to: '/app/curation',
  },
])

const recentArticles = computed(() => (data.value?.articleList ?? []).slice(0, 5))
const greeting = computed(() => user.value?.firstName || agency.value?.name || 'Bienvenue')
const needsThemes = computed(() => isAdmin.value && !agency.value?.themes.length)
</script>

<template>
  <div>
    <PageHeader :title="`Bonjour, ${greeting}`" description="Vue d'ensemble de votre content marketing.">
      <template #actions>
        <UButton to="/app/articles" icon="i-lucide-plus">Nouveau contenu</UButton>
      </template>
    </PageHeader>

    <UAlert
      v-if="needsThemes"
      class="mb-6"
      icon="i-lucide-compass"
      color="primary"
      variant="soft"
      title="Configurez vos thématiques"
      description="Définissez les thématiques de votre agence pour des idées et contenus mieux ciblés."
    >
      <template #actions>
        <UButton to="/app/settings/agency" size="xs" color="primary">Configurer</UButton>
      </template>
    </UAlert>

    <div class="grid gap-4 sm:grid-cols-3">
      <ULink v-for="stat in stats" :key="stat.label" :to="stat.to">
        <UCard class="transition-shadow hover:shadow-md">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted">{{ stat.label }}</p>
              <p class="mt-1 text-3xl font-bold">{{ stat.value }}</p>
            </div>
            <div class="rounded-lg bg-primary/10 p-3">
              <UIcon :name="stat.icon" class="size-6 text-primary" />
            </div>
          </div>
        </UCard>
      </ULink>
    </div>

    <UCard class="mt-6">
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="font-semibold">Contenus récents</h2>
          <ULink to="/app/articles" class="text-sm text-primary">Tout voir</ULink>
        </div>
      </template>

      <EmptyState
        v-if="!recentArticles.length"
        icon="i-lucide-file-text"
        title="Aucun contenu pour l'instant"
        description="Générez votre premier article ou post."
      >
        <UButton to="/app/articles" icon="i-lucide-plus">Créer un contenu</UButton>
      </EmptyState>

      <ul v-else class="divide-y divide-default">
        <li v-for="article in recentArticles" :key="article.id">
          <ULink
            :to="`/app/articles/${article.id}`"
            class="flex items-center justify-between gap-4 py-3"
          >
            <div class="min-w-0">
              <p class="truncate font-medium">{{ article.title }}</p>
              <p class="text-xs text-muted">{{ formatDate(article.createdAt) }}</p>
            </div>
            <div class="flex shrink-0 items-center gap-2">
              <UBadge :color="seoScoreColor(article.seoScore)" variant="soft">
                SEO {{ article.seoScore }}
              </UBadge>
              <UBadge :color="articleStatusColor[article.status]" variant="subtle">
                {{ articleStatusLabel[article.status] }}
              </UBadge>
            </div>
          </ULink>
        </li>
      </ul>
    </UCard>
  </div>
</template>
