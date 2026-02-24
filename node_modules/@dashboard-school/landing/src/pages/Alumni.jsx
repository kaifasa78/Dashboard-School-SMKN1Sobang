import { useState, useEffect } from 'react'
import { Alumni as AlumniStore } from '../store'

export default function Alumni() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [yearFilter, setYearFilter] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState({ name: '', graduationYear: '', job: '', phone: '' })
    const [submitting, setSubmitting] = useState(false)

    const loadData = () => {
        AlumniStore.getAll().then((d) => { setData(d); setLoading(false) }).catch(() => setLoading(false))
    }
    useEffect(() => { loadData() }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.name || !form.graduationYear) return
        setSubmitting(true)
        try {
            await AlumniStore.create({ ...form, graduationYear: Number(form.graduationYear) })
            setForm({ name: '', graduationYear: '', job: '', phone: '' })
            setShowForm(false)
            loadData()
        } catch (err) {
            alert('Gagal: ' + err.message)
        }
        setSubmitting(false)
    }

    const years = [...new Set(data.map((a) => a.graduationYear))].sort((a, b) => b - a)
    const filtered = data.filter((a) => {
        const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.job.toLowerCase().includes(search.toLowerCase())
        const matchYear = yearFilter ? a.graduationYear === Number(yearFilter) : true
        return matchSearch && matchYear
    })

    if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>

    const inputCls = "w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none"

    return (
        <section className="py-20 bg-white dark:bg-slate-900 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Database Alumni</span>
                    <h1 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">Alumni SMKN 1 Sobang</h1>
                    <p className="mt-3 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Temukan dan terhubung dengan sesama alumni.</p>
                </div>

                {/* Search + Filter */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                    <div className="relative flex-1">
                        <span className="material-icons-outlined absolute left-3 top-3 text-slate-400">search</span>
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari alumni..." className="w-full pl-10 pr-4 py-3 rounded-lg bg-background-light dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                    <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="px-4 py-3 rounded-lg bg-background-light dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none">
                        <option value="">Semua Tahun</option>
                        {years.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                    <button onClick={() => setShowForm(!showForm)} className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/30">
                        <span className="material-icons-outlined text-sm mr-1 align-middle">{showForm ? 'close' : 'add'}</span>
                        {showForm ? 'Tutup' : 'Daftar Alumni'}
                    </button>
                </div>

                {/* Registration form */}
                {showForm && (
                    <form onSubmit={handleSubmit} className="bg-primary/5 dark:bg-slate-800 rounded-xl p-6 mb-8 border border-primary/20 dark:border-slate-700">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Daftarkan Diri Sebagai Alumni</h3>
                        <div className="grid sm:grid-cols-2 gap-4 mb-4">
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nama *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} required /></div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tahun Lulus *</label><input type="number" value={form.graduationYear} onChange={(e) => setForm({ ...form, graduationYear: e.target.value })} className={inputCls} required /></div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Pekerjaan</label><input value={form.job} onChange={(e) => setForm({ ...form, job: e.target.value })} className={inputCls} /></div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">No. Telepon</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} /></div>
                        </div>
                        <button type="submit" disabled={submitting} className="px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all">{submitting ? 'Menyimpan...' : 'Simpan'}</button>
                    </form>
                )}

                {/* Table */}
                <div className="bg-background-light dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead><tr className="border-b border-slate-200 dark:border-slate-700">
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Nama</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Tahun Lulus</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Pekerjaan</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase hidden sm:table-cell">Telepon</th>
                            </tr></thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                                {filtered.map((a) => (
                                    <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                        <td className="px-6 py-4 text-slate-900 dark:text-white font-medium">{a.name}</td>
                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{a.graduationYear}</td>
                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400 hidden md:table-cell">{a.job}</td>
                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400 hidden sm:table-cell">{a.phone || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filtered.length === 0 && <div className="text-center py-12 text-slate-500"><span className="material-icons-outlined text-5xl mb-3 block">school</span><p>Tidak ada alumni ditemukan.</p></div>}
                </div>
            </div>
        </section>
    )
}
