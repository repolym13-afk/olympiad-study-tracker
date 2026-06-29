import React from 'react'
import { useAuth } from '@/hooks/useAsync'
import { Loading } from '@/components/common'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <Loading />
      </div>
    )
  }

  if (!user) {
    // Redirect to login will be handled by router
    return null
  }

  return <>{children}</>
}

// AppShell Component
interface AppShellProps {
  children: React.ReactNode
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { user, signOut } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (err) {
      console.error('Sign out failed:', err)
    }
  }

  if (!user) {
    return <>{children}</>
  }

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside
        className={`${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed md:relative w-64 h-screen bg-slate-900 border-r border-slate-800 transition-transform duration-300 z-40`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-slate-800">
            <h1 className="text-2xl font-bold text-white">Olympiad OS</h1>
            <p className="text-xs text-slate-400 mt-1">Study Tracker</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-2">
            <NavLink href="/dashboard" icon="📊">
              Dashboard
            </NavLink>
            <NavLink href="/sessions" icon="⏱️">
              Sessions
            </NavLink>
            <NavLink href="/goals" icon="🎯">
              Goals
            </NavLink>
            <NavLink href="/tests" icon="📝">
              Tests
            </NavLink>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-slate-800">
            <div className="mb-4">
              <p className="text-xs text-slate-400">Logged in as</p>
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors text-sm font-medium"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            ☰
          </button>
          <h2 className="text-lg font-semibold">Study Tracking System</h2>
          <div className="w-8"></div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">{children}</div>
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  )
}

interface NavLinkProps {
  href: string
  icon: string
  children: React.ReactNode
}

const NavLink: React.FC<NavLinkProps> = ({ href, icon, children }) => {
  const isActive = window.location.pathname === href

  return (
    <a
      href={href}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
        isActive
          ? 'bg-blue-900/50 text-blue-200 border-l-2 border-blue-500'
          : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{children}</span>
    </a>
  )
}
