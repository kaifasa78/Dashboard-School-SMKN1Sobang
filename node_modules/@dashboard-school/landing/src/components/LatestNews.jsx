import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { News } from '../store'

function formatDate(d) {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

function NewsCard({ item }) {
    return (
        <Link
            to={`/berita/${item.id}`}
            className="group bg-background-light dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 flex flex-col h-full"
        >
            <div className="relative h-56 overflow-hidden">
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                {item.badge && (
                    <div className={`absolute top-4 right-4 ${item.badge_color || item.badgeColor || 'bg-primary'} text-white text-xs font-bold px-3 py-1 rounded-full shadow-md`}>
                        {item.badge}
                    </div>
                )}
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-3 space-x-4">
                    <div className="flex items-center">
                        <span className="material-icons-outlined text-base mr-1">calendar_today</span>
                        {formatDate(item.created_at || item.date)}
                    </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 flex-1 line-clamp-3">
                    {item.content}
                </p>
                <span className="inline-flex items-center text-primary font-semibold mt-auto">
                    Baca Berita
                    <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
                </span>
            </div>
        </Link>
    )
}

export default function LatestNews() {
    const [news, setNews] = useState([])

    useEffect(() => {
        News.getAll().then((data) => setNews(data.slice(0, 3))).catch(() => { })
    }, [])

    if (news.length === 0) return null

    return (
        <section id="berita" className="py-20 bg-white dark:bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">
                        Berita Terkini
                    </span>
                    <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                        Kabar Dari Sekolah
                    </h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
                        Ikuti perkembangan terbaru, prestasi siswa, dan kegiatan seru di SMKN 1 Sobang.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {news.map((item) => (
                        <NewsCard key={item.id} item={item} />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        to="/berita"
                        className="inline-flex items-center px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium transition-colors"
                    >
                        Lihat Semua Berita
                    </Link>
                </div>
            </div>
        </section>
    )
}
