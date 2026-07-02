import type { AuthTokens } from '~/types/auth'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const accessToken = useCookie<string | null>('access_token', { sameSite: 'lax' })
  const refreshToken = useCookie<string | null>('refresh_token', {
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
  })

  let refreshing: Promise<boolean> | null = null

  const runRefresh = async () => {
    if (!refreshToken.value) return false
    try {
      const tokens = await $fetch<AuthTokens>('/auth/refresh', {
        baseURL: config.public.apiBase,
        method: 'POST',
        body: { refreshToken: refreshToken.value },
      })
      accessToken.value = tokens.accessToken
      refreshToken.value = tokens.refreshToken
      return true
    } catch {
      accessToken.value = null
      refreshToken.value = null
      return false
    }
  }

  const api = $fetch.create({
    baseURL: config.public.apiBase,
    onRequest({ options }) {
      if (accessToken.value) {
        options.headers.set('Authorization', `Bearer ${accessToken.value}`)
      }
    },
    async onResponseError({ request, response, options }) {
      if (response.status !== 401 || (options as { _retried?: boolean })._retried) return
      refreshing ??= runRefresh().finally(() => {
        refreshing = null
      })
      const ok = await refreshing
      if (!ok) {
        await nuxtApp.runWithContext(() => navigateTo('/login'))
        return
      }
      response._data = await api(request as string, {
        ...options,
        _retried: true,
      } as Parameters<typeof api>[1])
    },
  })

  return {
    provide: {
      api,
      authTokens: { accessToken, refreshToken },
    },
  }
})
