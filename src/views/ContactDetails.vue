<template>
  <div v-if="contact">
    <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
    <p><strong>Email:</strong> {{ contact.email }}</p>

    <RouterLink :to="`/edit/${contact.id}`" class="btn btn-warning me-2">Edit</RouterLink>
    <button @click="deleteContact" class="btn btn-danger">Delete</button>
  </div>
  <div v-else>
    <p>Contact not found.</p>
  </div>
</template>

<script>
import { useRoute, useRouter } from 'vue-router'
import contactsStore from '../store/contacts.js'

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()

    const contact = contactsStore.getContact(route.params.id)

    function deleteContact() {
      contactsStore.deleteContact(route.params.id)
      router.push('/')
    }

    return { contact, deleteContact }
  }
}
</script>
