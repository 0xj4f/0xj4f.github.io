// Sidebar navigation. `icon` references a lucide-vue-next component name
// (resolved lazily in SidebarNav so we don't pull every icon when only one is used).
export default [
  { path: '/home', label: '/home', icon: 'Home' },
  { path: '/profile', label: '/profile', icon: 'User' },
  { path: '/projects', label: '/projects', icon: 'Folder' },
  { path: '/field-notes', label: '/field-notes', icon: 'Notebook' },
  { path: '/intelligence', label: '/intelligence', icon: 'Eye' },
  { path: '/resume', label: '/resume', icon: 'FileText' },
  { path: '/contact', label: '/contact', icon: 'Mail' }
]
