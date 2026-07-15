<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Réinitialiser le mot de passe — ContentPilot' })

const api = useApi()
const route = useRoute()
const toast = useToast()

const state = reactive({
  token: (route.query.token as string) ?? '',
  password: '',
})
const loading = ref(false)

const validate = (data: typeof state) => {
  const errors: { name: string; message: string }[] = []
  if (!data.token) errors.push({ name: 'token', message: 'Jeton manquant ou invalide' })
  if (data.password.length < 8) errors.push({ name: 'password', message: '8 caractères minimum' })
  return errors
}

const onSubmit = async (event: FormSubmitEvent<typeof state>) => {
  loading.value = true
  try {
    await api('/auth/reset-password', { method: 'POST', body: event.data })
    toast.add({ title: 'Mot de passe réinitialisé.', color: 'success' })
    await navigateTo('/login')
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UCard>
    <div class="mb-6">
      <h1 class="text-xl font-semibold">Nouveau mot de passe</h1>
      <p class="text-sm text-muted">Choisissez un nouveau mot de passe pour votre compte.</p>
    </div>

    <UForm :state="state" :validate="validate" class="flex flex-col gap-4" @submit="onSubmit">
      <UFormField v-if="!route.query.token" label="Jeton" name="token">
        <UInput v-model="state.token" class="w-full" />
      </UFormField>

      <UFormField label="Nouveau mot de passe" name="password" hint="8 caractères minimum">
        <UInput
          v-model="state.password"
          type="password"
          autocomplete="new-password"
          class="w-full"
        />
      </UFormField>

      <UButton type="submit" block :loading="loading">Réinitialiser</UButton>
    </UForm>

    <template #footer>
      <p class="text-center text-sm text-muted">
        <ULink to="/login" class="font-medium text-primary">Retour à la connexion</ULink>
      </p>
    </template>
  </UCard>
</template>
