import api from './api'

const userService = {
  getAllUsers: () => api.get('/api/users'),
  
  getUserById: (id) => api.get(`/api/users/${id}`),
  
  getTechniciens: () => api.get('/api/users/techniciens'),
  
  getUsersByRole: (role) => api.get(`/api/users/role/${role}`),
  
  createUser: (userData, role = 'CLIENT') => 
    api.post(`/api/users?role=${role}`, userData),
  
  updateUser: (id, userData) => api.put(`/api/users/${id}`, userData),
  
  deleteUser: (id) => api.delete(`/api/users/${id}`),
  
  activateUser: (id) => api.put(`/api/users/${id}/activate`),
  
  deactivateUser: (id) => api.put(`/api/users/${id}/deactivate`)
}

export default userService
