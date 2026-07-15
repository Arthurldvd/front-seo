<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Rejoindre votre agence — ContentPilot' })

const api = useApi()
const route = useRoute()
const { login } = useAuth()
const toast = useToast()

const token = (route.query.token as string) ?? ''
const email = (route.query.email as string) ?? ''

const state = reactive({ password: '', confirm: '' })
const loading = ref(false)

const validate = (data: typeof state) => {
  const errors: { name: string; message: string }[] = []
  if (data.password.length < 8) errors.push({ name: 'password', message: '8 caractères minimum' })
  if (data.confirm !== data.password)
    errors.push({ name: 'confirm', message: 'Les mots de passe ne correspondent pas' })
  return errors
}

const onSubmit = async (event: FormSubmitEvent<typeof state>) => {
  loading.value = true
  try {
    await api('/auth/reset-password', {
      method: 'POST',
      body: { token, password: event.data.password },
    })
    if (email) {
      await login({ email, password: event.data.password })
      toast.add({ title: 'Bienvenue dans votre agence !', color: 'success' })
      await navigateTo('/app')
    } else {
      toast.add({ title: 'Mot de passe créé, connectez-vous.', color: 'success' })
      await navigateTo('/login')
    }
  } catch (error) {
    toast.add({
      title: getApiErrorMessage(error, "Le lien d'invitation est invalide ou expiré."),
      color: 'error',
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UCard>
    <div class="mb-6">
      <h1 class="text-xl font-semibold">Rejoignez votre agence</h1>
      <p class="text-sm text-muted">
        <template v-if="email">
          Vous avez été invité avec l'adresse <span class="font-medium">{{ email }}</span
          >.
        </template>
        Créez votre mot de passe pour activer votre compte.
      </p>
    </div>

    <UAlert
      v-if="!token"
      icon="i-lucide-triangle-alert"
      color="error"
      variant="soft"
      title="Lien invalide"
      description="Ce lien d'invitation est incomplet. Demandez à votre administrateur de vous réinviter."
    />

    <UForm
      v-else
      :state="state"
      :validate="validate"
      class="flex flex-col gap-4"
      @submit="onSubmit"
    >
      <UFormField label="Mot de passe" name="password" hint="8 caractères minimum">
        <UInput
          v-model="state.password"
          type="password"
          autocomplete="new-password"
          class="w-full"
        />
      </UFormField>

      <UFormField label="Confirmez le mot de passe" name="confirm">
        <UInput
          v-model="state.confirm"
          type="password"
          autocomplete="new-password"
          class="w-full"
        />
      </UFormField>

      <UButton type="submit" block icon="i-lucide-log-in" :loading="loading">
        Créer mon mot de passe et rejoindre l'agence
      </UButton>
    </UForm>
  </UCard>
</template>
