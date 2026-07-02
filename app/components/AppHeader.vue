<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const { user, logout } = useAuth()

defineEmits<{ 'toggle-sidebar': [] }>()

const colorMode = useColorMode()

const fullName = computed(() => {
  const name = [user.value?.firstName, user.value?.lastName].filter(Boolean).join(' ')
  return name || user.value?.email || ''
})

const menuItems = computed<DropdownMenuItem[][]>(() => [
  [{ label: fullName.value, type: 'label' }],
  [
    { label: 'Profil', icon: 'i-lucide-user', to: '/app/settings/profile' },
    {
      label: colorMode.value === 'dark' ? 'Thème clair' : 'Thème sombre',
      icon: colorMode.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon',
      onSelect: () => {
        colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
      },
    },
  ],
  [{ label: 'Déconnexion', icon: 'i-lucide-log-out', color: 'error', onSelect: () => logout() }],
])
</script>

<template>
  <header
    class="flex h-16 items-center justify-between gap-4 border-b border-default bg-default px-4 lg:px-6"
  >
    <div class="flex items-center gap-2">
      <UButton
        icon="i-lucide-menu"
        color="neutral"
        variant="ghost"
        class="lg:hidden"
        aria-label="Ouvrir le menu"
        @click="$emit('toggle-sidebar')"
      />
      <slot name="title" />
    </div>

    <UDropdownMenu :items="menuItems" :content="{ align: 'end' }">
      <UButton color="neutral" variant="ghost" class="gap-2">
        <UAvatar :alt="fullName" size="sm" />
        <span class="hidden text-sm sm:block">{{ fullName }}</span>
        <UIcon name="i-lucide-chevron-down" class="size-4 text-muted" />
      </UButton>
    </UDropdownMenu>
  </header>
</template>
