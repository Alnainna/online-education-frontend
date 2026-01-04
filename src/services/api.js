import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/OnlineEducationPlatform/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

export default {
  getAllUsers() { return api.get('/users') },
  getUserById(id) { return api.get(`/users/${id}`) },
  createUser(user) { return api.post('/users', user) },
  updateUser(id, user) { return api.put(`/users/${id}`, user) },
  deleteUser(id) { return api.delete(`/users/${id}`) },
  healthCheck() { return api.get('/users/health') }
}
