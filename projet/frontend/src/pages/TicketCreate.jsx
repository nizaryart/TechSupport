import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ticketService from '../services/ticketService'
import categorieService from '../services/categorieService'

function TicketCreate() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    priorite: 'MOYENNE',
    categorieId: ''
  })

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      const response = await categorieService.getAllCategories()
      setCategories(response.data)
    } catch (error) {
      console.error('Erreur chargement catégories:', error)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const dataToSend = {
        ...formData,
        categorieId: formData.categorieId ? parseInt(formData.categorieId) : null
      }
      const response = await ticketService.createTicket(dataToSend)
      navigate(`/tickets/${response.data.id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">
                <i className="bi bi-plus-circle me-2"></i>
                Créer un nouveau ticket
              </h4>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Titre *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="titre"
                    value={formData.titre}
                    onChange={handleChange}
                    placeholder="Décrivez brièvement votre problème"
                    required
                  />
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Catégorie</label>
                    <select
                      className="form-select"
                      name="categorieId"
                      value={formData.categorieId}
                      onChange={handleChange}
                    >
                      <option value="">-- Sélectionner --</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.nom}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Priorité</label>
                    <select
                      className="form-select"
                      name="priorite"
                      value={formData.priorite}
                      onChange={handleChange}
                    >
                      <option value="BASSE">Basse</option>
                      <option value="MOYENNE">Moyenne</option>
                      <option value="HAUTE">Haute</option>
                      <option value="URGENTE">Urgente</option>
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Décrivez votre problème en détail..."
                    required
                  />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-2"></span>Création...</>
                    ) : (
                      <><i className="bi bi-check-lg me-2"></i>Créer le ticket</>
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate('/tickets')}
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TicketCreate
