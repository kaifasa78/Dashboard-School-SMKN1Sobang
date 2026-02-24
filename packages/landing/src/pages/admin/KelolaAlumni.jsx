import { useState, useEffect } from 'react'
import { Alumni, exportCSV } from '../../store'

export default function KelolaAlumni() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')

    const loadData = () => {
        Alumni.getAll().then((d) => { setData(d); setLoading(false) }).catch(() => setLoading(false))
    }
    useEffect(() => { loadData() }, [])

    const handleDelete = async (id) => {
        await Alumni.delete(id)
        loadData()
    }

    const filtered = data.filter((a) =>
        a.name.toLowerCase().includes(search.toLowerCase()) || a.job.toLowerCase().includes(search.toLowerCase())
    )

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div><h1 className="text-2xl font-bold text-white">Kelola Alumni</h1><p className="text-slate-400 text-sm mt-1">{data.length} alumni terdaftar</p></div>
                <button onClick={() => exportCSV(data.map(({ name, graduationYear, job, phone }) => ({ name, graduationYear, job, phone })), 'data-alumni')} className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-all shadow-lg shadow-green-600/20">
                    <span className="material-icons-outlined text-sm mr-2">download</span>Export CSV
                </button>
            </div>
            <div className="relative">
                <span className="material-icons-outlined absolute left-3 top-3 text-slate-500">search</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari alumni..." className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none text-sm" />
            </div>
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead><tr className="border-b border-slate-700 bg-slate-800/80">
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">Nama</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">Tahun</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase hidden md:table-cell">Pekerjaan</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase hidden sm:table-cell">Telepon</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase text-center">Aksi</th>
                        </tr></thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {filtered.map((a) => (
                                <tr key={a.id} className="hover:bg-slate-700/30 transition-colors">
                                    <td className="px-4 py-3 text-white font-medium">{a.name}</td>
                                    <td className="px-4 py-3 text-slate-400">{a.graduationYear}</td>
                                    <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{a.job}</td>
                                    <td className="px-4 py-3 text-slate-400 hidden sm:table-cell">{a.phone || '-'}</td>
                                    <td className="px-4 py-3 text-center">
                                        <button onClick={() => handleDelete(a.id)} className="p-1.5 rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 transition-colors" title="Hapus"><span className="material-icons-outlined text-base">delete</span></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && <div className="text-center py-12 text-slate-500"><span className="material-icons-outlined text-5xl mb-3 block">school</span><p>Tidak ada alumni ditemukan.</p></div>}
            </div>
        </div>
    )
}
