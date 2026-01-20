import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  BarChart2, 
  TrendingUp, 
  Lightbulb, 
  Database,
  Activity 
} from 'lucide-react'

const Sidebar = () => {
  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/descriptive', icon: BarChart2, label: 'Descriptive Analysis' },
    { to: '/diagnostic', icon: Activity, label: 'Diagnostic Analysis' },
    { to: '/predictive', icon: TrendingUp, label: 'Predictive Analysis' },
    { to: '/prescriptive', icon: Lightbulb, label: 'Prescriptive Analysis' },
    { to: '/explorer', icon: Database, label: 'Data Explorer' },
  ]

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen">
      <nav className="p-4 space-y-2">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
