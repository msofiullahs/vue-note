<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useNotesStore } from '@/stores/notes'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'

const props = defineProps({
  id: { type: [String, Number], default: null },
})

const router = useRouter()
const notes = useNotesStore()
const toast = useToast()

const title = ref('')
const content = ref('')
const initializing = ref(false)

const isEdit = computed(() => !!props.id)

onMounted(async () => {
  if (!isEdit.value) return
  initializing.value = true
  try {
    const note = await notes.fetchNote(props.id)
    title.value = note.title
    content.value = note.content
  } catch (e) {
    // notes.error is populated
  } finally {
    initializing.value = false
  }
})

async function onSubmit() {
  const payload = { title: title.value, content: content.value }
  try {
    if (isEdit.value) {
      await notes.updateNote(props.id, payload)
      toast.add({
        severity: 'success',
        summary: 'Updated',
        detail: 'Note saved',
        life: 2500,
      })
      router.push({ name: 'note-detail', params: { id: props.id } })
    } else {
      const created = await notes.createNote(payload)
      toast.add({
        severity: 'success',
        summary: 'Created',
        detail: 'Note created',
        life: 2500,
      })
      router.push({ name: 'note-detail', params: { id: created.id } })
    }
  } catch (e) {
    // notes.error populated
  }
}
</script>

<template>
  <section>
    <div class="back">
      <RouterLink :to="isEdit ? { name: 'note-detail', params: { id } } : { name: 'notes' }">
        <i class="pi pi-arrow-left" /> Back
      </RouterLink>
    </div>

    <h2>{{ isEdit ? 'Edit note' : 'New note' }}</h2>

    <Message
      v-if="notes.error"
      severity="error"
      :closable="false"
      class="error-msg"
    >
      {{ notes.error }}
    </Message>

    <div v-if="initializing" class="state">
      <ProgressSpinner style="width: 36px; height: 36px" />
    </div>

    <form v-else @submit.prevent="onSubmit" class="form">
      <div class="field">
        <label for="title">Title</label>
        <InputText id="title" v-model="title" required />
      </div>

      <div class="field">
        <label for="content">Content</label>
        <Textarea
          id="content"
          v-model="content"
          rows="12"
          autoResize
          required
        />
      </div>

      <div class="actions">
        <Button
          type="button"
          label="Cancel"
          severity="secondary"
          text
          @click="router.back()"
        />
        <Button
          type="submit"
          :label="isEdit ? 'Save changes' : 'Create note'"
          :loading="notes.saving"
        />
      </div>
    </form>
  </section>
</template>

<style scoped>
.back {
  margin-bottom: 12px;
}

.back a {
  font-size: 14px;
  color: #6b7280;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.back a:hover {
  color: #4f46e5;
}

h2 {
  margin: 0 0 16px;
}

.error-msg {
  margin-bottom: 16px;
}

.state {
  display: flex;
  justify-content: center;
  padding: 48px 0;
}

.form {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 24px;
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
.field :deep(.p-textarea) {
  width: 100%;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}
</style>
