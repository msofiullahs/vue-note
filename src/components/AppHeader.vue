<script setup>
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Button from 'primevue/button'

const auth = useAuthStore()
const router = useRouter()

async function onLogout() {
  await auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <header class="app-header">
    <div class="container">
      <RouterLink :to="{ name: 'notes' }" class="brand">
        <i class="pi pi-book" />
        <span>Notes</span>
      </RouterLink>

      <div v-if="auth.isAuthenticated" class="user">
        <span class="user-name">{{ auth.user?.name }}</span>
        <Button
          label="Sign out"
          severity="secondary"
          text
          size="small"
          icon="pi pi-sign-out"
          @click="onLogout"
        />
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  padding: 12px 0;
}

.container {
  max-width: 880px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #4f46e5;
  text-decoration: none;
}

.user {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-name {
  font-size: 14px;
  color: #4b5563;
}
</style>
