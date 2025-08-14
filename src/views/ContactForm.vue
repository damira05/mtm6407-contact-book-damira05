<template>
  <div>
    <h2>{{ isEdit ? 'Edit Contact' : 'Add Contact' }}</h2>
    <form @submit.prevent="saveContact">
      <div class="mb-3">
        <label>First Name</label>
        <input v-model="form.firstName" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Last Name</label>
        <input v-model="form.lastName" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Email</label>
        <input v-model="form.email" type="email" class="form-control" required />
      </div>
      <button class="btn btn-primary" type="submit">
        {{ isEdit ? 'Update' : 'Add' }}
      </button>
    </form>
  </div>
</template>

<script>
import { useRoute, useRouter } from 'vue-router'
import contactsStore from '../store/contacts.js'

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()

    const isEdit = !!route.params.id
    const existing = isEdit ? contactsStore.getContact(route.params.id) : null

    const form = existing
      ? { ...existing }
      : { id: Date.now().toString(), firstName: '', lastName: '', email: '' }

    function saveContact() {
      if (isEdit) {
        contactsStore.updateContact(form)
      } else {
        contactsStore.addContact(form)
      }
      router.push(`/contact/${form.id}`)
    }

    return { form, isEdit, saveContact }
  }
}
</script>
