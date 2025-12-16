import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ticketService from '../services/ticketService'
import commentaireService from '../services/commentaireService'
import userService from '../services/userService'

function TicketDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isTechnicien, isAdmin } = useAuth()
  
  const [ticket, setTicket] = useState(null)
  const [commentaires, setCommentaires] = useState([])
  const [techniciens, setTechniciens] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    try {
      const [ticketRes, commentsRes] = await Promise.all([
        ticketService.getTicketById(id),
        commentaireService.getCommentaires(id)
      ])
      setTicket(ticketRes.data)
      setCommentaires(commentsRes.data)

      if (isTechnicien()) {
        const techRes = await userService.getTechniciens()
        setTechniciens(techRes.data)
      }
    } catch (error) {
      console.error('Erreur:', error)
      navigate('/tickets')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (newStatus) => {
    try {
      const response = await ticketService.changeStatus(id, newStatus)
      setTicket(response.data)
    } catch (error) {
      alert('Erreur lors du changement de statut')
    }
  }

  const handleTakeTicket = async () => {
    try {
      const response = await ticketService.takeTicket(id)
      setTicket(response.data)
    } catch (error) {
      alert('Erreur lors de la prise en charge')
    }
  }

  const handleAssign = async (techId) => {
    try {
      const response = await ticketService.assignTicket(id, techId)
      setTicket(response.data)
    } catch (error) {
      alert('Erreur lors de l\'assignation')
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    try {
      await commentaireService.createCommentaire(id, newComment)
      setNewComment('')
      const commentsRes = await commentaireService.getCommentaires(id)
      setCommentaires(commentsRes.data)
    } catch (error) {
      alert('Erreur lors de l\'ajout du commentaire')
    }
  }

  const getStatutBadge = (statut) => {
    const classes = {
      'OUVERT': 'badge-ouvert', 'EN_COURS': 'badge-en_cours',
      'EN_ATTENTE': 'badge-en_attente', 'RESOLU': 'badge-resolu', 'CLOTURE': 'badge-cloture'
    }
    return `badge fs-6 ${classes[statut] || 'bg-secondary'}`
  }

  const getPrioriteBadge = (priorite) => {
    const classes = {
      'URGENTE': 'badge-urgente', 'HAUTE': 'badge-haute',
      'MOYENNE': 'badge-moyenne', 'BASSE': 'badge-basse'
    }
    return `badge fs-6 ${classes[priorite] || 'bg-secondary'}`
  }

  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border"></div></div>
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        {/* Ticket Info */}
        <div className="col-lg-8">
          <div className="card mb-4">
            <div className="ticket-header">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h4 className="mb-2">#{ticket.id} - {ticket.titre}</h4>
                  <div className="d-flex gap-2">
                    <span className={getStatutBadge(ticket.statut)}>{ticket.statut.replace('_', ' ')}</span>
                    <span className={getPrioriteBadge(ticket.priorite)}>{ticket.priorite}</span>
                  </div>
                </div>
                <button className="btn btn-light btn-sm" onClick={() => navigate('/tickets')}>
                  <i className="bi bi-arrow-left"></i> Retour
                </button>
              </div>
            </div>
            <div className="card-body">
              <h6>Description</h6>
              <p className="bg-light p-3 rounded">{ticket.description}</p>

              <div className="row text-muted small">
                <div className="col-md-4">
                  <strong>Client:</strong> {ticket.clientUsername}
                </div>
                <div className="col-md-4">
                  <strong>Catégorie:</strong> {ticket.categorieNom || '-'}
                </div>
                <div className="col-md-4">
                  <strong>Créé le:</strong> {new Date(ticket.dateCreation).toLocaleString('fr-FR')}
                </div>
              </div>
            </div>
          </div>

          {/* Commentaires */}
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0"><i className="bi bi-chat-dots me-2"></i>Commentaires ({commentaires.length})</h5>
            </div>
            <div className="card-body">
              {commentaires.length === 0 ? (
                <p className="text-muted text-center">Aucun commentaire</p>
              ) : (
                commentaires.map(comment => (
                  <div key={comment.id} className={`card comment-card ${comment.auteurId === user.userId ? 'own-comment' : ''}`}>
                    <div className="card-body py-2">
                      <div className="d-flex justify-content-between">
                        <strong>{comment.auteurUsername}</strong>
                        <small className="text-muted">
                          {new Date(comment.dateCreation).toLocaleString('fr-FR')}
                        </small>
                      </div>
                      <p className="mb-0 mt-1">{comment.contenu}</p>
                    </div>
                  </div>
                ))
              )}

              <form onSubmit={handleAddComment} className="mt-3">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ajouter un commentaire..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary">
                    <i className="bi bi-send"></i>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0"><i className="bi bi-gear me-2"></i>Actions</h5>
            </div>
            <div className="card-body">
              {/* Technicien assigné */}
              <div className="mb-3">
                <label className="form-label fw-bold">Technicien assigné</label>
                <p>{ticket.technicienUsername || <em className="text-muted">Non assigné</em>}</p>
              </div>

              {/* Actions technicien */}
              {isTechnicien() && !ticket.technicienId && (
                <button className="btn btn-success w-100 mb-3" onClick={handleTakeTicket}>
                  <i className="bi bi-hand-index me-2"></i>Prendre en charge
                </button>
              )}

              {isAdmin() && (
                <div className="mb-3">
                  <label className="form-label fw-bold">Assigner à</label>
                  <select
                    className="form-select"
                    value={ticket.technicienId || ''}
                    onChange={(e) => handleAssign(e.target.value)}
                  >
                    <option value="">-- Sélectionner --</option>
                    {techniciens.map(tech => (
                      <option key={tech.id} value={tech.id}>{tech.username}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Changer statut */}
              {isTechnicien() && (
                <div className="mb-3">
                  <label className="form-label fw-bold">Changer le statut</label>
                  <div className="d-grid gap-2">
                    {['OUVERT', 'EN_COURS', 'EN_ATTENTE', 'RESOLU', 'CLOTURE'].map(statut => (
                      <button
                        key={statut}
                        className={`btn btn-sm ${ticket.statut === statut ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => handleStatusChange(statut)}
                        disabled={ticket.statut === statut}
                      >
                        {statut.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Client: clôturer si résolu */}
              {user.userId === ticket.clientId && ticket.statut === 'RESOLU' && (
                <button
                  className="btn btn-success w-100"
                  onClick={() => handleStatusChange('CLOTURE')}
                >
                  <i className="bi bi-check-circle me-2"></i>Confirmer la résolution
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TicketDetail
