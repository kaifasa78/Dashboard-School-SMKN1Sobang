import { useState } from 'react'
import { PPDB, STATUS_LABELS, STATUS_COLORS } from '../store'

export default function PPDBStatus() {
    const [regNumber, setRegNumber] = useState('')
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)

    const handleSearch = async (e) => {
        e.preventDefault()
        if (!regNumber.trim()) return
        setLoading(true)
        setSearched(true)
        const data = await PPDB.getByRegNumber(regNumber.trim())
        setResult(data)
        setLoading(false)
    }

    return (
        <section className="py-20 min-h-screen bg-white dark:bg-slate-900">
            <div className="max-w-xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Cek Status Pendaftaran</h1>
                    <p className="text-slate-500 dark:text-slate-400">Masukkan nomor pendaftaran untuk melihat status PPDB Anda</p>
                </div>

                <form onSubmit={handleSearch} className="flex gap-3 mb-10">
                    <input value={regNumber} onChange={(e) => setRegNumber(e.target.value)} placeholder="Contoh: PPDB-2026-00001" className="flex-1 px-4 py-3 rounded-lg bg-background-light dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none" />
                    <button type="submit" disabled={loading} className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all shadow-lg shadow-primary/30">
                        {loading ? '...' : 'Cari'}
                    </button>
                </form>

                {loading && <div className="flex justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>}

                {searched && !loading && !result && (
                    <div className="text-center py-12 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-200 dark:border-red-900/30">
                        <span className="material-icons-outlined text-5xl text-red-400 mb-3 block">search_off</span>
                        <p className="text-red-600 dark:text-red-400 font-medium">Data tidak ditemukan</p>
                        <p className="text-slate-500 text-sm mt-1">Pastikan nomor pendaftaran sudah benar.</p>
                    </div>
                )}

                {result && (
                    <div className="bg-background-light dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-slate-700">
                            <div>
                                <p className="text-sm text-slate-500">Nomor Pendaftaran</p>
                                <p className="text-lg font-bold text-primary">{result.regNumber}</p>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${STATUS_COLORS[result.status]}`}>
                                {STATUS_LABELS[result.status]}
                            </span>
                        </div>
                        <div className="space-y-3 text-sm">
                            {[['Nama', result.name], ['NIK', result.nik], ['TTL', `${result.birthPlace}, ${result.birthDate}`], ['Gender', result.gender], ['Asal Sekolah', result.schoolOrigin], ['NISN', result.nisn]].map(([k, v]) => (
                                <div key={k} className="flex"><span className="w-36 text-slate-500 dark:text-slate-400 flex-shrink-0">{k}</span><span className="text-slate-900 dark:text-white font-medium">{v}</span></div>
                            ))}
                        </div>

                        {/* Tanggapan dari Admin */}
                        {result.response && (
                            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-700">
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                                    <span className="material-icons-outlined text-base">chat</span>
                                    Tanggapan dari Pihak Sekolah
                                </h3>
                                <div className={`p-4 rounded-xl text-sm leading-relaxed ${result.status === 2
                                        ? 'bg-green-50 dark:bg-green-900/15 border border-green-200 dark:border-green-800/30 text-green-800 dark:text-green-300'
                                        : result.status === 3
                                            ? 'bg-red-50 dark:bg-red-900/15 border border-red-200 dark:border-red-800/30 text-red-800 dark:text-red-300'
                                            : 'bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300'
                                    }`}>
                                    <div className="flex items-start gap-3">
                                        <span className={`material-icons-outlined text-lg mt-0.5 flex-shrink-0 ${result.status === 2 ? 'text-green-500' : result.status === 3 ? 'text-red-500' : 'text-slate-400'
                                            }`}>
                                            {result.status === 2 ? 'check_circle' : result.status === 3 ? 'cancel' : 'info'}
                                        </span>
                                        <p>{result.response}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    )
}
