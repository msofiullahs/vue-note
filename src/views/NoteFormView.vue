<script setup>
defineProps({ id: { type: [String, Number], default: null } })
</script>

<template>
  <div>
    <h2>{{ id ? 'Edit note' : 'New note' }}</h2>
  </div>
</template>
