import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { setNavigate } from '@/core/utils/navigation'

// Debe estar dentro de BrowserRouter para poder usar useNavigate.
// Captura la función navigate de React Router y la expone fuera del árbol React.
export const NavigationProvider = () => {
  const navigate = useNavigate()

  useEffect(() => {
    setNavigate(navigate)
  }, [navigate])

  return null
}
