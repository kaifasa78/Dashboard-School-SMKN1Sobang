import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { News } from '../store'

function formatDate(d) {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function BeritaDetail() {
    const { id } = useParams()
    const [item, setItem] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        News.getById(id).then((data) => { setItem(data); setLoading(false) }).catch(() => setLoading(false))
    }, [id])

    if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>

    if (!item) return (
        <section className="py-20 min-h-screen bg-white dark:bg-slate-900">
            <div className="max-w-3xl mx-auto px-4 text-center">
                <span className="material-icons-outlined text-6xl text-slate-400 mb-4 block">error_outline</span>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Berita Tidak Ditemukan</h2>
                <Link to="/berita" className="text-primary hover:underline font-medium">← Kembali ke daftar berita</Link>
            </div>
        </section>
    )

    return (
        <section className="py-20 min-h-screen bg-white dark:bg-slate-900">
            <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <nav className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400 mb-8">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <span>/</span>
                    <Link to="/berita" className="hover:text-primary">Berita</Link>
                    <span>/</span>
                    <span className="text-slate-700 dark:text-slate-300 truncate">{item.title}</span>
                </nav>

                {item.badge && <span className={`${item.badge_color || item.badgeColor || 'bg-primary'} text-white text-xs font-bold px-3 py-1 rounded-full`}>{item.badge}</span>}
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-4">{item.title}</h1>
                <p className="text-slate-500 dark:text-slate-400 mb-8">{formatDate(item.created_at || item.date)}</p>

                {item.image && <img src={item.image} alt={item.title} className="w-full rounded-xl mb-8 shadow-lg" />}

                <div className="prose prose-lg dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                    {item.content}
                </div>

                <Link to="/berita" className="inline-flex items-center mt-10 text-primary font-semibold hover:underline">
                    <span className="material-icons-outlined mr-1">arrow_back</span>
                    Kembali ke Berita
                </Link>
            </article>
        </section>
    )
}
