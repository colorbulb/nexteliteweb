import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, userRole, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login')
      } else if (requiredRole && userRole?.role !== requiredRole && userRole?.role !== 'superadmin') {
        navigate('/')
      }
    }
  }, [user, userRole, loading, requiredRole, navigate])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  if (requiredRole && userRole?.role !== requiredRole && userRole?.role !== 'superadmin') {
    return null
  }

  return <>{children}</>
}

