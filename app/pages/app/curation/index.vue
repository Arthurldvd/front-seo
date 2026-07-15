<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import type { CurationItem, CurationItemStatus, Source } from '~/types/curation'

definePageMeta({ layout: 'dashboard' })
useSeoMeta({ title: 'Curation — ContentPilot' })

const { isAdmin } = useAuth()
const curation = useCuration()
const toast = useToast()

const statusFilter = ref<CurationItemStatus>('NEW')

const { data: sources, refresh: refreshSources } = await useAsyncData('sources', () =>
  curation.listSources(),
)
const { data: items, refresh: refreshItems } = await useAsyncData(
  'items',
  () => curation.listItems(statusFilter.value),
  { watch: [statusFilter] },
)

const tabs: TabsItem[] = [
  { label: 'Articles à trier', icon: 'i-lucide-inbox', slot: 'items' },
  { label: 'Sources', icon: 'i-lucide-rss', slot: 'sources' },
]

const statusItems = (Object.keys(itemStatusLabel) as CurationItemStatus[]).map((value) => ({
  label: itemStatusLabel[value],
  value,
}))

const addOpen = ref(false)
const fetching = ref<string | null>(null)

const onFetch = async (source: Source) => {
  fetching.value = source.id
  try {
    const result = await curation.fetchSource(source.id)
    toast.add({ title: `${result.created} nouveaux articles récupérés.`, color: 'success' })
    await Promise.all([refreshSources(), refreshItems()])
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, 'La récupération a échoué.'), color: 'error' })
  } finally {
    fetching.value = null
  }
}

