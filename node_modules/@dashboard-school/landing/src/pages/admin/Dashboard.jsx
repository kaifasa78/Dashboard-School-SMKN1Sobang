import { useState, useEffect } from 'react'
import { News, PPDB, Alumni } from '../../store'
import { Link } from 'react-router-dom'

export default function Dashboard() {
    const [stats, setStats] = useState({ news: 0, ppdb: 0, alumni: 0, pending: 0 })
    const [recentPpdb, setRecentPpdb] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([News.getAll(), PPDB.getAll(), Alumni.getAll()])
            .then(([news, ppdb, alumni]) => {
                setStats({
                    news: news.length,
                    ppdb: ppdb.length,
                    alumni: alumni.length,
                    pending: ppdb.filter((p) => p.status === 1).length,
                })
                setRecentPpdb(ppdb.slice(0, 5))
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [])

    const statCards = [
        { label: 'Total Berita', value: stats.news, icon: 'newspaper', color: 'bg-blue-500', link: '/admin/berita' },
        { label: 'Pendaftar PPDB', value: stats.ppdb, icon: 'person_add', color: 'bg-green-500', link: '/admin/ppdb' },
        { label: 'Verifikasi Pending', value: stats.pending, icon: 'pending_actions', color: 'bg-yellow-500', link: '/admin/ppdb' },
        { label: 'Alumni Terdaftar', value: stats.alumni, icon: 'school', color: 'bg-purple-500', link: '/admin/alumni' },
    ]

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-slate-400 text-sm mt-1">Selamat datang di panel admin SMKN 1 Sobang</p>
            </div>

            {/* Stat Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((s) => (
                    <Link key={s.label} to={s.link} className="bg-slate-800 rounded-xl border border-slate-700 p-5 hover:border-slate-600 transition-all group">
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-10 h-10 ${s.color} rounded-lg flex items-center justify-center`}>
                                <span className="material-icons-outlined text-white text-xl">{s.icon}</span>
                            </div>
                            <span className="material-icons-outlined text-slate-600 group-hover:text-slate-400 transition-colors">arrow_forward</span>
                        </div>
                        <p className="text-2xl font-bold text-white">{s.value}</p>
                        <p className="text-slate-400 text-sm mt-1">{s.label}</p>
                    </Link>
                ))}
            </div>

            {/* Recent PPDB */}
            <div className="bg-slate-800 rounded-xl border border-slate-700">
                <div className="flex items-center justify-between p-5 border-b border-slate-700">
                    <h2 className="text-lg font-bold text-white">Pendaftar PPDB Terbaru</h2>
                    <Link to="/admin/ppdb" className="text-primary text-sm hover:underline">Lihat semua</Link>
                </div>
                <div className="divide-y divide-slate-700/50">
                    {recentPpdb.map((p) => (
                        <div key={p.id} className="px-5 py-3 flex items-center justify-between">
                            <div>
                                <p className="text-white font-medium text-sm">{p.name}</p>
                                <p className="text-slate-500 text-xs">{p.regNumber}</p>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${p.status === 1 ? 'bg-yellow-900/30 text-yellow-400' : p.status === 2 ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                                {p.status === 1 ? 'Verifikasi' : p.status === 2 ? 'Diterima' : 'Ditolak'}
                            </span>
                        </div>
                    ))}
                    {recentPpdb.length === 0 && <p className="p-5 text-slate-500 text-sm text-center">Belum ada pendaftar.</p>}
                </div>
            </div>
        </div>
    )
}
