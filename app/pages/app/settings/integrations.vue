<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'admin' })
useSeoMeta({ title: 'Intégrations — ContentPilot' })

const notion = useNotion()
const toast = useToast()

const { data: status, refresh } = await useAsyncData('notion-status', () => notion.status())

const connecting = ref(false)
const disconnecting = ref(false)

const onConnect = async () => {
  connecting.value = true
  try {
    const { url } = await notion.connect()
    window.open(url, '_blank')
    toast.add({
      title: 'Autorisez Notion dans le nouvel onglet, puis actualisez.',
      color: 'info',
    })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    connecting.value = false
  }
}

const onDisconnect = async () => {
  disconnecting.value = true
  try {
    await notion.disconnect()
    await refresh()
    toast.add({ title: 'Notion déconnecté.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    disconnecting.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl">
    <PageHeader title="Intégrations" description="Connectez vos outils externes." />

    <UCard>
      <div class="flex flex-wrap items-center gap-4">
        <div class="rounded-lg bg-elevated p-3">
          <UIcon name="i-lucide-plug" class="size-6" />
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2">
            <h2 class="font-semibold">Notion</h2>
            <UBadge :color="status?.connected ? 'success' : 'neutral'" variant="subtle">
              {{ status?.connected ? 'Connecté' : 'Non connecté' }}
            </UBadge>
          </div>
          <p class="mt-1 text-sm text-muted">
            <template v-if="status?.connected">
              Espace : {{ status.workspaceName ?? '—' }} · depuis
              {{ formatDate(status.connectedAt) }}
            </template>
            <template v-else>
              Exportez vos contenus validés directement dans vos bases Notion.
            </template>
          </p>
        </div>

        <div class="flex items-center gap-2">
          <UButton
            color="neutral"
            variant="subtle"
            icon="i-lucide-refresh-cw"
            @click="refresh()"
          >
            Actualiser
          </UButton>
          <UButton
            v-if="status?.connected"
            color="error"
            variant="ghost"
            :loading="disconnecting"
            @click="onDisconnect"
          >
            Déconnecter
          </UButton>
          <UButton v-else icon="i-lucide-link" :loading="connecting" @click="onConnect">
            Connecter
          </UButton>
        </div>
      </div>
    </UCard>
  </div>
</template>
