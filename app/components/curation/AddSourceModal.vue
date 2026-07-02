<script setup lang="ts">
import type { Source } from '~/types/curation'

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ created: [source: Source] }>()

const curation = useCuration()
const toast = useToast()

const state = reactive({ url: '', title: '' })
const loading = ref(false)

watch(open, (value) => {
  if (value) {
    state.url = ''
    state.title = ''
  }
})

const onSubmit = async () => {
  if (!state.url.trim()) {
    toast.add({ title: 'Renseignez une URL de flux RSS.', color: 'error' })
    return
  }
  loading.value = true
  try {
    const source = await curation.createSource({
      url: state.url.trim(),
      title: state.title.trim() || undefined,
    })
    toast.add({ title: 'Source ajoutée.', color: 'success' })
    open.value = false
    emit('created', source)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, "Impossible d'ajouter la source."), color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UModal v-model:open="open" title="Ajouter une source RSS" :dismissible="!loading">
    <template #body>
      <div class="flex flex-col gap-4">
        <UFormField label="URL du flux RSS" required>
          <UInput v-model="state.url" placeholder="https://exemple.com/rss.xml" class="w-full" />
        </UFormField>
        <UFormField label="Titre" hint="Optionnel">
          <UInput v-model="state.title" placeholder="Nom de la source" class="w-full" />
        </UFormField>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="ghost" :disabled="loading" @click="() => { open = false }">
          Annuler
        </UButton>
        <UButton icon="i-lucide-plus" :loading="loading" @click="onSubmit">Ajouter</UButton>
      </div>
    </template>
  </UModal>
</template>
