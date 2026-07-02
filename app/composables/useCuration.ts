import type {
  CreateSourcePayload,
  CurationItem,
  CurationItemStatus,
  FetchSourceResult,
  Source,
} from '~/types/curation'

export const useCuration = () => {
  const api = useApi()

  return {
    listSources: () => api<Source[]>('/curation/sources'),
    createSource: (payload: CreateSourcePayload) =>
      api<Source>('/curation/sources', { method: 'POST', body: payload }),
    deleteSource: (id: string) => api(`/curation/sources/${id}`, { method: 'DELETE' }),
    fetchSource: (id: string) =>
      api<FetchSourceResult>(`/curation/sources/${id}/fetch`, { method: 'POST' }),
    listItems: (status?: CurationItemStatus) =>
      api<CurationItem[]>('/curation/items', { query: status ? { status } : undefined }),
    updateItemStatus: (id: string, status: CurationItemStatus) =>
      api<CurationItem>(`/curation/items/${id}`, { method: 'PATCH', body: { status } }),
    deleteItem: (id: string) => api(`/curation/items/${id}`, { method: 'DELETE' }),
  }
}
