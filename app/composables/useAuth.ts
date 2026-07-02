import type {
  Agency,
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from '~/types/auth'

export const useAuth = () => {
  const api = useApi()
  const { accessToken, refreshToken } = useNuxtApp().$authTokens

  const user = useState<User | null>('auth:user', () => null)
  const agency = useState<Agency | null>('auth:agency', () => null)

  const isAuthenticated = computed(() => Boolean(accessToken.value))
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  const setSession = (tokens: AuthResponse) => {
    accessToken.value = tokens.accessToken
    refreshToken.value = tokens.refreshToken
  }

  const fetchMe = async () => {
    const [me, currentAgency] = await Promise.all([
      api<User>('/users/me'),
      api<Agency>('/agencies/me'),
    ])
    user.value = me
    agency.value = currentAgency
    return me
  }

  const login = async (payload: LoginPayload) => {
    setSession(await api<AuthResponse>('/auth/login', { method: 'POST', body: payload }))
    await fetchMe()
  }

  const register = async (payload: RegisterPayload) => {
    setSession(await api<AuthResponse>('/auth/register', { method: 'POST', body: payload }))
    await fetchMe()
  }

  const logout = async () => {
    accessToken.value = null
    refreshToken.value = null
    user.value = null
    agency.value = null
    await navigateTo('/login')
  }

  return {
    user,
    agency,
    isAuthenticated,
    isAdmin,
    fetchMe,
    login,
    register,
    logout,
  }
}
