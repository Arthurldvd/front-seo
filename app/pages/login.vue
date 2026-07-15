<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { LoginPayload } from '~/types/auth'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Connexion — ContentPilot' })

const { login } = useAuth()
const toast = useToast()

const state = reactive<LoginPayload>({ email: '', password: '' })
const loading = ref(false)

const validate = (data: LoginPayload) => {
  const errors: { name: string; message: string }[] = []
  if (!data.email) errors.push({ name: 'email', message: 'Email requis' })
  if (!data.password) errors.push({ name: 'password', message: 'Mot de passe requis' })
  return errors
}

const onSubmit = async (event: FormSubmitEvent<LoginPayload>) => {
  loading.value = true
  try {
    await login(event.data)
    await navigateTo('/app')
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, 'Identifiants invalides.'), color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UCard>
    <div class="mb-6">
      <h1 class="text-xl font-semibold">Connexion</h1>
      <p class="text-sm text-muted">Accédez à votre espace de content marketing.</p>
    </div>

    <UForm :state="state" :validate="validate" class="flex flex-col gap-4" @submit="onSubmit">
      <UFormField label="Email" name="email">
        <UInput v-model="state.email" type="email" autocomplete="email" class="w-full" />
      </UFormField>

      <UFormField label="Mot de passe" name="password">
        <UInput
          v-model="state.password"
          type="password"
          autocomplete="current-password"
          class="w-full"
        />
      </UFormField>

      <div class="flex justify-end">
        <ULink to="/forgot-password" class="text-sm text-muted hover:text-default">
          Mot de passe oublié ?
        </ULink>
      </div>

      <UButton type="submit" block :loading="loading">Se connecter</UButton>
    </UForm>

    <template #footer>
      <p class="text-center text-sm text-muted">
        Pas encore de compte ?
        <ULink to="/register" class="font-medium text-primary">Créer une agence</ULink>
      </p>
    </template>
  </UCard>
</template>
