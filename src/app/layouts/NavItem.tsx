import { NavLink } from 'react-router-dom'
import type { IconType } from 'react-icons'

interface Props {
  to: string
  label: string
  icon: IconType
  collapsed: boolean
}

export const NavItem = ({ to, label, icon: Icon, collapsed }: Props) => {
  return (
    <NavLink
      to={to}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium transition-colors ${
          collapsed ? 'justify-center' : ''
        } ${
          isActive
            ? 'bg-black text-white'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`
      }
    >
      <Icon size={18} className="shrink-0" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  )
}
