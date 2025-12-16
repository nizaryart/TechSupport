import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ticketService from '../services/ticketService'

function TicketList() {
  const { isTechnicien } = useAuth()
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadTickets()
  }, [filter])

  const loadTickets = async () => {
    setLoading(true)
    try {
      let response
      if (isTechnicien()) {
        switch (filter) {
          case 'assigned':
            response = await ticketService.getAssignedTickets()
            break
          case 'unassigned':
            response = await ticketService.getUnassignedTickets()
            break
          default:
            response = await ticketService.getAllTickets()
        }
      } else {
        response = await ticketService.getMyTickets()
      }
      setTickets(response.data)
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatutBadge = (statut) => {
    const classes = {
      'OUVERT': 'badge-ouvert',
      'EN_COURS': 'badge-en_cours',
      'EN_ATTENTE': 'badge-en_attente',
      'RESOLU': 'badge-resolu',
      'CLOTURE': 'badge-cloture'
    }
    return `badge ${classes[statut] || 'bg-secondary'}`
  }

  const getPrioriteBadge = (priorite) => {
    const classes = {
      'URGENTE': 'badge-urgente',
      'HAUTE': 'badge-haute',
      'MOYENNE': 'badge-moyenne',
      'BASSE': 'badge-basse'
    }
    return `badge ${classes[priorite] || 'bg-secondary'}`
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-ticket-detailed me-2"></i>
          {isTechnicien() ? 'Tous les Tickets' : 'Mes Tickets'}
        </h2>
        <Link to="/tickets/new" className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Nouveau Ticket
        </Link>
      </div>

      {isTechnicien() && (
        <div className="btn-group mb-4">
          <button
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('all')}
          >
            Tous
          </button>
          <button
            className={`btn ${filter === 'assigned' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('assigned')}
          >
            Mes assignés
          </button>
          <button
            className={`btn ${filter === 'unassigned' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('unassigned')}
          >
            Non assignés
          </button>
        </div>
      )}

      <div className="card">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border"></div>
            </div>
          ) : tickets.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox display-4"></i>
              <p className="mt-2">Aucun ticket trouvé</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Titre</th>
                    <th>Client</th>
                    <th>Catégorie</th>
                    <th>Priorité</th>
                    <th>Statut</th>
                    <th>Technicien</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map(ticket => (
                    <tr key={ticket.id}>
                      <td><strong>#{ticket.id}</strong></td>
                      <td>
                        <Link to={`/tickets/${ticket.id}`} className="text-decoration-none">
                          {ticket.titre.length > 40 
                            ? ticket.titre.substring(0, 40) + '...' 
                            : ticket.titre}
                        </Link>
                      </td>
                      <td>{ticket.clientUsername}</td>
                      <td>{ticket.categorieNom || '-'}</td>
                      <td>
                        <span className={getPrioriteBadge(ticket.priorite)}>
                          {ticket.priorite}
                        </span>
                      </td>
                      <td>
                        <span className={getStatutBadge(ticket.statut)}>
                          {ticket.statut.replace('_', ' ')}
                        </span>
                      </td>
                      <td>{ticket.technicienUsername || <em className="text-muted">Non assigné</em>}</td>
                      <td>{new Date(ticket.dateCreation).toLocaleDateString('fr-FR')}</td>
                      <td>
                        <Link to={`/tickets/${ticket.id}`} className="btn btn-sm btn-outline-primary">
                          <i className="bi bi-eye"></i>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TicketList
