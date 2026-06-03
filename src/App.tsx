import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import VisualizerPage from './pages/VisualizerPage'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import AdminPage from './pages/AdminPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/visualizer/:topic" element={<VisualizerPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
