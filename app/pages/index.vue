<script setup lang="ts">
const { isAuthenticated } = useAuth()

useSeoMeta({
  title: 'ContentPilot — Génération de contenu SEO par IA',
  description:
    "Idées de sujets, rédaction d'articles et de posts, curation RSS et export Notion pour votre stratégie de content marketing.",
  ogTitle: 'ContentPilot — Génération de contenu SEO par IA',
  ogDescription: 'Créez du contenu SEO de qualité, sans la page blanche.',
  ogType: 'website',
})

const features = [
  {
    icon: 'i-lucide-lightbulb',
    title: "Idées de sujets",
    description: "L'IA propose des angles inédits à partir de vos thématiques, sans répétition.",
  },
  {
    icon: 'i-lucide-file-text',
    title: 'Rédaction assistée',
    description: 'Articles de blog et posts sociaux générés puis affinés, avec note SEO.',
  },
  {
    icon: 'i-lucide-rss',
    title: 'Curation RSS',
    description: 'Agrégez vos sources, triez les pépites et nourrissez votre contenu.',
  },
  {
    icon: 'i-lucide-plug',
    title: 'Export Notion',
    description: 'Poussez vos contenus validés vers votre espace Notion en un clic.',
  },
]
</script>

<template>
  <div class="min-h-screen bg-default">
    <header class="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-sparkles" class="size-6 text-primary" />
        <span class="text-lg font-bold">ContentPilot</span>
      </div>
      <div class="flex items-center gap-2">
        <UButton :to="isAuthenticated ? '/app' : '/login'" variant="ghost" color="neutral">
          {{ isAuthenticated ? 'Mon espace' : 'Connexion' }}
        </UButton>
        <UButton v-if="!isAuthenticated" to="/register">Commencer</UButton>
      </div>
    </header>

    <section class="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
        Le content marketing SEO, sans la page blanche
      </h1>
      <p class="mt-6 text-lg text-muted">
        Générez des idées, rédigez articles et posts avec l'IA, curez vos sources et synchronisez le
        tout avec Notion.
      </p>
      <div class="mt-8 flex justify-center gap-3">
        <UButton :to="isAuthenticated ? '/app' : '/register'" size="lg" icon="i-lucide-arrow-right">
          {{ isAuthenticated ? 'Ouvrir le tableau de bord' : 'Créer mon agence' }}
        </UButton>
      </div>
    </section>

    <section class="mx-auto grid max-w-5xl gap-6 px-4 pb-24 sm:grid-cols-2">
      <UCard v-for="feature in features" :key="feature.title">
        <div class="flex items-start gap-4">
          <div class="rounded-lg bg-primary/10 p-2">
            <UIcon :name="feature.icon" class="size-5 text-primary" />
          </div>
          <div>
            <h3 class="font-semibold">{{ feature.title }}</h3>
            <p class="mt-1 text-sm text-muted">{{ feature.description }}</p>
          </div>
        </div>
      </UCard>
    </section>
  </div>
</template>
