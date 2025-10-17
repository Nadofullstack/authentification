import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const axiosClient = axios.create({
  baseURL: baseURL,
  withCredentials: true,
})

axiosClient.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const accessToken = localStorage.getItem('accessToken')
    if (error.response.status === 401 && !accessToken) {
      try {
        const res = await axiosClient.post('/auth/refresh')
        localStorage.setItem('accessToken', res.data.accessToken)
        return axiosClient(error.config)
      } catch (error) {}
    }
  },
)
export default axiosClient
