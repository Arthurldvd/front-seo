<script setup lang="ts">
import type { Role, User } from '~/types/auth'

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ invited: [member: User] }>()

const members = useMembers()
const toast = useToast()

const state = reactive<{ email: string; firstName: string; lastName: string; role: Role }>({
  email: '',
  firstName: '',
  lastName: '',
  role: 'EDITOR',
})
const loading = ref(false)

watch(open, (value) => {
  if (value) Object.assign(state, { email: '', firstName: '', lastName: '', role: 'EDITOR' })
})

const roleItems: { label: string; value: Role }[] = [
  { label: 'Éditeur', value: 'EDITOR' },
  { label: 'Administrateur', value: 'ADMIN' },
]

const onSubmit = async () => {
  if (!state.email.trim()) {
    toast.add({ title: 'Renseignez un email.', color: 'error' })
    return
  }
  loading.value = true
  try {
    const member = await members.invite({
      email: state.email.trim(),
      firstName: state.firstName.trim() || undefined,
      lastName: state.lastName.trim() || undefined,
      role: state.role,
    })
    toast.add({ title: 'Invitation envoyée.', color: 'success' })
    open.value = false
    emit('invited', member)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error, "L'invitation a échoué."), color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UModal v-model:open="open" title="Inviter un membre" :dismissible="!loading">
    <template #body>
      <div class="flex flex-col gap-4">
        <UFormField label="Email" required>
          <UInput v-model="state.email" type="email" class="w-full" />
        </UFormField>
        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Prénom">
            <UInput v-model="state.firstName" class="w-full" />
          </UFormField>
          <UFormField label="Nom">
            <UInput v-model="state.lastName" class="w-full" />
          </UFormField>
        </div>
        <UFormField label="Rôle">
          <USelect v-model="state.role" :items="roleItems" class="w-full" />
        </UFormField>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="ghost" :disabled="loading" @click="() => { open = false }">
          Annuler
        </UButton>
        <UButton icon="i-lucide-user-plus" :loading="loading" @click="onSubmit">Inviter</UButton>
      </div>
    </template>
  </UModal>
</template>
