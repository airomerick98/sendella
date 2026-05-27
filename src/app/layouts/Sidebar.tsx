import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RiMenuFoldLine, RiMenuUnfoldLine, RiTeamLine, RiCalendarLine, RiCalendarCheckLine, RiLogoutBoxRLine } from 'react-icons/ri'
import { NavItem } from './NavItem'
import { useAuthStore } from '@/core/store/authStore'
import { toast } from '@/core/utils/toast'
import type { IconType } from 'react-icons'

interface NavItemConfig {
  to: string
  label: string
  icon: IconType
}

const NAV_ITEMS: NavItemConfig[] = [
  { to: '/users', label: 'Usuarios', icon: RiTeamLine },
  { to: '/agenda', label: 'Agenda', icon: RiCalendarCheckLine },
  { to: '/book', label: 'Agendar cita', icon: RiCalendarLine },
]

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.info('Sesión cerrada correctamente.')
    navigate('/')
  }

  return (
    <aside
      className={`flex shrink-0 flex-col border-r border-gray-100 bg-white transition-all duration-300 ${
        collapsed ? 'w-14' : 'w-56'
      }`}
    >
      {/* Logo + toggle */}
      <div className={`flex items-center py-5 ${collapsed ? 'justify-center px-0' : 'justify-between px-4'}`}>
        {!collapsed && (
          <div>
            <h1 className="text-lg font-bold tracking-tight">SANBELLA</h1>
            <p className="text-xs text-gray-400">Panel de administración</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
        >
          {collapsed
            ? <RiMenuUnfoldLine size={20} />
            : <RiMenuFoldLine size={20} />
          }
        </button>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1 px-2">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.to} {...item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Logout */}
      <div className="p-2">
        <button
          type="button"
          onClick={handleLogout}
          title={collapsed ? 'Salir' : undefined}
          className={`flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <RiLogoutBoxRLine size={18} className="shrink-0" />
          {!collapsed && <span>Salir</span>}
        </button>
      </div>
    </aside>
  )
}
