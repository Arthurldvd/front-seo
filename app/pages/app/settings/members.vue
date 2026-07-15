<script setup lang="ts">
import type { Role, User } from '~/types/auth'

definePageMeta({ layout: 'dashboard', middleware: 'admin' })
useSeoMeta({ title: 'Membres — ContentPilot' })

const { user } = useAuth()
const members = useMembers()
const toast = useToast()

const { data, refresh } = await useAsyncData('members', () => members.list())

const inviteOpen = ref(false)
const updating = ref<string | null>(null)
const activityFilter = ref<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL')

const activityItems = [
  { label: 'Tous les membres', value: 'ALL' },
  { label: 'Actifs', value: 'ACTIVE' },
  { label: 'Inactifs', value: 'INACTIVE' },
]

const filteredMembers = computed(() =>
  (data.value ?? []).filter(
    (member) =>
      activityFilter.value === 'ALL' ||
      member.isActive === (activityFilter.value === 'ACTIVE'),
  ),
)

const roleItems: { label: string; value: Role }[] = [
  { label: 'Éditeur', value: 'EDITOR' },
  { label: 'Administrateur', value: 'ADMIN' },
]

const memberName = (member: User) => {
  const name = [member.firstName, member.lastName].filter(Boolean).join(' ')
  return name || member.email
}

const onUpdate = async (member: User, payload: { role?: Role; isActive?: boolean }) => {
  updating.value = member.id
  try {
    await members.update(member.id, payload)
    await refresh()
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
    await refresh()
  } finally {
    updating.value = null
  }
}
</script>

<template>
  <div class="mx-auto max-w-3xl">
    <PageHeader title="Membres" description="Gérez les accès de votre agence.">
      <template #actions>
        <UButton icon="i-lucide-user-plus" @click="() => { inviteOpen = true }">Inviter</UButton>
      </template>
    </PageHeader>

    <div class="mb-4 flex justify-end">
      <USelect v-model="activityFilter" :items="activityItems" class="w-48" />
    </div>

    <div
      v-if="!filteredMembers.length"
      class="py-12 text-center text-sm text-muted"
    >
      Aucun membre pour ce filtre.
    </div>

    <UCard v-else :ui="{ body: 'p-0' }">
      <div
        class="flex items-center gap-4 border-b border-default px-4 py-2 text-xs font-semibold uppercase tracking-wide text-dimmed"
      >
        <span class="flex-1">Membre</span>
        <span class="w-40">Rôle</span>
        <span class="w-16 text-center">Actif</span>
      </div>
      <ul class="divide-y divide-default">
        <li
          v-for="member in filteredMembers"
          :key="member.id"
          class="flex flex-wrap items-center gap-4 p-4"
        >
          <div class="flex min-w-0 flex-1 items-center gap-4">
            <UAvatar :alt="memberName(member)" />
            <div class="min-w-0">
              <p class="truncate font-medium">
                {{ memberName(member) }}
                <span v-if="member.id === user?.id" class="text-xs text-muted">(vous)</span>
              </p>
              <p class="truncate text-sm text-muted">{{ member.email }}</p>
            </div>
          </div>

          <USelect
            :model-value="member.role"
            :items="roleItems"
            :disabled="member.id === user?.id || updating === member.id"
            class="w-40"
            @update:model-value="(role) => onUpdate(member, { role })"
          />

          <div class="flex w-16 justify-center">
            <USwitch
              :model-value="member.isActive"
              :disabled="member.id === user?.id || updating === member.id"
              @update:model-value="(isActive) => onUpdate(member, { isActive })"
            />
          </div>
        </li>
      </ul>
    </UCard>

    <InviteMemberModal v-model:open="inviteOpen" @invited="refresh()" />
  </div>
</template>
