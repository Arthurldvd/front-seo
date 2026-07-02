import type { ContentType } from '~/types/content'

export const styleInstruction: Partial<Record<ContentType, string>> = {
  LINKEDIN_POST:
    "Réécris ce contenu comme un vrai post LinkedIn actuel : accroche percutante en première ligne, phrases courtes, une idée par ligne, sauts de ligne fréquents, emojis pour rythmer (✅ 👉 💡 🔥), listes à puces avec emojis, ton professionnel mais direct et conversationnel, question d'engagement en fin de post, 3 à 5 hashtags pertinents. N'utilise jamais de markdown (gras avec **, titres avec #) car LinkedIn ne l'affiche pas.",
}

export const stripMarkdown = (content: string) =>
  content
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
