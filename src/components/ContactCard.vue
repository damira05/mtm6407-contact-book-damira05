<script setup>
defineProps({
  contact: {
    type: Object,
    required: true
  },
  highlight: { type: String, default: '' }
})

function hi(text, query) {
  if (!query) return text
  const q = query.toLowerCase()
  const i = text.toLowerCase().indexOf(q)
  if (i === -1) return text
  return `${text.slice(0, i)}<mark>${text.slice(i, i+q.length)}</mark>${text.slice(i+q.length)}`
}
</script>

<template>
  <RouterLink :to="`/contact/${contact.id}`" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
    <div>
      <div class="fw-semibold" v-html="hi(`${contact.firstName} ${contact.lastName}`, highlight)"></div>
      <small class="text-muted">{{ contact.email }}</small>
    </div>
    <span class="badge bg-light text-dark">{{ contact.phone || '—' }}</span>
  </RouterLink>
</template>
