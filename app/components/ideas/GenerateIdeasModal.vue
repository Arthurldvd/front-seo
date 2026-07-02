<script setup lang="ts">
import type { Idea, Language } from '~/types/content'

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ generated: [ideas: Idea[]] }>()

const ideas = useIdeas()
const toast = useToast()

const state = reactive<{ count: number; language: Language }>({ count: 5, language: 'FR' })
const loading = ref(false)

watch(open, (value) => {
  if (value) {
    state.count = 5
    state.language = 'FR'
  }
})

const languageItems = (Object.keys(languageLabel) as Language[]).map((value) => ({
  label: languageLabel[value],
  value,
}))

const onGenerate = async () => {
  loading.value = true
  try {
    const generated = await ideas.generate({ count: state.count, language: state.language })
    toast.add({ title: `${generated.length} idées générées.`, color: 'success' })
    open.value = false
    emit('generated', generated)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, 'La génération a échoué.'), color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UModal v-model:open="open" title="Générer des idées" :dismissible="!loading">
    <template #body>
      <div class="grid grid-cols-2 gap-4">
        <UFormField label="Nombre d'idées">
          <UInputNumber v-model="state.count" :min="1" :max="10" class="w-full" />
        </UFormField>
        <UFormField label="Langue">
          <USelect v-model="state.language" :items="languageItems" class="w-full" />
        </UFormField>
      </div>
      <p class="mt-4 text-sm text-muted">
        Les idées s'appuient sur les thématiques de l'agence et évitent les sujets déjà traités.
      </p>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="ghost" :disabled="loading" @click="() => { open = false }">
          Annuler
        </UButton>
        <UButton icon="i-lucide-sparkles" :loading="loading" @click="onGenerate">Générer</UButton>
      </div>
    </template>
  </UModal>
</template>
