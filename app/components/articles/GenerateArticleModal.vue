<script setup lang="ts">
import type { Article, ContentType, GenerateArticlePayload, Language } from '~/types/content'

const props = defineProps<{
  initialTopic?: string
  initialKeywords?: string[]
}>()

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ generated: [article: Article] }>()

const articles = useArticles()
const toast = useToast()

const state = reactive<{
  topic: string
  contentType: ContentType
  language: Language
  keywords: string
}>({
  topic: '',
  contentType: 'BLOG_ARTICLE',
  language: 'FR',
  keywords: '',
})
const loading = ref(false)

watch(open, (value) => {
  if (!value) return
  state.topic = props.initialTopic ?? ''
  state.keywords = (props.initialKeywords ?? []).join(', ')
  state.contentType = 'BLOG_ARTICLE'
  state.language = 'FR'
})

const contentTypeItems = (Object.keys(contentTypeLabel) as ContentType[]).map((value) => ({
  label: contentTypeLabel[value],
  value,
}))
const languageItems = (Object.keys(languageLabel) as Language[]).map((value) => ({
  label: languageLabel[value],
  value,
}))

const step = ref<string | null>(null)

const applyStyle = async (article: Article) => {
  const instruction = styleInstruction[article.contentType]
  if (!instruction) return article
  step.value = `Adaptation aux codes ${contentTypeLabel[article.contentType]}…`
  let styled = await articles.regenerate(article.id, { instruction })
  const cleaned = stripMarkdown(styled.content)
  if (cleaned !== styled.content) {
    styled = await articles.update(styled.id, { content: cleaned })
  }
  return styled
}

const onGenerate = async () => {
  if (!state.topic.trim()) {
    toast.add({ title: 'Renseignez un sujet.', color: 'error' })
    return
  }
  loading.value = true
  step.value = 'Rédaction du contenu…'
  try {
    const payload: GenerateArticlePayload = {
      topic: state.topic.trim(),
      contentType: state.contentType,
      language: state.language,
      keywords: state.keywords
        .split(',')
        .map((keyword) => keyword.trim())
        .filter(Boolean),
    }
    let article = await articles.generate(payload)
    try {
      article = await applyStyle(article)
    } catch {
      toast.add({
        title: "Contenu généré, mais l'adaptation du style a échoué.",
        color: 'warning',
      })
    }
    toast.add({ title: 'Contenu généré.', color: 'success' })
    open.value = false
    emit('generated', article)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, 'La génération a échoué.'), color: 'error' })
  } finally {
    loading.value = false
    step.value = null
  }
}
</script>

<template>
  <UModal v-model:open="open" title="Générer un contenu" :dismissible="!loading">
    <template #body>
      <div class="flex flex-col gap-4">
        <UFormField label="Sujet" required>
          <UTextarea
            v-model="state.topic"
            :rows="3"
            placeholder="Ex : l'évolution du marché immobilier en 2024"
            class="w-full"
          />
        </UFormField>

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Format">
            <USelect v-model="state.contentType" :items="contentTypeItems" class="w-full" />
          </UFormField>
          <UFormField label="Langue">
            <USelect v-model="state.language" :items="languageItems" class="w-full" />
          </UFormField>
        </div>

        <UFormField label="Mots-clés" hint="Séparés par des virgules">
          <UInput v-model="state.keywords" placeholder="immobilier, 2024, investissement" class="w-full" />
        </UFormField>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full items-center justify-between gap-2">
        <p v-if="step" class="text-sm text-muted">{{ step }}</p>
        <div class="ml-auto flex gap-2">
          <UButton color="neutral" variant="ghost" :disabled="loading" @click="() => { open = false }">
            Annuler
          </UButton>
          <UButton icon="i-lucide-sparkles" :loading="loading" @click="onGenerate">
            Générer
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>
