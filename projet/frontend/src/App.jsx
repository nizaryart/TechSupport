import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import TicketList from './pages/TicketList'
import TicketDetail from './pages/TicketDetail'
import TicketCreate from './pages/TicketCreate'
import UserList from './pages/UserList'
import CategorieList from './pages/CategorieList'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  
  if (loading) {
    return <div className="d-flex justify-content-center mt-5">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Chargement...</span>
      </div>
    </div>
  }
  
  return user ? children : <Navigate to="/login" />
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth()
  
  if (loading) return null
  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/dashboard" />
  }
  return children
}

function App() {
  const { user } = useAuth()

  return (
    <Router>
      <div className="min-vh-100 bg-light">
        {user && <Navbar />}
        <div className={user ? "container-fluid" : ""}>
          <Routes>
            <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
            <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
            
            <Route path="/dashboard" element={
              <PrivateRoute><Dashboard /></PrivateRoute>
            } />
            
            <Route path="/tickets" element={
              <PrivateRoute><TicketList /></PrivateRoute>
            } />
            
            <Route path="/tickets/new" element={
              <PrivateRoute><TicketCreate /></PrivateRoute>
            } />
            
            <Route path="/tickets/:id" element={
              <PrivateRoute><TicketDetail /></PrivateRoute>
            } />
            
            <Route path="/users" element={
              <AdminRoute><UserList /></AdminRoute>
            } />
            
            <Route path="/categories" element={
              <AdminRoute><CategorieList /></AdminRoute>
            } />
            
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
