import type { NotionConnectResponse, NotionDatabase, NotionStatus } from '~/types/curation'

export const useNotion = () => {
  const api = useApi()

  return {
    status: () => api<NotionStatus>('/integrations/notion/status'),
    connect: () => api<NotionConnectResponse>('/integrations/notion/connect'),
    disconnect: () => api('/integrations/notion', { method: 'DELETE' }),
    databases: () => api<NotionDatabase[]>('/integrations/notion/databases'),
    exportArticle: (id: string, databaseId: string) =>
      api(`/integrations/notion/articles/${id}/export`, { method: 'POST', body: { databaseId } }),
  }
}
