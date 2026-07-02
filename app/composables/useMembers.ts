import type { CreateMemberPayload, UpdateMemberPayload, User } from '~/types/auth'

export const useMembers = () => {
  const api = useApi()

  return {
    list: () => api<User[]>('/users'),
    invite: (payload: CreateMemberPayload) =>
      api<User>('/users', { method: 'POST', body: payload }),
    update: (id: string, payload: UpdateMemberPayload) =>
      api<User>(`/users/${id}`, { method: 'PATCH', body: payload }),
  }
}
