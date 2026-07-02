import type { FetchError } from 'ofetch'

export const getApiErrorMessage = (error: unknown, fallback = 'Une erreur est survenue.') => {
  const data = (error as FetchError)?.data
  const message = data?.message
  if (Array.isArray(message)) return message.join(', ')
  if (typeof message === 'string') return message
  return fallback
}
