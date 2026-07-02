import type { Agency } from '~/types/auth'

export const useAgency = () => {
  const api = useApi()

  return {
    get: () => api<Agency>('/agencies/me'),
    update: (name: string) => api<Agency>('/agencies/me', { method: 'PATCH', body: { name } }),
    updateThemes: (themes: string[]) =>
      api<Agency>('/agencies/me/themes', { method: 'PATCH', body: { themes } }),
  }
}
