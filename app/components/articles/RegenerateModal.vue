<script setup lang="ts">
import type { Article } from '~/types/content'

const props = defineProps<{ articleId: string }>()
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ regenerated: [article: Article] }>()

const articles = useArticles()
const toast = useToast()

const instruction = ref('')
const loading = ref(false)

watch(open, (value) => {
  if (value) instruction.value = ''
})

const onRegenerate = async () => {
  loading.value = true
  try {
    const article = await articles.regenerate(props.articleId, {
      instruction: instruction.value.trim() || undefined,
    })
    toast.add({ title: 'Contenu régénéré.', color: 'success' })
    open.value = false
    emit('regenerated', article)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, 'La régénération a échoué.'), color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UModal v-model:open="open" title="Régénérer le contenu" :dismissible="!loading">
    <template #body>
      <UFormField
        label="Instruction (optionnelle)"
        hint="Précisez ce que l'IA doit ajuster"
      >
        <UTextarea
          v-model="instruction"
          :rows="3"
          placeholder="Ex : rends le ton plus concret, ajoute des chiffres récents"
          class="w-full"
        />
      </UFormField>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="ghost" :disabled="loading" @click="() => { open = false }">
          Annuler
        </UButton>
        <UButton icon="i-lucide-refresh-cw" :loading="loading" @click="onRegenerate">
          Régénérer
        </UButton>
      </div>
    </template>
  </UModal>
</template>
