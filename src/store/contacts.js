// store/contacts.js
const contactsStore = {
  contacts: JSON.parse(localStorage.getItem('contacts') || '[]'),

  get allContacts() {
    return [...this.contacts].sort((a, b) =>
      a.lastName.localeCompare(b.lastName)
    )
  },

  getContact(id) {
    return this.contacts.find(c => c.id === id)
  },

  addContact(contact) {
    this.contacts.push(contact)
    this.save()
  },

  updateContact(updated) {
    const index = this.contacts.findIndex(c => c.id === updated.id)
    if (index !== -1) {
      this.contacts[index] = updated
      this.save()
    }
  },

  deleteContact(id) {
    this.contacts = this.contacts.filter(c => c.id !== id)
    this.save()
  },

  save() {
    localStorage.setItem('contacts', JSON.stringify(this.contacts))
  }
}

export default contactsStore
