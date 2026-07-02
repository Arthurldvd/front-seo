<script setup lang="ts">
import type { Article, Idea, IdeaStatus } from '~/types/content'

definePageMeta({ layout: 'dashboard' })
useSeoMeta({ title: 'Idées — Front SEO' })

const ideas = useIdeas()
const toast = useToast()

const { data, refresh } = await useAsyncData('ideas', () => ideas.list())

const generateOpen = ref(false)
const writeOpen = ref(false)
const writeIdea = ref<Idea | null>(null)

const onGenerated = async () => {
  await refresh()
}

const onStatus = async (idea: Idea, status: IdeaStatus) => {
  try {
    await ideas.updateStatus(idea.id, status)
    await refresh()
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}

const onRemove = async (idea: Idea) => {
  try {
    await ideas.remove(idea.id)
    await refresh()
    toast.add({ title: 'Idée supprimée.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}

const onWrite = (idea: Idea) => {
  writeIdea.value = idea
  writeOpen.value = true
}

const onArticleGenerated = async (article: Article) => {
  if (writeIdea.value) await ideas.updateStatus(writeIdea.value.id, 'KEPT').catch(() => {})
  await navigateTo(`/app/articles/${article.id}`)
}
</script>

<template>
  <div>
    <PageHeader title="Idées" description="Des angles de sujets proposés par l'IA.">
      <template #actions>
        <UButton icon="i-lucide-sparkles" @click="() => { generateOpen = true }">
          Générer des idées
        </UButton>
      </template>
    </PageHeader>

    <EmptyState
      v-if="!data?.length"
      icon="i-lucide-lightbulb"
      title="Aucune idée"
      description="Générez des propositions à partir de vos thématiques."
    >
      <UButton icon="i-lucide-sparkles" @click="() => { generateOpen = true }">
        Générer des idées
      </UButton>
    </EmptyState>

    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <IdeaCard
        v-for="idea in data"
        :key="idea.id"
        :idea="idea"
        @status="(status: IdeaStatus) => onStatus(idea, status)"
        @write="onWrite(idea)"
        @remove="onRemove(idea)"
      />
    </div>

    <GenerateIdeasModal v-model:open="generateOpen" @generated="onGenerated" />
    <GenerateArticleModal
      v-model:open="writeOpen"
      :initial-topic="writeIdea?.title"
      :initial-keywords="writeIdea?.keywords"
      @generated="onArticleGenerated"
    />
  </div>
</template>
