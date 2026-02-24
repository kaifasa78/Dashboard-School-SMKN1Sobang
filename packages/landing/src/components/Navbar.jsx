import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const aplikasiLinks = [
    { label: 'LMS', href: '#', icon: 'menu_book', desc: 'Learning Management System' },
    { label: 'E-Rapor', href: '#', icon: 'assessment', desc: 'Rapor Digital Siswa' },
    { label: 'Pemilu', href: '#', icon: 'how_to_vote', desc: 'Pemilihan OSIS' },
    { label: 'BeeSmart', href: '#', icon: 'psychology', desc: 'Platform Belajar Cerdas' },
]

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [aplikasiOpen, setAplikasiOpen] = useState(false)
    const [mobileAplikasiOpen, setMobileAplikasiOpen] = useState(false)
    const { pathname } = useLocation()
    const dropdownRef = useRef(null)

    const links = [
        { label: 'Beranda', to: '/' },
        { label: 'Berita', to: '/berita' },
        { label: 'PPDB', to: '/ppdb' },
        { label: 'Alumni', to: '/alumni' },
        { label: 'Profil', to: '/profil' },
    ]

    const isActive = (to) => {
        if (to === '/') return pathname === '/'
        return pathname.startsWith(to)
    }

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setAplikasiOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">
                            N
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                            SMKN 1 Sobang
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {links.map((link) => (
                            <Link
                                key={link.label}
                                to={link.to}
                                className={`font-medium transition-colors ${isActive(link.to) ? 'text-primary' : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary'}`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Aplikasi Dropdown */}
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setAplikasiOpen(!aplikasiOpen)}
                                className="font-medium transition-colors text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1"
                            >
                                Aplikasi
                                <span className={`material-icons-outlined text-base transition-transform duration-200 ${aplikasiOpen ? 'rotate-180' : ''}`}>expand_more</span>
                            </button>

                            {aplikasiOpen && (
                                <div className="absolute top-full right-0 mt-3 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 animate-in fade-in slide-in-from-top-2 overflow-hidden">
                                    {aplikasiLinks.map((app) => (
                                        <a
                                            key={app.label}
                                            href={app.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setAplikasiOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group"
                                        >
                                            <div className="w-9 h-9 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                                <span className="material-icons-outlined text-primary group-hover:text-white text-lg">{app.icon}</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">{app.label}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{app.desc}</p>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Login Button */}
                    <div className="hidden md:flex">
                        <Link
                            to="/login"
                            className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-all shadow-lg shadow-primary/30 transform hover:-translate-y-0.5"
                        >
                            Login Portal
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
                            aria-expanded={mobileOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            <span className="material-icons-outlined text-2xl">
                                {mobileOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            {mobileOpen && (
                <div className="md:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-background-dark">
                    <div className="px-4 pt-4 pb-6 space-y-1">
                        {links.map((link) => (
                            <Link
                                key={link.label}
                                to={link.to}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-3 py-2.5 rounded-lg font-medium transition-colors ${isActive(link.to) ? 'bg-primary/10 text-primary' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Mobile Aplikasi Accordion */}
                        <button
                            onClick={() => setMobileAplikasiOpen(!mobileAplikasiOpen)}
                            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            Aplikasi
                            <span className={`material-icons-outlined text-base transition-transform duration-200 ${mobileAplikasiOpen ? 'rotate-180' : ''}`}>expand_more</span>
                        </button>
                        {mobileAplikasiOpen && (
                            <div className="ml-3 space-y-1 border-l-2 border-primary/20 pl-3">
                                {aplikasiLinks.map((app) => (
                                    <a
                                        key={app.label}
                                        href={app.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        <span className="material-icons-outlined text-primary text-lg">{app.icon}</span>
                                        <div>
                                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{app.label}</p>
                                            <p className="text-xs text-slate-500">{app.desc}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        )}

                        <Link
                            to="/login"
                            onClick={() => setMobileOpen(false)}
                            className="block w-full text-center mt-4 px-6 py-2.5 text-sm font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-all shadow-lg shadow-primary/30"
                        >
                            Login Portal
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    )
}
