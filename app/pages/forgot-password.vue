<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Mot de passe oublié — ContentPilot' })

const api = useApi()
const toast = useToast()

const state = reactive({ email: '' })
const loading = ref(false)
const sent = ref(false)

const validate = (data: { email: string }) =>
  data.email ? [] : [{ name: 'email', message: 'Email requis' }]

const onSubmit = async (event: FormSubmitEvent<{ email: string }>) => {
  loading.value = true
  try {
    await api('/auth/forgot-password', { method: 'POST', body: event.data })
    sent.value = true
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
      <h1 class="text-xl font-semibold">Mot de passe oublié</h1>
      <p class="text-sm text-muted">Recevez un lien de réinitialisation par email.</p>
    </div>

    <UAlert
      v-if="sent"
      icon="i-lucide-mail-check"
      color="success"
      variant="soft"
      title="Email envoyé"
      description="Si un compte existe, un lien de réinitialisation vient d'être envoyé."
    />

    <UForm v-else :state="state" :validate="validate" class="flex flex-col gap-4" @submit="onSubmit">
      <UFormField label="Email" name="email">
        <UInput v-model="state.email" type="email" autocomplete="email" class="w-full" />
      </UFormField>
      <UButton type="submit" block :loading="loading">Envoyer le lien</UButton>
    </UForm>

    <template #footer>
      <p class="text-center text-sm text-muted">
        <ULink to="/login" class="font-medium text-primary">Retour à la connexion</ULink>
      </p>
    </template>
  </UCard>
</template>
