<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Message from 'primevue/message'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')

async function onSubmit() {
  try {
    await auth.login({ email: email.value, password: password.value })
    router.push({ name: 'notes' })
  } catch (e) {
    // error is exposed on auth.error
  }
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">
      <h2>Sign in</h2>
      <p class="muted">Welcome back. Sign in to view your notes.</p>

      <Message
        v-if="auth.error"
        severity="error"
        :closable="false"
        class="error-msg"
      >
        {{ auth.error }}
      </Message>

      <form @submit.prevent="onSubmit" class="form">
        <div class="field">
          <label for="email">Email</label>
          <InputText
            id="email"
            v-model="email"
            type="email"
            autocomplete="email"
            required
          />
        </div>

        <div class="field">
          <label for="password">Password</label>
          <Password
            id="password"
            v-model="password"
            :feedback="false"
            toggleMask
            autocomplete="current-password"
            inputClass="w-full"
            required
          />
        </div>

        <Button
          type="submit"
          label="Sign in"
          :loading="auth.loading"
          class="submit-btn"
        />
      </form>

      <p class="footer">
        Don't have an account?
        <RouterLink :to="{ name: 'register' }">Create one</RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.auth-card {
  background: #fff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 10px 25px rgba(0, 0, 0, 0.05);
  width: 100%;
  max-width: 420px;
}

h2 {
  margin: 0 0 4px;
}

.muted {
  color: #6b7280;
  margin: 0 0 24px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 14px;
  font-weight: 500;
}

.field :deep(.p-inputtext),
.field :deep(.p-password),
.field :deep(.p-password input) {
  width: 100%;
}

.submit-btn {
  width: 100%;
  margin-top: 8px;
}

.error-msg {
  margin-bottom: 16px;
}

.footer {
  margin-top: 24px;
  font-size: 14px;
  color: #6b7280;
  text-align: center;
}

.footer a {
  color: #4f46e5;
  text-decoration: none;
  font-weight: 500;
}
</style>
