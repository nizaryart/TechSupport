import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout, isAdmin, isTechnicien } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path ? 'active' : ''

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/dashboard">
          <i className="bi bi-headset me-2"></i>
          TechSupport
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/dashboard')}`} to="/dashboard">
                <i className="bi bi-speedometer2 me-1"></i> Dashboard
              </Link>
            </li>
            
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/tickets')}`} to="/tickets">
                <i className="bi bi-ticket-detailed me-1"></i> Tickets
              </Link>
            </li>
            
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/tickets/new')}`} to="/tickets/new">
                <i className="bi bi-plus-circle me-1"></i> Nouveau Ticket
              </Link>
            </li>
            
            {isAdmin() && (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive('/users')}`} to="/users">
                    <i className="bi bi-people me-1"></i> Utilisateurs
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive('/categories')}`} to="/categories">
                    <i className="bi bi-tags me-1"></i> Catégories
                  </Link>
                </li>
              </>
            )}
          </ul>
          
          <ul className="navbar-nav">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                <i className="bi bi-person-circle me-1"></i>
                {user?.username}
                <span className="badge bg-primary ms-2">{user?.role}</span>
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><span className="dropdown-item-text text-muted">{user?.email}</span></li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>Déconnexion
                  </button>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
