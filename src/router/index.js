import { createRouter, createWebHistory } from 'vue-router'
import navigation from '../data/navigation.js'

const Home = () => import('../pages/home.vue')
const Profile = () => import('../pages/profile.vue')
const Projects = () => import('../pages/projects.vue')
const FieldNotes = () => import('../pages/field-notes.vue')
const FieldNote = () => import('../pages/field-note.vue')
const Intelligence = () => import('../pages/intelligence.vue')
const Resume = () => import('../pages/resume.vue')
const Contact = () => import('../pages/contact.vue')
const NotFound = () => import('../pages/not-found.vue')

const routes = [
  { path: '/', redirect: '/profile' },
  { path: '/about', redirect: '/profile' },
  { path: '/skills', redirect: '/profile' },
  { path: '/experience', redirect: '/profile' },
  { path: '/home', name: 'home', component: Home, meta: { title: '0xj4f / home' } },
  { path: '/profile', name: 'profile', component: Profile, meta: { title: '0xj4f / profile' } },
  { path: '/projects', name: 'projects', component: Projects, meta: { title: '0xj4f / projects' } },
  { path: '/field-notes', name: 'field-notes', component: FieldNotes, meta: { title: '0xj4f / field-notes' } },
  { path: '/field-notes/:slug', name: 'field-note', component: FieldNote, meta: { title: '0xj4f / field-notes' } },
  { path: '/intelligence', name: 'intelligence', component: Intelligence, meta: { title: '0xj4f / intelligence' } },
  { path: '/resume', name: 'resume', component: Resume, meta: { title: '0xj4f / resume' } },
  { path: '/contact', name: 'contact', component: Contact, meta: { title: '0xj4f / contact' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound, meta: { title: '0xj4f / 404' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title
})

// Expose so SidebarNav doesn't need to import the data module separately.
router.navigation = navigation

export default router
