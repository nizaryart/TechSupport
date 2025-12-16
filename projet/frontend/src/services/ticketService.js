import api from './api'

const ticketService = {
  getAllTickets: () => api.get('/api/tickets'),
  
  getMyTickets: () => api.get('/api/tickets/mes-tickets'),
  
  getAssignedTickets: () => api.get('/api/tickets/assignes'),
  
  getUnassignedTickets: () => api.get('/api/tickets/non-assignes'),
  
  getTicketById: (id) => api.get(`/api/tickets/${id}`),
  
  createTicket: (ticketData) => api.post('/api/tickets', ticketData),
  
  updateTicket: (id, ticketData) => api.put(`/api/tickets/${id}`, ticketData),
  
  deleteTicket: (id) => api.delete(`/api/tickets/${id}`),
  
  assignTicket: (ticketId, technicienId) => 
    api.put(`/api/tickets/${ticketId}/assigner/${technicienId}`),
  
  takeTicket: (ticketId) => api.put(`/api/tickets/${ticketId}/prendre`),
  
  changeStatus: (ticketId, statut) => 
    api.put(`/api/tickets/${ticketId}/statut/${statut}`),
  
  getStatistics: () => api.get('/api/tickets/statistiques'),
  
  getMyStatistics: () => api.get('/api/tickets/mes-statistiques'),
  
  searchTickets: (keyword) => api.get(`/api/tickets/search?keyword=${keyword}`)
}

export default ticketService
