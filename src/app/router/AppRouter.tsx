import { useRoutes } from 'react-router-dom'
import { PublicRoute } from './PublicRoute'
import { ProtectedRoute } from './ProtectedRoute'
import { DashboardLayout } from '@/app/layouts/DashboardLayout'
import { LoginPage } from '@/views/auth/pages/LoginPage'
import { ForgotPasswordPage } from '@/views/auth/pages/ForgotPasswordPage'
import { ChangePasswordPage } from '@/views/auth/pages/ChangePasswordPage'
import { UsersPage } from '@/views/main/pages/UsersPage'
import { CreateUser } from '@/views/main/pages/CreateUser'
import { EditUser } from '@/views/main/pages/EditUser'
import { RegisterAppointment } from '@/views/appointment/pages/RegisterAppointment'
import { AgendaPage } from '@/views/agenda/pages/AgendaPage'

export const AppRouter = () => {
  return useRoutes([
    // Solo accesibles sin sesión — si hay token redirige a /users
    {
      element: <PublicRoute />,
      children: [
        { path: '/', element: <LoginPage /> },
        { path: '/forgot-password', element: <ForgotPasswordPage /> },
      ],
    },

    // Requieren sesión activa — con sidebar
    {
      element: <ProtectedRoute />,
      children: [
        {
          element: <DashboardLayout />,
          children: [
            { path: '/users', element: <UsersPage /> },
            { path: '/create-user', element: <CreateUser /> },
            { path: '/edit-user/:id', element: <EditUser /> },
            { path: '/agenda', element: <AgendaPage /> },
          ],
        },
      ],
    },

    // Accesible para todos (usuarios con sesión e invitados)
    { path: '/book', element: <RegisterAppointment /> },
    { path: '/change-password', element: <ChangePasswordPage /> },
  ])
}
