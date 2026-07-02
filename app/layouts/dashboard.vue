<script setup lang="ts">
const sidebarOpen = ref(false)
</script>

<template>
  <div class="flex min-h-screen bg-muted">
    <aside class="hidden w-64 shrink-0 border-r border-default bg-default lg:block">
      <AppSidebar />
    </aside>

    <USlideover v-model:open="sidebarOpen" side="left" :ui="{ content: 'w-64' }">
      <template #content>
        <AppSidebar @navigate="sidebarOpen = false" />
      </template>
    </USlideover>

    <div class="flex min-w-0 flex-1 flex-col">
      <AppHeader @toggle-sidebar="sidebarOpen = true">
        <template #title>
          <slot name="title" />
        </template>
      </AppHeader>
      <main class="flex-1 p-4 lg:p-6">
        <slot />
      </main>
    </div>
  </div>
</template>