const onDeleteSource = async (source: Source) => {
  try {
    await curation.deleteSource(source.id)
    await Promise.all([refreshSources(), refreshItems()])
    toast.add({ title: 'Source supprimée.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}

const onItemStatus = async (item: CurationItem, status: CurationItemStatus) => {
  try {
    await curation.updateItemStatus(item.id, status)
    await refreshItems()
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}

const onDeleteItem = async (item: CurationItem) => {
  try {
    await curation.deleteItem(item.id)
    await refreshItems()
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}

const selectedIds = ref<string[]>([])
const bulkDeleteOpen = ref(false)
const bulkDeleting = ref(false)
const search = ref('')

watch([statusFilter, search], () => {
  selectedIds.value = []
})

const filteredItems = computed(() => {
  const query = search.value.trim().toLowerCase()
  return (items.value ?? []).filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.summary?.toLowerCase().includes(query),
  )
})

const allSelected = computed(
  () =>
    Boolean(filteredItems.value.length) &&
    selectedIds.value.length === filteredItems.value.length,
)

const toggleSelect = (item: CurationItem) => {
  selectedIds.value = selectedIds.value.includes(item.id)
    ? selectedIds.value.filter((id) => id !== item.id)
    : [...selectedIds.value, item.id]
}

const toggleSelectAll = () => {
  selectedIds.value = allSelected.value ? [] : filteredItems.value.map((item) => item.id)
}

const onBulkDelete = async () => {
  bulkDeleting.value = true
  const results = await Promise.allSettled(
    selectedIds.value.map((id) => curation.deleteItem(id)),
  )
  const failed = results.filter((result) => result.status === 'rejected').length
  const deleted = results.length - failed
  if (deleted) toast.add({ title: `${deleted} articles supprimés.`, color: 'success' })
  if (failed) toast.add({ title: `${failed} suppressions ont échoué.`, color: 'error' })
  selectedIds.value = []
  bulkDeleteOpen.value = false
  bulkDeleting.value = false
  await refreshItems()
}
</script>

<template>
  <div>
    <PageHeader title="Curation" description="Agrégez et triez vos sources d'inspiration.">
      <template #actions>
        <UButton v-if="isAdmin" icon="i-lucide-plus" @click="() => { addOpen = true }">
          Ajouter une source
        </UButton>
      </template>
    </PageHeader>

    <UTabs :items="tabs" class="w-full">
      <template #items>
        <div class="mt-4">
          <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div v-if="items?.length" class="flex items-center gap-3">
              <UCheckbox
                :model-value="allSelected"
                label="Tout sélectionner"
                @update:model-value="toggleSelectAll"
              />
              <template v-if="selectedIds.length">
                <span class="text-sm text-muted">{{ selectedIds.length }} sélectionnés</span>
                <UButton
                  size="xs"
                  color="error"
                  variant="subtle"
                  icon="i-lucide-trash-2"
                  @click="() => { bulkDeleteOpen = true }"
                >
                  Supprimer la sélection
                </UButton>
              </template>
            </div>
            <div class="ml-auto flex flex-wrap items-center gap-3">
              <UInput
                v-model="search"
                icon="i-lucide-search"
                placeholder="Rechercher un article…"
                class="w-full sm:w-64"
              />
              <USelect v-model="statusFilter" :items="statusItems" class="w-48" />
            </div>
          </div>

          <EmptyState
            v-if="!items?.length"
            icon="i-lucide-inbox"
            title="Aucun article"
            description="Récupérez vos sources pour alimenter la curation."
          />

          <div v-else-if="!filteredItems.length" class="py-12 text-center text-sm text-muted">
            Aucun article ne correspond à votre recherche.
          </div>

          <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <CurationItemCard
              v-for="item in filteredItems"
              :key="item.id"
              :item="item"
              :selected="selectedIds.includes(item.id)"
              @status="(status) => onItemStatus(item, status)"
              @remove="onDeleteItem(item)"
              @select="toggleSelect(item)"
            />
          </div>
        </div>
      </template>

      <template #sources>
        <div class="mt-4">
          <EmptyState
            v-if="!sources?.length"
            icon="i-lucide-rss"
            title="Aucune source"
            :description="isAdmin ? 'Ajoutez un flux RSS pour démarrer.' : 'Aucune source configurée.'"
          >
            <UButton v-if="isAdmin" icon="i-lucide-plus" @click="() => { addOpen = true }">
              Ajouter une source
            </UButton>
          </EmptyState>

          <div v-else class="flex flex-col gap-3">
            <UCard v-for="source in sources" :key="source.id">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="min-w-0">
                  <p class="truncate font-medium">{{ source.title ?? source.url }}</p>
                  <p class="truncate text-xs text-muted">{{ source.url }}</p>
                  <p class="mt-1 text-xs text-dimmed">
                    Dernière récupération : {{ formatDateTime(source.lastFetchedAt) }}
                  </p>
                </div>
                <div v-if="isAdmin" class="flex items-center gap-2">
                  <UButton
                    size="sm"
                    color="neutral"
                    variant="subtle"
                    icon="i-lucide-refresh-cw"
                    :loading="fetching === source.id"
                    @click="onFetch(source)"
                  >
                    Récupérer
                  </UButton>
                  <UButton
                    size="sm"
                    color="error"
                    variant="ghost"
                    icon="i-lucide-trash-2"
                    @click="onDeleteSource(source)"
                  />
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </template>
    </UTabs>

    <AddSourceModal v-model:open="addOpen" @created="refreshSources()" />

    <UModal v-model:open="bulkDeleteOpen" :title="`Supprimer ${selectedIds.length} articles ?`">
      <template #body>
        <p class="text-sm text-muted">Cette action est définitive.</p>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton
            color="neutral"
            variant="ghost"
            :disabled="bulkDeleting"
            @click="() => { bulkDeleteOpen = false }"
          >
            Annuler
          </UButton>
          <UButton
            color="error"
            icon="i-lucide-trash-2"
            :loading="bulkDeleting"
            @click="onBulkDelete"
          >
            Supprimer
          </UButton>
        </div>
      </template>
    </UModal>
  </div>
</template>
