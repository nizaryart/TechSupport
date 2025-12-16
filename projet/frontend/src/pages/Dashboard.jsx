import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ticketService from '../services/ticketService'

function Dashboard() {
  const { user, isTechnicien, isClient } = useAuth()
  const [stats, setStats] = useState(null)
  const [recentTickets, setRecentTickets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      if (isTechnicien()) {
        const [statsRes, ticketsRes] = await Promise.all([
          ticketService.getStatistics(),
          ticketService.getAllTickets()
        ])
        setStats(statsRes.data)
        setRecentTickets(ticketsRes.data.slice(0, 5))
      } else {
        const ticketsRes = await ticketService.getMyTickets()
        setRecentTickets(ticketsRes.data.slice(0, 5))
        setStats({
          total: ticketsRes.data.length,
          ouverts: ticketsRes.data.filter(t => t.statut === 'OUVERT').length,
          enCours: ticketsRes.data.filter(t => t.statut === 'EN_COURS').length,
          resolus: ticketsRes.data.filter(t => t.statut === 'RESOLU').length
        })
      }
    } catch (error) {
      console.error('Erreur chargement dashboard:', error)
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

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border" role="status"></div>
      </div>
    )
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-speedometer2 me-2"></i>
          Tableau de bord
        </h2>
        <Link to="/tickets/new" className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Nouveau Ticket
        </Link>
      </div>

      {/* Statistiques */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card stat-card h-100">
            <div className="card-body d-flex align-items-center">
              <div className="stat-icon bg-primary bg-opacity-10 text-primary me-3">
                <i className="bi bi-ticket-detailed fs-4"></i>
              </div>
              <div>
                <h3 className="mb-0">{stats?.total || 0}</h3>
                <small className="text-muted">Total Tickets</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card h-100">
            <div className="card-body d-flex align-items-center">
              <div className="stat-icon bg-info bg-opacity-10 text-info me-3">
                <i className="bi bi-inbox fs-4"></i>
              </div>
              <div>
                <h3 className="mb-0">{stats?.ouverts || 0}</h3>
                <small className="text-muted">Ouverts</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card h-100">
            <div className="card-body d-flex align-items-center">
              <div className="stat-icon bg-warning bg-opacity-10 text-warning me-3">
                <i className="bi bi-hourglass-split fs-4"></i>
              </div>
              <div>
                <h3 className="mb-0">{stats?.enCours || 0}</h3>
                <small className="text-muted">En cours</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card h-100">
            <div className="card-body d-flex align-items-center">
              <div className="stat-icon bg-success bg-opacity-10 text-success me-3">
                <i className="bi bi-check-circle fs-4"></i>
              </div>
              <div>
                <h3 className="mb-0">{stats?.resolus || 0}</h3>
                <small className="text-muted">Résolus</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets récents */}
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <i className="bi bi-clock-history me-2"></i>
            Tickets récents
          </h5>
          <Link to="/tickets" className="btn btn-sm btn-outline-primary">
            Voir tous
          </Link>
        </div>
        <div className="card-body p-0">
          {recentTickets.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox display-4"></i>
              <p className="mt-2">Aucun ticket</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Titre</th>
                    <th>Catégorie</th>
                    <th>Priorité</th>
                    <th>Statut</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTickets.map(ticket => (
                    <tr key={ticket.id}>
                      <td>
                        <Link to={`/tickets/${ticket.id}`}>#{ticket.id}</Link>
                      </td>
                      <td>
                        <Link to={`/tickets/${ticket.id}`} className="text-decoration-none">
                          {ticket.titre}
                        </Link>
                      </td>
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
                      <td>{new Date(ticket.dateCreation).toLocaleDateString('fr-FR')}</td>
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

export default Dashboard
