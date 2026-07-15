<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { RegisterPayload } from '~/types/auth'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Créer une agence — ContentPilot' })

const { register } = useAuth()
const toast = useToast()

const state = reactive<RegisterPayload>({
  agencyName: '',
  firstName: '',
  lastName: '',
  email: '',
  password: '',
})
const loading = ref(false)

const validate = (data: RegisterPayload) => {
  const errors: { name: string; message: string }[] = []
  if (!data.agencyName) errors.push({ name: 'agencyName', message: "Nom de l'agence requis" })
  if (!data.email) errors.push({ name: 'email', message: 'Email requis' })
  if (data.password.length < 8)
    errors.push({ name: 'password', message: '8 caractères minimum' })
  return errors
}

const onSubmit = async (event: FormSubmitEvent<RegisterPayload>) => {
  loading.value = true
  try {
    await register(event.data)
    await navigateTo('/app')
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, "Impossible de créer le compte."), color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UCard>
    <div class="mb-6">
      <h1 class="text-xl font-semibold">Créer une agence</h1>
      <p class="text-sm text-muted">Vous devenez administrateur de votre espace.</p>
    </div>

    <UForm :state="state" :validate="validate" class="flex flex-col gap-4" @submit="onSubmit">
      <UFormField label="Nom de l'agence" name="agencyName">
        <UInput v-model="state.agencyName" class="w-full" />
      </UFormField>

      <div class="grid grid-cols-2 gap-4">
        <UFormField label="Prénom" name="firstName">
          <UInput v-model="state.firstName" class="w-full" />
        </UFormField>
        <UFormField label="Nom" name="lastName">
          <UInput v-model="state.lastName" class="w-full" />
        </UFormField>
      </div>

      <UFormField label="Email" name="email">
        <UInput v-model="state.email" type="email" autocomplete="email" class="w-full" />
      </UFormField>

      <UFormField label="Mot de passe" name="password" hint="8 caractères minimum">
        <UInput
          v-model="state.password"
          type="password"
          autocomplete="new-password"
          class="w-full"
        />
      </UFormField>

      <UButton type="submit" block :loading="loading">Créer mon agence</UButton>
    </UForm>

    <template #footer>
      <p class="text-center text-sm text-muted">
        Déjà inscrit ?
        <ULink to="/login" class="font-medium text-primary">Se connecter</ULink>
      </p>
    </template>
  </UCard>
</template>
