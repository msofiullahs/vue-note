<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import AppHeader from '@/components/AppHeader.vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'

const route = useRoute()
const auth = useAuthStore()

const showHeader = computed(() => !route.meta.guest)

onMounted(async () => {
  if (auth.isAuthenticated) {
    try {
      await auth.fetchMe()
    } catch {
      auth.clearSession()
    }
  }
})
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
