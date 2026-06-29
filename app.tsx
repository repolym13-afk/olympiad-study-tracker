import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { DashboardProvider } from '@/context/DashboardContext'
import { useAuth } from '@/hooks/useAsync'
import { AppShell, ProtectedRoute } from '@/components/AppShell'
import { LoginPage, RegisterPage } from '@/components/auth/AuthPages'
import { DashboardPage } from '@/components/dashboard/DashboardPage'
import { Loading } from '@/components/common'

// Placeholder pages for other routes
const SessionsPage = () => <AppShell><div className="text-center py-12"><h1 className="text-2xl font-bold mb-4">Sessions Page</h1><p className="text-slate-400">Coming soon...</p></div></AppShell>
const GoalsPage = () => <AppShell><div className="text-center py-12"><h1 className="text-2xl font-bold mb-4">Goals Page</h1><p className="text-slate-400">Coming soon...</p></div></AppShell>
const TestsPage = () => <AppShell><div className="text-center py-12"><h1 className="text-2xl font-bold mb-4">Tests Page</h1><p className="text-slate-400">Coming soon...</p></div></AppShell>

// Layout wrapper for auth pages
const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>
}

// Protected layout wrapper
const ProtectedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <Loading />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <AppShell>{children}</AppShell>
}

function AppContent() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<AuthLayout><LoginPage /></AuthLayout>} />
      <Route path="/register" element={<AuthLayout><RegisterPage /></AuthLayout>} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedLayout>
            <DashboardProvider>
              <DashboardPage />
            </DashboardProvider>
          </ProtectedLayout>
        }
      />
      <Route
        path="/sessions"
        element={
          <ProtectedLayout>
            <SessionsPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/goals"
        element={
          <ProtectedLayout>
            <GoalsPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/tests"
        element={
          <ProtectedLayout>
            <TestsPage />
          </ProtectedLayout>
        }
      />

      {/* Default redirects */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  )
}
