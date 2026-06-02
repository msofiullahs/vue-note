<script setup>
import { onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useNotesStore } from '@/stores/notes'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'

const props = defineProps({
  id: { type: [String, Number], required: true },
})

const router = useRouter()
const notes = useNotesStore()
const confirm = useConfirm()
const toast = useToast()

onMounted(() => {
  notes.clearCurrent()
  notes.fetchNote(props.id).catch(() => {})
})

function onEdit() {
  router.push({ name: 'note-edit', params: { id: props.id } })
}

function onDelete() {
  confirm.require({
    message: 'Delete this note? This cannot be undone.',
    header: 'Delete note',
    icon: 'pi pi-exclamation-triangle',
    rejectProps: { label: 'Cancel', severity: 'secondary', text: true },
    acceptProps: { label: 'Delete', severity: 'danger' },
    accept: async () => {
      try {
        await notes.deleteNote(props.id)
        toast.add({
          severity: 'success',
          summary: 'Deleted',
          detail: 'Note removed',
          life: 2500,
        })
        router.push({ name: 'notes' })
      } catch (e) {
        toast.add({
          severity: 'error',
          summary: 'Failed',
          detail: notes.error || 'Could not delete note',
          life: 3500,
        })
      }
    },
  })
}

function formatDate(value) {
  if (!value) return ''
  const d = new Date(value)
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <section>
    <div class="back">
      <RouterLink :to="{ name: 'notes' }">
        <i class="pi pi-arrow-left" /> All notes
      </RouterLink>
    </div>

    <Message
      v-if="notes.error"
      severity="error"
      :closable="false"
      class="error-msg"
    >
      {{ notes.error }}
    </Message>

    <div v-if="notes.loading && !notes.current" class="state">
      <ProgressSpinner style="width: 36px; height: 36px" />
    </div>

    <article v-else-if="notes.current" class="note">
      <div class="note-head">
        <h2>{{ notes.current.title }}</h2>
        <div class="actions">
          <Button
            icon="pi pi-pencil"
            label="Edit"
            severity="secondary"
            outlined
            @click="onEdit"
          />
          <Button
            icon="pi pi-trash"
            label="Delete"
            severity="danger"
            outlined
            @click="onDelete"
          />
        </div>
      </div>

      <p class="meta">Updated {{ formatDate(notes.current.updated_at) }}</p>

      <div class="content">{{ notes.current.content }}</div>
    </article>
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

.error-msg {
  margin-bottom: 16px;
}

.state {
  display: flex;
  justify-content: center;
  padding: 48px 0;
}

.note {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 28px;
}

.note-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 4px;
}

.note-head h2 {
  margin: 0;
  word-break: break-word;
}

.actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.meta {
  margin: 0 0 20px;
  font-size: 13px;
  color: #9ca3af;
}

.content {
  white-space: pre-wrap;
  line-height: 1.6;
  color: #374151;
  font-size: 15px;
}

@media (max-width: 600px) {
  .note-head {
    flex-direction: column;
  }
  .actions {
    width: 100%;
  }
}
</style>
