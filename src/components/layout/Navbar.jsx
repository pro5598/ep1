import { Link } from 'react-router-dom'
import { BarChart3, Menu } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <BarChart3 className="h-8 w-8 text-primary-600" />
            <Link to="/" className="ml-2 text-xl font-bold text-gray-900">
              Nepal Jobs Dashboard
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Career Analytics 2026</span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
