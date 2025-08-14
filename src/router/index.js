import { createRouter, createWebHistory } from 'vue-router'
import ContactList from '../views/ContactList.vue'
import ContactDetails from '../views/ContactDetails.vue'
import ContactForm from '../views/ContactForm.vue'

const routes = [
  { path: '/', name: 'home', component: ContactList },
  { path: '/contact/:id', name: 'details', component: ContactDetails, props: true },
  { path: '/add', name: 'add', component: ContactForm },
  { path: '/edit/:id', name: 'edit', component: ContactForm, props: true },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

export default router
