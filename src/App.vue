<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'

const route = useRoute()
const showHeader = computed(() => !route.meta.guest)
</script>

<template>
  <div class="app">
    <AppHeader v-if="showHeader" />
    <main class="container main">
      <RouterView />
    </main>
    <Toast position="top-right" />
    <ConfirmDialog />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}

.container {
  max-width: 880px;
  margin: 0 auto;
  padding: 0 20px;
}

.main {
  padding-top: 24px;
  padding-bottom: 48px;
}
</style>
