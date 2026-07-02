interface NavLink {
  label: string
  icon: string
  to: string
  adminOnly?: boolean
}

export const useNavigation = () => {
  const { isAdmin } = useAuth()

  const primary: NavLink[] = [
    { label: 'Tableau de bord', icon: 'i-lucide-layout-dashboard', to: '/app' },
    { label: 'Articles', icon: 'i-lucide-file-text', to: '/app/articles' },
    { label: 'Idées', icon: 'i-lucide-lightbulb', to: '/app/ideas' },
    { label: 'Curation', icon: 'i-lucide-rss', to: '/app/curation' },
  ]

  const settings: NavLink[] = [
    { label: 'Profil', icon: 'i-lucide-user', to: '/app/settings/profile' },
    { label: 'Agence', icon: 'i-lucide-building-2', to: '/app/settings/agency', adminOnly: true },
    { label: 'Membres', icon: 'i-lucide-users', to: '/app/settings/members', adminOnly: true },
    {
      label: 'Intégrations',
      icon: 'i-lucide-plug',
      to: '/app/settings/integrations',
      adminOnly: true,
    },
  ]

  const visible = (links: NavLink[]) => links.filter((link) => !link.adminOnly || isAdmin.value)

  return {
    primary: computed(() => visible(primary)),
    settings: computed(() => visible(settings)),
  }
}
