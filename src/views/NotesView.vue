<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useNotesStore } from '@/stores/notes'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Paginator from 'primevue/paginator'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'

const router = useRouter()
const notes = useNotesStore()

const search = ref('')
let searchTimer = null

function load(page = 1) {
  notes.fetchNotes({
    page,
    perPage: notes.pagination.perPage,
    search: search.value,
  })
}

onMounted(() => load(1))

watch(search, () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => load(1), 300)
})

function onPage(event) {
  load(event.page + 1)
}

function openNote(id) {
  router.push({ name: 'note-detail', params: { id } })
}

function formatDate(value) {
  if (!value) return ''
  const d = new Date(value)
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function preview(content, max = 140) {
  if (!content) return ''
  const stripped = String(content).replace(/\s+/g, ' ').trim()
  return stripped.length > max ? stripped.slice(0, max) + '…' : stripped
}
</script>

<template>
  <section>
    <div class="toolbar">
      <div class="title">
        <h2>Your notes</h2>
        <span class="count">{{ notes.pagination.total }} total</span>
      </div>

      <Button
        label="New note"
        icon="pi pi-plus"
        @click="router.push({ name: 'note-create' })"
      />
    </div>

    <div class="search">
      <span class="search-icon"><i class="pi pi-search" /></span>
      <InputText
        v-model="search"
        placeholder="Search by title…"
        class="search-input"
      />
    </div>

    <Message
      v-if="notes.error"
      severity="error"
      :closable="false"
      class="error-msg"
    >
      {{ notes.error }}
    </Message>

    <div v-if="notes.loading" class="state">
      <ProgressSpinner style="width: 36px; height: 36px" />
    </div>

    <div
      v-else-if="!notes.items.length"
      class="state empty"
    >
      <i class="pi pi-file" />
      <p>{{ search ? 'No notes match your search.' : 'No notes yet. Create your first one!' }}</p>
    </div>

    <ul v-else class="list">
      <li
        v-for="note in notes.items"
        :key="note.id"
        class="note-card"
        @click="openNote(note.id)"
      >
        <div class="note-head">
          <h3>{{ note.title }}</h3>
          <span class="date">{{ formatDate(note.updated_at) }}</span>
        </div>
        <p class="content">{{ preview(note.content) }}</p>
      </li>
    </ul>

    <Paginator
      v-if="notes.pagination.lastPage > 1"
      :rows="notes.pagination.perPage"
      :totalRecords="notes.pagination.total"
      :first="(notes.pagination.currentPage - 1) * notes.pagination.perPage"
      @page="onPage"
      class="paginator"
    />
  </section>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.title {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.title h2 {
  margin: 0;
}

.count {
  font-size: 13px;
  color: #6b7280;
}

.search {
  position: relative;
  margin-bottom: 16px;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  color: #9ca3af;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding-left: 36px !important;
}

.error-msg {
  margin-bottom: 16px;
}

.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 0;
  color: #6b7280;
}

.state.empty .pi {
  font-size: 36px;
  margin-bottom: 12px;
  opacity: 0.5;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.note-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px 20px;
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.note-card:hover {
  border-color: #c7d2fe;
  box-shadow: 0 1px 3px rgba(79, 70, 229, 0.08);
}

.note-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 4px;
}

.note-head h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.date {
  font-size: 12px;
  color: #9ca3af;
  white-space: nowrap;
}

.content {
  margin: 0;
  color: #4b5563;
  font-size: 14px;
}

.paginator {
  margin-top: 16px;
}
</style>
