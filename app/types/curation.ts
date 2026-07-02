export type CurationItemStatus = 'NEW' | 'KEPT' | 'DISCARDED'

export interface Source {
  id: string
  url: string
  title: string | null
  lastFetchedAt: string | null
  createdAt: string
  updatedAt: string
  agencyId: string
}

export interface CurationItem {
  id: string
  title: string
  link: string
  summary: string | null
  publishedAt: string | null
  status: CurationItemStatus
  createdAt: string
  updatedAt: string
  agencyId: string
  sourceId: string
}

export interface CreateSourcePayload {
  url: string
  title?: string
}

export interface FetchSourceResult {
  source: Source
  fetched: number
  created: number
}

export interface NotionStatus {
  connected: boolean
  workspaceName: string | null
  connectedAt: string | null
}

export interface NotionDatabase {
  id: string
  title: string
}

export interface NotionConnectResponse {
  url: string
}
