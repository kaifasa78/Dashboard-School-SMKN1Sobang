import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { News } from '../store'

function formatDate(d) {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function Berita() {
    const [news, setNews] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        News.getAll().then((data) => { setNews(data); setLoading(false) }).catch(() => setLoading(false))
    }, [])

    if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>

    return (
        <section className="py-20 bg-white dark:bg-slate-900 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Berita & Kegiatan</span>
                    <h1 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">Semua Berita</h1>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {news.map((item) => (
                        <Link key={item.id} to={`/berita/${item.id}`} className="group bg-background-light dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 flex flex-col">
                            <div className="relative h-56 overflow-hidden">
                                {item.image && <img src={item.image} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />}
                                {item.badge && <div className={`absolute top-4 right-4 ${item.badge_color || item.badgeColor || 'bg-primary'} text-white text-xs font-bold px-3 py-1 rounded-full shadow-md`}>{item.badge}</div>}
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <span className="text-slate-500 dark:text-slate-400 text-sm mb-2">{formatDate(item.created_at || item.date)}</span>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 line-clamp-3 flex-1">{item.content}</p>
                                <span className="inline-flex items-center text-primary font-semibold mt-4">Baca Selengkapnya <span className="material-icons-outlined text-sm ml-1">arrow_forward</span></span>
                            </div>
                        </Link>
                    ))}
                </div>

                {news.length === 0 && !loading && (
                    <div className="text-center py-20 text-slate-500">
                        <span className="material-icons-outlined text-6xl mb-4 block">newspaper</span>
                        <p className="text-lg">Belum ada berita.</p>
                    </div>
                )}
            </div>
        </section>
    )
}
