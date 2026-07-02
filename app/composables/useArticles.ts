import type {
  Article,
  GenerateArticlePayload,
  RegenerateArticlePayload,
  UpdateArticlePayload,
} from '~/types/content'

export const useArticles = () => {
  const api = useApi()

  return {
    list: () => api<Article[]>('/articles'),
    get: (id: string) => api<Article>(`/articles/${id}`),
    generate: (payload: GenerateArticlePayload) =>
      api<Article>('/articles/generate', { method: 'POST', body: payload }),
    update: (id: string, payload: UpdateArticlePayload) =>
      api<Article>(`/articles/${id}`, { method: 'PATCH', body: payload }),
    regenerate: (id: string, payload: RegenerateArticlePayload) =>
      api<Article>(`/articles/${id}/regenerate`, { method: 'POST', body: payload }),
    remove: (id: string) => api(`/articles/${id}`, { method: 'DELETE' }),
  }
}
