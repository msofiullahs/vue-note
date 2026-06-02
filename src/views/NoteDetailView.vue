<script setup>
defineProps({ id: { type: [String, Number], required: true } })
</script>

<template>
  <div>
    <h2>Note {{ id }}</h2>
  </div>
</template>
