import type { UpdateProfilePayload, User } from '~/types/auth'

export const useProfile = () => {
  const api = useApi()

  return {
    update: (payload: UpdateProfilePayload) =>
      api<User>('/users/me', { method: 'PATCH', body: payload }),
  }
}
