import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Auth, initStore } from './store'

// Layouts & Shared
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Landing sections
import Hero from './components/Hero'
import StatsCounter from './components/StatsCounter'
import PrincipalWelcome from './components/PrincipalWelcome'
import LatestNews from './components/LatestNews'
import CallToAction from './components/CallToAction'

// Public Pages
import BeritaPage from './pages/Berita'
import BeritaDetail from './pages/BeritaDetail'
import PPDBPage from './pages/PPDB'
import PPDBForm from './pages/PPDBForm'
import PPDBStatus from './pages/PPDBStatus'
import AlumniPage from './pages/Alumni'
import ProfilPage from './pages/Profil'
import LoginPage from './pages/Login'

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/Dashboard'
import KelolaPPDB from './pages/admin/KelolaPPDB'
import KelolaBerita from './pages/admin/KelolaBerita'
import KelolaAlumni from './pages/admin/KelolaAlumni'
import EditProfil from './pages/admin/EditProfil'
import KelolaStats from './pages/admin/KelolaStats'
import KelolaUser from './pages/admin/KelolaUser'

// Initialize seed data on first load
initStore()

function LandingPage() {
    return (
        <>
            <Hero />
            <StatsCounter />
            <PrincipalWelcome />
            <LatestNews />
            <CallToAction />
        </>
    )
}

function PublicLayout({ children }) {
    return (
        <>
            <Navbar />
            {children}
            <Footer />
        </>
    )
}

function ProtectedRoute({ children }) {
    if (!Auth.isLoggedIn()) {
        return <Navigate to="/login" replace />
    }
    return children
}

function ScrollToTop() {
    const { pathname } = useLocation()
    if (typeof window !== 'undefined') {
        window.scrollTo(0, 0)
    }
    return null
}

export default function App() {
    return (
        <HashRouter>
            <ScrollToTop />
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
                <Route path="/berita" element={<PublicLayout><BeritaPage /></PublicLayout>} />
                <Route path="/berita/:id" element={<PublicLayout><BeritaDetail /></PublicLayout>} />
                <Route path="/ppdb" element={<PublicLayout><PPDBPage /></PublicLayout>} />
                <Route path="/ppdb/daftar" element={<PublicLayout><PPDBForm /></PublicLayout>} />
                <Route path="/ppdb/status" element={<PublicLayout><PPDBStatus /></PublicLayout>} />
                <Route path="/alumni" element={<PublicLayout><AlumniPage /></PublicLayout>} />
                <Route path="/profil" element={<PublicLayout><ProfilPage /></PublicLayout>} />
                <Route path="/login" element={<LoginPage />} />

                {/* Admin routes */}
                <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="ppdb" element={<KelolaPPDB />} />
                    <Route path="berita" element={<KelolaBerita />} />
                    <Route path="alumni" element={<KelolaAlumni />} />
                    <Route path="profil" element={<EditProfil />} />
                    <Route path="statistik" element={<KelolaStats />} />
                    <Route path="users" element={<KelolaUser />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </HashRouter>
    )
}
