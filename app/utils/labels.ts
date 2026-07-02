import type { ArticleStatus, ContentType, IdeaStatus, Language } from '~/types/content'
import type { CurationItemStatus } from '~/types/curation'

type BadgeColor = 'primary' | 'success' | 'warning' | 'error' | 'neutral' | 'info'

export const contentTypeLabel: Record<ContentType, string> = {
  BLOG_ARTICLE: 'Article de blog',
  LINKEDIN_POST: 'Post LinkedIn',
  FACEBOOK_POST: 'Post Facebook',
}

export const contentTypeIcon: Record<ContentType, string> = {
  BLOG_ARTICLE: 'i-lucide-file-text',
  LINKEDIN_POST: 'i-lucide-linkedin',
  FACEBOOK_POST: 'i-lucide-facebook',
}

export const languageLabel: Record<Language, string> = {
  FR: 'Français',
  EN: 'Anglais',
}

export const articleStatusLabel: Record<ArticleStatus, string> = {
  DRAFT: 'Brouillon',
  PUBLISHED: 'Publié',
  ARCHIVED: 'Archivé',
}

export const articleStatusColor: Record<ArticleStatus, BadgeColor> = {
  DRAFT: 'neutral',
  PUBLISHED: 'success',
  ARCHIVED: 'warning',
}

export const ideaStatusLabel: Record<IdeaStatus, string> = {
  PROPOSED: 'Proposée',
  KEPT: 'Retenue',
  DISCARDED: 'Écartée',
}

export const ideaStatusColor: Record<IdeaStatus, BadgeColor> = {
  PROPOSED: 'info',
  KEPT: 'success',
  DISCARDED: 'neutral',
}

export const itemStatusLabel: Record<CurationItemStatus, string> = {
  NEW: 'Nouveau',
  KEPT: 'Retenu',
  DISCARDED: 'Écarté',
}

export const itemStatusColor: Record<CurationItemStatus, BadgeColor> = {
  NEW: 'info',
  KEPT: 'success',
  DISCARDED: 'neutral',
}

export const seoScoreColor = (score: number): BadgeColor => {
  if (score >= 80) return 'success'
  if (score >= 50) return 'warning'
  return 'error'
}

export const formatDate = (value: string | null) => {
  if (!value) return '—'
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(new Date(value))
}

export const formatDateTime = (value: string | null) => {
  if (!value) return '—'
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(value),
  )
}
