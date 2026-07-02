<script setup lang="ts">
const props = defineProps<{ articleId: string }>()
const open = defineModel<boolean>('open', { default: false })

const notion = useNotion()
const toast = useToast()

const status = ref<Awaited<ReturnType<typeof notion.status>> | null>(null)
const databases = ref<Awaited<ReturnType<typeof notion.databases>>>([])
const selectedDatabase = ref<string | undefined>()
const loading = ref(false)
const exporting = ref(false)

watch(open, async (value) => {
  if (!value) return
  loading.value = true
  status.value = null
  selectedDatabase.value = undefined
  try {
    status.value = await notion.status()
    if (status.value.connected) {
      databases.value = await notion.databases()
    }
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    loading.value = false
  }
})

const databaseItems = computed(() =>
  databases.value.map((database) => ({ label: database.title, value: database.id })),
)

const onExport = async () => {
  if (!selectedDatabase.value) {
    toast.add({ title: 'Choisissez une base Notion.', color: 'error' })
    return
  }
  exporting.value = true
  try {
    await notion.exportArticle(props.articleId, selectedDatabase.value)
    toast.add({ title: 'Article exporté vers Notion.', color: 'success' })
    open.value = false
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, "L'export a échoué."), color: 'error' })
  } finally {
    exporting.value = false
  }
}
</script>

<template>
  <UModal v-model:open="open" title="Exporter vers Notion">
    <template #body>
      <div v-if="loading" class="flex justify-center py-8">
        <UIcon name="i-lucide-loader-circle" class="size-6 animate-spin text-muted" />
      </div>

      <UAlert
        v-else-if="!status?.connected"
        icon="i-lucide-plug-zap"
        color="warning"
        variant="soft"
        title="Notion non connecté"
        description="Connectez Notion depuis les intégrations pour exporter vos contenus."
      >
        <template #actions>
          <UButton to="/app/settings/integrations" size="xs" color="warning">
            Configurer
          </UButton>
        </template>
      </UAlert>

      <UFormField v-else label="Base de destination">
        <USelect
          v-model="selectedDatabase"
          :items="databaseItems"
          placeholder="Choisir une base"
          class="w-full"
        />
      </UFormField>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="ghost" @click="() => { open = false }">Fermer</UButton>
        <UButton
          v-if="status?.connected"
          icon="i-lucide-upload"
          :loading="exporting"
          @click="onExport"
        >
          Exporter
        </UButton>
      </div>
    </template>
  </UModal>
</template>
