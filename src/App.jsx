import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import PetsPage from './pages/PetsPage'
import ApplicationsPage from './pages/ApplicationsPage'
import VolunteersPage from './pages/VolunteersPage'
import SupportPage from './pages/SupportPage'
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pets" element={<PetsPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/volunteers" element={<VolunteersPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App