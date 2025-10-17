import { ref } from 'vue'
import axiosClient from '@/api/axiosClient'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const user = ref(JSON.parse(localStorage.getItem('user')) || null)
const accessToken = ref(localStorage.getItem('accessToken') || null)
const refreshToken = ref(localStorage.getItem('refreshToken') || null)
const isAuthenticated = computed(() => !!user.value)

export function useAuth() {
  const router = useRouter()

  function setUser(userData) {
    user.value = userData
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      localStorage.removeItem('user')
    }
  }

  function setAccessToken(token) {
    accessToken.value = token
    if (token) {
      localStorage.setItem('accessToken', token)
    } else {
      localStorage.removeItem('accessToken')
    }
  }

  function setRefreshToken(token) {
    refreshToken.value = token
    if (token) {
      localStorage.setItem('refreshToken', token)
    } else {
      localStorage.removeItem('refreshToken')
    }
  }

  function clearAuth() {
    setUser(null)
    setAccessToken(null)
    setRefreshToken(null)
    localStorage.removeItem('user')
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  function logout() {
    clearAuth()
    axiosClient.post('/auth/logout')
    router.push({ name: 'login' })
  }

  async function login(payload) {
    console.log('Execution du login dans le composable useAuth')
    const res = await axiosClient.post('/auth/login', { ...payload })
    console.log({ accessToken: res.data.accessToken })

    setAccessToken(res.data.accessToken)
    setRefreshToken(res.data.refreshToken)
    setUser(res.data.user) 
    return res.data
  }

  function register() {}

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    setUser,
    setAccessToken,
    setRefreshToken,
    logout,
    login,
    register,
  }
}
