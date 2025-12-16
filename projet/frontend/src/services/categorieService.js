import api from './api'

const categorieService = {
  getAllCategories: () => api.get('/api/categories'),
  
  getCategorieById: (id) => api.get(`/api/categories/${id}`),
  
  createCategorie: (categorieData) => api.post('/api/categories', categorieData),
  
  updateCategorie: (id, categorieData) => api.put(`/api/categories/${id}`, categorieData),
  
  deleteCategorie: (id) => api.delete(`/api/categories/${id}`)
}

export default categorieService
