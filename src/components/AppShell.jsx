import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Search, Users, FileText, HeadphonesIcon, BarChart3, Menu, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigation = [
  { name: 'Home', href: '/', icon: Heart },
  { name: 'Find Pets', href: '/pets', icon: Search },
  { name: 'Applications', href: '/applications', icon: FileText },
  { name: 'Volunteers', href: '/volunteers', icon: Users },
  { name: 'Support', href: '/support', icon: HeadphonesIcon },
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
]

export default function AppShell({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { state, actions } = useApp()

  const toggleView = () => {
    const newView = state.currentView === 'adopter' ? 'shelter' : 'adopter'
    actions.setView(newView)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <Heart className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-text-primary">PawfectMatch AI</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-primary bg-primary/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* View Toggle & Mobile Menu Button */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleView}
                className="btn-secondary text-sm"
              >
                {state.currentView === 'adopter' ? 'Shelter View' : 'Adopter View'}
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium ${
                      isActive
                        ? 'text-primary bg-primary/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-lg font-semibold text-text-primary">PawfectMatch AI</span>
              </div>
              <p className="text-text-secondary">
                Smarter pet adoptions powered by AI. Connecting the right pets with the right families.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-4">For Adopters</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><Link to="/pets" className="hover:text-text-primary">Find Pets</Link></li>
                <li><Link to="/support" className="hover:text-text-primary">Adoption Support</Link></li>
                <li><Link to="/applications" className="hover:text-text-primary">My Applications</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-4">For Shelters</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><Link to="/dashboard" className="hover:text-text-primary">Dashboard</Link></li>
                <li><Link to="/volunteers" className="hover:text-text-primary">Volunteers</Link></li>
                <li><Link to="/applications" className="hover:text-text-primary">Applications</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><Link to="/support" className="hover:text-text-primary">Help Center</Link></li>
                <li><a href="mailto:support@pawfectmatch.ai" className="hover:text-text-primary">Contact Us</a></li>
                <li><a href="/privacy" className="hover:text-text-primary">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-text-secondary">
            <p>&copy; 2024 PawfectMatch AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}