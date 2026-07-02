import type { GenerateIdeasPayload, Idea, IdeaStatus } from '~/types/content'

export const useIdeas = () => {
  const api = useApi()

  return {
    list: () => api<Idea[]>('/ideas'),
    generate: (payload: GenerateIdeasPayload) =>
      api<Idea[]>('/ideas/generate', { method: 'POST', body: payload }),
    updateStatus: (id: string, status: IdeaStatus) =>
      api<Idea>(`/ideas/${id}`, { method: 'PATCH', body: { status } }),
    remove: (id: string) => api(`/ideas/${id}`, { method: 'DELETE' }),
  }
}
