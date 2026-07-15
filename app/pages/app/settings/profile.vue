<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
useSeoMeta({ title: 'Profil — ContentPilot' })

const { user, fetchMe } = useAuth()
const profile = useProfile()
const toast = useToast()

const infoState = reactive({
  firstName: user.value?.firstName ?? '',
  lastName: user.value?.lastName ?? '',
})
const passwordState = reactive({ currentPassword: '', newPassword: '' })
const savingInfo = ref(false)
const savingPassword = ref(false)

const onSaveInfo = async () => {
  savingInfo.value = true
  try {
    await profile.update({ firstName: infoState.firstName, lastName: infoState.lastName })
    await fetchMe()
    toast.add({ title: 'Profil mis à jour.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    savingInfo.value = false
  }
}

const onSavePassword = async () => {
  if (passwordState.newPassword.length < 8) {
    toast.add({ title: 'Le nouveau mot de passe doit faire 8 caractères.', color: 'error' })
    return
  }
  savingPassword.value = true
  try {
    await profile.update({ ...passwordState })
    passwordState.currentPassword = ''
    passwordState.newPassword = ''
    toast.add({ title: 'Mot de passe modifié.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    savingPassword.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl">
    <PageHeader title="Profil" description="Gérez vos informations personnelles." />

    <div class="flex flex-col gap-6">
      <UCard>
        <template #header>
          <h2 class="font-semibold">Informations</h2>
        </template>
        <div class="flex flex-col gap-4">
          <UFormField label="Email">
            <UInput :model-value="user?.email" disabled class="w-full" />
          </UFormField>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="Prénom">
              <UInput v-model="infoState.firstName" class="w-full" />
            </UFormField>
            <UFormField label="Nom">
              <UInput v-model="infoState.lastName" class="w-full" />
            </UFormField>
          </div>
        </div>
        <template #footer>
          <div class="flex justify-end">
            <UButton :loading="savingInfo" @click="onSaveInfo">Enregistrer</UButton>
          </div>
        </template>
      </UCard>

      <UCard>
        <template #header>
          <h2 class="font-semibold">Mot de passe</h2>
        </template>
        <div class="flex flex-col gap-4">
          <UFormField label="Mot de passe actuel">
            <UInput
              v-model="passwordState.currentPassword"
              type="password"
              autocomplete="current-password"
              class="w-full"
            />
          </UFormField>
          <UFormField label="Nouveau mot de passe" hint="8 caractères minimum">
            <UInput
              v-model="passwordState.newPassword"
              type="password"
              autocomplete="new-password"
              class="w-full"
            />
          </UFormField>
        </div>
        <template #footer>
          <div class="flex justify-end">
            <UButton :loading="savingPassword" @click="onSavePassword">
              Modifier le mot de passe
            </UButton>
          </div>
        </template>
      </UCard>
    </div>
  </div>
</template>
