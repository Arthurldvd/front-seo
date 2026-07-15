<script setup lang="ts">
import type { Article, ArticleStatus } from '~/types/content'

definePageMeta({ layout: 'dashboard' })

const route = useRoute()
const articles = useArticles()
const toast = useToast()
const articleId = route.params.id as string

const { data: article } = await useAsyncData(`article:${articleId}`, () =>
  articles.get(articleId),
)

if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Contenu introuvable', fatal: true })
}

useSeoMeta({ title: () => `${article.value?.title ?? 'Contenu'} — ContentPilot` })

const form = reactive({
  title: article.value.title,
  content: article.value.content,
  status: article.value.status,
})

const saving = ref(false)
const regenerateOpen = ref(false)
const exportOpen = ref(false)
const deleteOpen = ref(false)
const deleting = ref(false)

const statusItems = (Object.keys(articleStatusLabel) as ArticleStatus[]).map((value) => ({
  label: articleStatusLabel[value],
  value,
}))

const dirty = computed(
  () =>
    !!article.value &&
    (form.title !== article.value.title ||
      form.content !== article.value.content ||
      form.status !== article.value.status),
)

const syncForm = (updated: Article) => {
  article.value = updated
  form.title = updated.title
  form.content = updated.content
  form.status = updated.status
}

const onSave = async () => {
  saving.value = true
  try {
    syncForm(
      await articles.update(articleId, {
        title: form.title,
        content: form.content,
        status: form.status,
      }),
    )
    toast.add({ title: 'Contenu enregistré.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    saving.value = false
  }
}

const onDelete = async () => {
  deleting.value = true
  try {
    await articles.remove(articleId)
    toast.add({ title: 'Contenu supprimé.', color: 'success' })
    await navigateTo('/app/articles')
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
    deleting.value = false
  }
}

const copyContent = async () => {
  await navigator.clipboard.writeText(form.content)
  toast.add({ title: 'Contenu copié.', color: 'success' })
}

const fixingSeo = ref(false)

const onFixSeo = async () => {
  if (!article.value?.seoTips.length) return
  fixingSeo.value = true
  try {
    const instruction = `Améliore le contenu en corrigeant ces points SEO : ${article.value.seoTips.join(' ')}`
    syncForm(await articles.regenerate(articleId, { instruction }))
    toast.add({ title: 'Contenu optimisé pour le SEO.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, "L'optimisation a échoué."), color: 'error' })
  } finally {
    fixingSeo.value = false
  }
}
</script>

<template>
  <div v-if="article">
    <div class="mb-6 flex items-center gap-2">
      <UButton
        to="/app/articles"
        icon="i-lucide-arrow-left"
        color="neutral"
        variant="ghost"
        size="sm"
      >
        Contenus
      </UButton>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div class="flex flex-col gap-4">
        <UCard>
          <div class="flex flex-col gap-4">
            <UFormField label="Titre">
              <UInput v-model="form.title" class="w-full" />
            </UFormField>
            <UFormField label="Contenu">
              <UTextarea v-model="form.content" :rows="20" autoresize class="w-full font-mono text-sm" />
            </UFormField>
          </div>
        </UCard>
      </div>

      <div class="flex flex-col gap-4">
        <UCard>
          <div class="flex flex-col gap-4">
            <UFormField label="Statut">
              <USelect v-model="form.status" :items="statusItems" class="w-full" />
            </UFormField>

            <UButton block icon="i-lucide-save" :loading="saving" :disabled="!dirty" @click="onSave">
              Enregistrer
            </UButton>

            <div class="grid grid-cols-2 gap-2">
              <UButton
                color="neutral"
                variant="subtle"
                icon="i-lucide-refresh-cw"
                @click="() => { regenerateOpen = true }"
              >
                Régénérer
              </UButton>
              <UButton
                color="neutral"
                variant="subtle"
                icon="i-lucide-copy"
                @click="copyContent"
              >
                Copier
              </UButton>
            </div>

            <UButton
              block
              color="neutral"
              variant="subtle"
              icon="i-lucide-upload"
              @click="() => { exportOpen = true }"
            >
              Exporter vers Notion
            </UButton>

            <UButton
              block
              color="error"
              variant="ghost"
              icon="i-lucide-trash-2"
              @click="() => { deleteOpen = true }"
            >
              Supprimer
            </UButton>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">Score SEO</h3>
              <UBadge :color="seoScoreColor(article.seoScore)" variant="soft" size="lg">
                {{ article.seoScore }}/100
              </UBadge>
            </div>
          </template>

          <div v-if="article.seoTips.length" class="flex flex-col gap-4">
            <ul class="flex flex-col gap-2">
              <li
                v-for="tip in article.seoTips"
                :key="tip"
                class="flex items-start gap-2 text-sm text-muted"
              >
                <UIcon name="i-lucide-lightbulb" class="mt-0.5 size-4 shrink-0 text-warning" />
                {{ tip }}
              </li>
            </ul>
            <UButton
              block
              color="warning"
              variant="subtle"
              icon="i-lucide-wand-sparkles"
              :loading="fixingSeo"
              @click="onFixSeo"
            >
              Corriger avec l'IA
            </UButton>
          </div>
          <p v-else class="text-sm text-muted">Aucune recommandation, contenu bien optimisé.</p>
        </UCard>

        <UCard>
          <dl class="flex flex-col gap-3 text-sm">
            <div class="flex justify-between">
              <dt class="text-muted">Format</dt>
              <dd>{{ contentTypeLabel[article.contentType] }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-muted">Langue</dt>
              <dd>{{ languageLabel[article.language] }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-muted">Modèle</dt>
              <dd>{{ article.model }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-muted">Créé le</dt>
              <dd>{{ formatDate(article.createdAt) }}</dd>
            </div>
            <div v-if="article.keywords.length" class="flex flex-col gap-2">
              <dt class="text-muted">Mots-clés</dt>
              <dd class="flex flex-wrap gap-1">
                <UBadge
                  v-for="keyword in article.keywords"
                  :key="keyword"
                  color="neutral"
                  variant="subtle"
                >
                  {{ keyword }}
                </UBadge>
              </dd>
            </div>
          </dl>
        </UCard>
      </div>
    </div>

    <RegenerateModal
      v-model:open="regenerateOpen"
      :article-id="articleId"
      @regenerated="syncForm"
    />
    <ExportNotionModal v-model:open="exportOpen" :article-id="articleId" />

    <UModal v-model:open="deleteOpen" title="Supprimer ce contenu ?">
      <template #body>
        <p class="text-sm text-muted">Cette action est définitive.</p>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton color="neutral" variant="ghost" @click="() => { deleteOpen = false }">Annuler</UButton>
          <UButton color="error" icon="i-lucide-trash-2" :loading="deleting" @click="onDelete">
            Supprimer
          </UButton>
        </div>
      </template>
    </UModal>
  </div>
</template>
