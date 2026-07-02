export type ContentType = 'BLOG_ARTICLE' | 'LINKEDIN_POST' | 'FACEBOOK_POST'
export type Language = 'FR' | 'EN'
export type ArticleStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
export type IdeaStatus = 'PROPOSED' | 'KEPT' | 'DISCARDED'

export interface Article {
  id: string
  title: string
  topic: string
  keywords: string[]
  contentType: ContentType
  language: Language
  status: ArticleStatus
  content: string
  model: string
  seoScore: number
  seoTips: string[]
  createdAt: string
  updatedAt: string
  agencyId: string
  authorId: string
}

export interface GenerateArticlePayload {
  topic: string
  contentType?: ContentType
  language?: Language
  keywords?: string[]
}

export interface UpdateArticlePayload {
  title?: string
  content?: string
  status?: ArticleStatus
}

export interface RegenerateArticlePayload {
  instruction?: string
}

export interface Idea {
  id: string
  title: string
  angle: string
  keywords: string[]
  status: IdeaStatus
  model: string
  createdAt: string
  updatedAt: string
  agencyId: string
  authorId: string
}

export interface GenerateIdeasPayload {
  count?: number
  language?: Language
}
