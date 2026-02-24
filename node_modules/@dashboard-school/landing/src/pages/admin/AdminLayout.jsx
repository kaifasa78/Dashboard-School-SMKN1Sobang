import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Auth } from '../../store'

const menuItems = [
    { to: '/admin', icon: 'dashboard', label: 'Dashboard', end: true },
    { to: '/admin/ppdb', icon: 'app_registration', label: 'Kelola PPDB' },
    { to: '/admin/berita', icon: 'newspaper', label: 'Kelola Berita' },
    { to: '/admin/alumni', icon: 'school', label: 'Kelola Alumni' },
    { to: '/admin/statistik', icon: 'bar_chart', label: 'Kelola Statistik' },
    { to: '/admin/users', icon: 'group', label: 'Kelola User' },
    { to: '/admin/profil', icon: 'business', label: 'Edit Profil' },
]

export default function AdminLayout() {
    const navigate = useNavigate()
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const handleLogout = () => {
        Auth.logout()
        navigate('/login')
    }

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`

    return (
        <div className="min-h-screen bg-slate-900 flex">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:flex lg:flex-col w-64 bg-slate-800 border-r border-slate-700 fixed inset-y-0 left-0 z-50">
                <div className="p-6 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">N</div>
                        <div>
                            <p className="font-bold text-white text-sm">SMKN 1 Sobang</p>
                            <p className="text-slate-400 text-xs">Admin Panel</p>
                        </div>
                    </div>
                </div>
                <nav className="flex-1 p-4 space-y-1.5">
                    {menuItems.map((item) => (
                        <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                            <span className="material-icons-outlined text-xl">{item.icon}</span>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
                <div className="p-4 border-t border-slate-700">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-all w-full">
                        <span className="material-icons-outlined text-xl">logout</span>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Header + Sidebar */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">N</div>
                    <span className="text-white font-bold text-sm">Admin Panel</span>
                </div>
                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-white">
                    <span className="material-icons-outlined">{sidebarOpen ? 'close' : 'menu'}</span>
                </button>
            </div>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <>
                    <div className="lg:hidden fixed inset-0 bg-black/60 z-40" onClick={() => setSidebarOpen(false)} />
                    <aside className="lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 pt-16">
                        <nav className="p-4 space-y-1.5">
                            {menuItems.map((item) => (
                                <NavLink key={item.to} to={item.to} end={item.end} className={linkClass} onClick={() => setSidebarOpen(false)}>
                                    <span className="material-icons-outlined text-xl">{item.icon}</span>
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>
                        <div className="p-4 border-t border-slate-700">
                            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-all w-full">
                                <span className="material-icons-outlined text-xl">logout</span>
                                Logout
                            </button>
                        </div>
                    </aside>
                </>
            )}

            {/* Main content */}
            <main className="flex-1 lg:ml-64 pt-16 lg:pt-0">
                {/* Top bar */}
                <header className="hidden lg:flex items-center justify-between px-8 py-4 bg-slate-800/50 border-b border-slate-700/50 backdrop-blur-sm sticky top-0 z-30">
                    <h2 className="text-white font-semibold">Dashboard</h2>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                            <span className="material-icons-outlined text-primary text-sm">person</span>
                        </div>
                        <span className="text-slate-300 text-sm font-medium">Admin</span>
                    </div>
                </header>
                <div className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
