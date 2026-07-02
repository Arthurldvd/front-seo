export type Role = 'ADMIN' | 'EDITOR'

export interface User {
  id: string
  email: string
  firstName: string | null
  lastName: string | null
  role: Role
  isActive: boolean
  createdAt: string
  updatedAt: string
  agencyId: string
}

export interface Agency {
  id: string
  name: string
  slug: string
  themes: string[]
  createdAt: string
  updatedAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface AuthResponse extends AuthTokens {
  user: Pick<User, 'id' | 'email' | 'role' | 'agencyId'>
}

export interface RegisterPayload {
  email: string
  password: string
  agencyName: string
  firstName?: string
  lastName?: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface UpdateProfilePayload {
  firstName?: string
  lastName?: string
  currentPassword?: string
  newPassword?: string
}

export interface CreateMemberPayload {
  email: string
  firstName?: string
  lastName?: string
  role?: Role
}

export interface UpdateMemberPayload {
  role?: Role
  isActive?: boolean
}
