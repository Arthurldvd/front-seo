export default defineNuxtRouteMiddleware(async (to) => {
  const { isAuthenticated, user, fetchMe, logout } = useAuth()
  const isAppRoute = to.path.startsWith('/app')
  const isGuestRoute = ['/login', '/register', '/forgot-password', '/reset-password'].includes(
    to.path,
  )

  if (isAppRoute && !isAuthenticated.value) {
    return navigateTo('/login')
  }

  if (isAuthenticated.value && !user.value) {
    try {
      await fetchMe()
    } catch {
      await logout()
      return navigateTo('/login')
    }
  }

  if (isGuestRoute && isAuthenticated.value) {
    return navigateTo('/app')
  }
})
