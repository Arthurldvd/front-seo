<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const message = computed(() =>
  props.error.statusCode === 404
    ? "Cette page n'existe pas."
    : "Une erreur inattendue s'est produite.",
)
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-muted p-4">
    <div class="flex max-w-md flex-col items-center gap-4 text-center">
      <p class="text-6xl font-bold text-primary">{{ error.statusCode }}</p>
      <p class="text-lg text-muted">{{ message }}</p>
      <UButton to="/" icon="i-lucide-arrow-left" @click="clearError({ redirect: '/' })">
        Retour à l'accueil
      </UButton>
    </div>
  </div>
</template>
