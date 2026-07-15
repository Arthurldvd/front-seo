<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'admin' })
useSeoMeta({ title: 'Agence — ContentPilot' })

const { agency, fetchMe } = useAuth()
const agencyApi = useAgency()
const toast = useToast()

const name = ref(agency.value?.name ?? '')
const themes = ref<string[]>([...(agency.value?.themes ?? [])])
const newTheme = ref('')
const savingName = ref(false)
const savingThemes = ref(false)

const addTheme = () => {
  const value = newTheme.value.trim()
  if (value && !themes.value.includes(value)) themes.value.push(value)
  newTheme.value = ''
}

const removeTheme = (theme: string) => {
  themes.value = themes.value.filter((item) => item !== theme)
}

const onSaveName = async () => {
  savingName.value = true
  try {
    await agencyApi.update(name.value)
    await fetchMe()
    toast.add({ title: 'Agence mise à jour.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    savingName.value = false
  }
}

const onSaveThemes = async () => {
  savingThemes.value = true
  try {
    await agencyApi.updateThemes(themes.value)
    await fetchMe()
    toast.add({ title: 'Thématiques enregistrées.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    savingThemes.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl">
    <PageHeader title="Agence" description="Configurez votre agence et ses thématiques." />

    <div class="flex flex-col gap-6">
      <UCard>
        <template #header>
          <h2 class="font-semibold">Général</h2>
        </template>
        <UFormField label="Nom de l'agence">
          <UInput v-model="name" class="w-full" />
        </UFormField>
        <template #footer>
          <div class="flex justify-end">
            <UButton :loading="savingName" @click="onSaveName">Enregistrer</UButton>
          </div>
        </template>
      </UCard>

      <UCard>
        <template #header>
          <h2 class="font-semibold">Thématiques</h2>
          <p class="mt-1 text-sm text-muted">
            Elles cadrent la génération d'idées et de contenus.
          </p>
        </template>

        <div class="flex flex-col gap-4">
          <div class="flex gap-2">
            <UInput
              v-model="newTheme"
              placeholder="Ex : immobilier"
              class="flex-1"
              @keydown.enter.prevent="addTheme"
            />
            <UButton color="neutral" variant="subtle" icon="i-lucide-plus" @click="addTheme">
              Ajouter
            </UButton>
          </div>

          <div v-if="themes.length" class="flex flex-wrap gap-2">
            <UBadge
              v-for="theme in themes"
              :key="theme"
              color="primary"
              variant="subtle"
              size="lg"
            >
              {{ theme }}
              <UButton
                size="xs"
                color="primary"
                variant="link"
                icon="i-lucide-x"
                class="-mr-1 p-0"
                @click="removeTheme(theme)"
              />
            </UBadge>
          </div>
          <p v-else class="text-sm text-muted">Aucune thématique définie.</p>
        </div>

        <template #footer>
          <div class="flex justify-end">
            <UButton :loading="savingThemes" @click="onSaveThemes">
              Enregistrer les thématiques
            </UButton>
          </div>
        </template>
      </UCard>
    </div>
  </div>
</template>
