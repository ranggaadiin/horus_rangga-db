import { create } from 'zustand'
import api from '../services/Api'

const useAuthStore = create((set, get) => ({

  // State
  token: localStorage.getItem('token') || null,
  user:  JSON.parse(localStorage.getItem('user') || 'null'),

  // Getter 
  // Cek apakah user sedang login (ada token-nya)
  isLoggedIn: () => !!get().token,

  // Actions

  // Login: kirim ke API, simpan token + user ke state & localStorage
  login: async (username, password) => {
    const res = await api.post('/users/login', { username, password })
    const { token, user } = res.data

    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    set({ token, user })
  },

  // Logout: bersihkan semua data auth
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({ token: null, user: null })
  },
}))

export default useAuthStore