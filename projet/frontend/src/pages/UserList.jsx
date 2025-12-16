import { useState, useEffect } from 'react'
import userService from '../services/userService'

function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editUser, setEditUser] = useState(null)
  const [formData, setFormData] = useState({
    username: '', email: '', password: '', nom: '', prenom: '', telephone: ''
  })
  const [selectedRole, setSelectedRole] = useState('CLIENT')

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      const response = await userService.getAllUsers()
      setUsers(response.data)
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editUser) {
        await userService.updateUser(editUser.id, formData)
      } else {
        await userService.createUser(formData, selectedRole)
      }
      setShowModal(false)
      resetForm()
      loadUsers()
    } catch (error) {
      alert(error.response?.data?.message || 'Erreur')
    }
  }

  const handleToggleActive = async (user) => {
    try {
      if (user.actif) {
        await userService.deactivateUser(user.id)
      } else {
        await userService.activateUser(user.id)
      }
      loadUsers()
    } catch (error) {
      alert('Erreur')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cet utilisateur ?')) return
    try {
      await userService.deleteUser(id)
      loadUsers()
    } catch (error) {
      alert('Erreur')
    }
  }

  const openEditModal = (user) => {
    setEditUser(user)
    setFormData({
      username: user.username,
      email: user.email,
      password: '',
      nom: user.nom || '',
      prenom: user.prenom || '',
      telephone: user.telephone || ''
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setEditUser(null)
    setFormData({ username: '', email: '', password: '', nom: '', prenom: '', telephone: '' })
    setSelectedRole('CLIENT')
  }

  const getRoleBadge = (role) => {
    const colors = { 'ADMIN': 'danger', 'TECHNICIEN': 'primary', 'CLIENT': 'secondary' }
    return `badge bg-${colors[role] || 'secondary'}`
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2><i className="bi bi-people me-2"></i>Gestion des Utilisateurs</h2>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true) }}>
          <i className="bi bi-plus-circle me-2"></i>Nouveau
        </button>
      </div>

      <div className="card">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5"><div className="spinner-border"></div></div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Rôle</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td><strong>{user.username}</strong></td>
                      <td>{user.prenom} {user.nom}</td>
                      <td>{user.email}</td>
                      <td><span className={getRoleBadge(user.role)}>{user.role}</span></td>
                      <td>
                        <span className={`badge ${user.actif ? 'bg-success' : 'bg-danger'}`}>
                          {user.actif ? 'Actif' : 'Inactif'}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-outline-primary" onClick={() => openEditModal(user)}>
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className={`btn ${user.actif ? 'btn-outline-warning' : 'btn-outline-success'}`}
                            onClick={() => handleToggleActive(user)}
                          >
                            <i className={`bi bi-${user.actif ? 'pause' : 'play'}`}></i>
                          </button>
                          <button className="btn btn-outline-danger" onClick={() => handleDelete(user.id)}>
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editUser ? 'Modifier' : 'Nouveau'} Utilisateur</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row mb-3">
                    <div className="col-6">
                      <label className="form-label">Prénom</label>
                      <input type="text" className="form-control" value={formData.prenom}
                        onChange={(e) => setFormData({...formData, prenom: e.target.value})} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Nom</label>
                      <input type="text" className="form-control" value={formData.nom}
                        onChange={(e) => setFormData({...formData, nom: e.target.value})} />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Username *</label>
                    <input type="text" className="form-control" value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      required disabled={!!editUser} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email *</label>
                    <input type="email" className="form-control" value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                  </div>
                  {!editUser && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Mot de passe *</label>
                        <input type="password" className="form-control" value={formData.password}
                          onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Rôle</label>
                        <select className="form-select" value={selectedRole}
                          onChange={(e) => setSelectedRole(e.target.value)}>
                          <option value="CLIENT">Client</option>
                          <option value="TECHNICIEN">Technicien</option>
                          <option value="ADMIN">Admin</option>
                        </select>
                      </div>
                    </>
                  )}
                  <div className="mb-3">
                    <label className="form-label">Téléphone</label>
                    <input type="tel" className="form-control" value={formData.telephone}
                      onChange={(e) => setFormData({...formData, telephone: e.target.value})} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
                  <button type="submit" className="btn btn-primary">
                    {editUser ? 'Modifier' : 'Créer'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserList
