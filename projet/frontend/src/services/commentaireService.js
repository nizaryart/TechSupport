import api from './api'

const commentaireService = {
  getCommentaires: (ticketId) => 
    api.get(`/api/tickets/${ticketId}/commentaires`),
  
  createCommentaire: (ticketId, contenu) => 
    api.post(`/api/tickets/${ticketId}/commentaires`, { contenu }),
  
  deleteCommentaire: (ticketId, commentaireId) => 
    api.delete(`/api/tickets/${ticketId}/commentaires/${commentaireId}`)
}

export default commentaireService
