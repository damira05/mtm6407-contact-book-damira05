<template>
  <div>
    <h2>All Contacts</h2>
    <input v-model="search" placeholder="Search by name" class="form-control mb-3" />

    <ul class="list-group">
      <li
        v-for="contact in filteredContacts"
        :key="contact.id"
        class="list-group-item"
      >
        <RouterLink :to="`/contact/${contact.id}`">
          {{ contact.firstName }} {{ contact.lastName }}
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<script>
import contactsStore from '../store/contacts.js'

export default {
  data() {
    return {
      search: ''
    }
  },
  computed: {
    filteredContacts() {
      return contactsStore.allContacts.filter(c => {
        const fullName = `${c.firstName} ${c.lastName}`.toLowerCase()
        return fullName.includes(this.search.toLowerCase())
      })
    }
  }
}
</script>
