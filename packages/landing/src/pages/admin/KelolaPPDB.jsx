import { useState, useEffect } from 'react'
import { PPDB, STATUS_LABELS, STATUS_COLORS, exportCSV } from '../../store'

export default function KelolaPPDB() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [filterStatus, setFilterStatus] = useState('')
    const [detail, setDetail] = useState(null)
    // Response modal state
    const [responseModal, setResponseModal] = useState(null) // { id, name, action: 2|3 }
    const [responseText, setResponseText] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const loadData = () => {
        PPDB.getAll().then((d) => { setData(d); setLoading(false) }).catch(() => setLoading(false))
    }
    useEffect(() => { loadData() }, [])

    const openResponseModal = (applicant, action) => {
        const defaultMsg = action === 2
            ? `Selamat! Pendaftaran atas nama ${applicant.name} telah diterima di SMKN 1 Sobang. Silahkan melakukan daftar ulang sesuai jadwal yang ditentukan.`
            : `Mohon maaf, pendaftaran atas nama ${applicant.name} belum dapat diterima pada periode ini. Terima kasih atas partisipasinya.`
        setResponseText(defaultMsg)
        setResponseModal({ id: applicant.id, name: applicant.name, action })
    }

    const handleSubmitResponse = async () => {
        if (!responseModal) return
        setSubmitting(true)
        try {
            await PPDB.updateStatus(responseModal.id, responseModal.action, responseText.trim())
            loadData()
            setResponseModal(null)
            setResponseText('')
            if (detail?.id === responseModal.id) setDetail(null)
        } catch (err) {
            alert('Gagal: ' + err.message)
        }
        setSubmitting(false)
    }

    const filtered = data.filter((p) => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.regNumber.toLowerCase().includes(search.toLowerCase())
        const matchStatus = filterStatus ? p.status === Number(filterStatus) : true
        return matchSearch && matchStatus
    })

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Kelola PPDB</h1>
                    <p className="text-slate-400 text-sm mt-1">{data.length} pendaftar total</p>
                </div>
                <button onClick={() => exportCSV(data.map(({ regNumber, name, nik, schoolOrigin, status }) => ({ regNumber, name, nik, schoolOrigin, status: STATUS_LABELS[status] })), 'data-ppdb')} className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-all shadow-lg shadow-green-600/20">
                    <span className="material-icons-outlined text-sm mr-2">download</span>Export CSV
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <span className="material-icons-outlined absolute left-3 top-2.5 text-slate-500">search</span>
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari nama atau no. pendaftaran..." className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none text-sm" />
                </div>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-primary outline-none text-sm">
                    <option value="">Semua Status</option>
                    <option value="1">Diverifikasi</option>
                    <option value="2">Diterima</option>
                    <option value="3">Ditolak</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead><tr className="border-b border-slate-700 bg-slate-800/80">
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">No. Daftar</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">Nama</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase hidden md:table-cell">Asal Sekolah</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">Status</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase text-center">Aksi</th>
                        </tr></thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {filtered.map((p) => (
                                <tr key={p.id} className="hover:bg-slate-700/30 transition-colors">
                                    <td className="px-4 py-3 text-slate-400 font-mono text-xs">{p.regNumber}</td>
                                    <td className="px-4 py-3 text-white font-medium">{p.name}</td>
                                    <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{p.schoolOrigin}</td>
                                    <td className="px-4 py-3"><span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_COLORS[p.status]}`}>{STATUS_LABELS[p.status]}</span></td>
                                    <td className="px-4 py-3">
                                        <div className="flex gap-1.5 justify-center">
                                            <button onClick={() => setDetail(p)} className="p-1.5 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors" title="Detail"><span className="material-icons-outlined text-base">visibility</span></button>
                                            {p.status === 1 && <>
                                                <button onClick={() => openResponseModal(p, 2)} className="p-1.5 rounded-lg bg-green-900/30 text-green-400 hover:bg-green-900/50 transition-colors" title="Terima"><span className="material-icons-outlined text-base">check</span></button>
                                                <button onClick={() => openResponseModal(p, 3)} className="p-1.5 rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 transition-colors" title="Tolak"><span className="material-icons-outlined text-base">close</span></button>
                                            </>}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && <div className="text-center py-12 text-slate-500"><span className="material-icons-outlined text-5xl mb-3 block">person_search</span><p>Tidak ada pendaftar ditemukan.</p></div>}
            </div>

            {/* Detail Modal */}
            {detail && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setDetail(null)}>
                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-white">Detail Pendaftar</h3>
                            <button onClick={() => setDetail(null)} className="text-slate-400 hover:text-white"><span className="material-icons-outlined">close</span></button>
                        </div>
                        <div className="space-y-3 text-sm">
                            {[['No. Daftar', detail.regNumber], ['Nama', detail.name], ['NIK', detail.nik], ['TTL', `${detail.birthPlace}, ${detail.birthDate}`], ['Gender', detail.gender], ['Alamat', detail.address], ['Asal Sekolah', detail.schoolOrigin], ['NISN', detail.nisn], ['Rata-rata', detail.avgScore || '-']].map(([k, v]) => (
                                <div key={k} className="flex"><span className="w-32 text-slate-500 flex-shrink-0">{k}</span><span className="text-white">{v}</span></div>
                            ))}
                        </div>

                        {/* Show existing response if any */}
                        {detail.response && (
                            <div className="mt-5 pt-4 border-t border-slate-700">
                                <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Tanggapan Admin</p>
                                <div className={`p-3 rounded-lg text-sm ${detail.status === 2 ? 'bg-green-900/20 border border-green-800/30 text-green-300' : detail.status === 3 ? 'bg-red-900/20 border border-red-800/30 text-red-300' : 'bg-slate-700 text-slate-300'}`}>
                                    {detail.response}
                                </div>
                            </div>
                        )}

                        {detail.status === 1 && (
                            <div className="flex gap-3 mt-6 pt-4 border-t border-slate-700">
                                <button onClick={() => { setDetail(null); openResponseModal(detail, 2) }} className="flex-1 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-all">✅ Terima</button>
                                <button onClick={() => { setDetail(null); openResponseModal(detail, 3) }} className="flex-1 py-2.5 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition-all">❌ Tolak</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Response Modal */}
            {responseModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setResponseModal(null)}>
                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-lg font-bold text-white">
                                {responseModal.action === 2 ? '✅ Terima Pendaftar' : '❌ Tolak Pendaftar'}
                            </h3>
                            <button onClick={() => setResponseModal(null)} className="text-slate-400 hover:text-white"><span className="material-icons-outlined">close</span></button>
                        </div>
                        <p className="text-slate-400 text-sm mb-5">
                            {responseModal.action === 2
                                ? `Anda akan menerima pendaftar "${responseModal.name}". Tulis tanggapan untuk pendaftar.`
                                : `Anda akan menolak pendaftar "${responseModal.name}". Tulis alasan penolakan.`}
                        </p>

                        <div className="mb-5">
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                Tanggapan untuk Pendaftar *
                            </label>
                            <textarea
                                value={responseText}
                                onChange={(e) => setResponseText(e.target.value)}
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none resize-y text-sm"
                                placeholder="Tuliskan tanggapan atau alasan keputusan..."
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={handleSubmitResponse}
                                disabled={submitting || !responseText.trim()}
                                className={`flex-1 py-2.5 text-white text-sm font-semibold rounded-lg transition-all disabled:opacity-50 ${responseModal.action === 2 ? 'bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20' : 'bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/20'}`}
                            >
                                {submitting ? 'Menyimpan...' : responseModal.action === 2 ? '✅ Konfirmasi Terima' : '❌ Konfirmasi Tolak'}
                            </button>
                            <button onClick={() => setResponseModal(null)} className="px-5 py-2.5 border border-slate-600 text-slate-300 rounded-lg hover:bg-slate-700 transition-all text-sm">
                                Batal
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
