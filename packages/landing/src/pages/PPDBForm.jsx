import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PPDB } from '../store'

const STEPS = ['Data Pribadi', 'Data Akademik', 'Konfirmasi']

export default function PPDBForm() {
    const navigate = useNavigate()
    const [step, setStep] = useState(0)
    const [submitting, setSubmitting] = useState(false)
    const [result, setResult] = useState(null)
    const [form, setForm] = useState({
        name: '', nik: '', birthPlace: '', birthDate: '', gender: 'Laki-laki',
        address: '', schoolOrigin: '', nisn: '', avgScore: '',
    })

    const up = (field) => (e) => setForm({ ...form, [field]: e.target.value })

    const canNext = () => {
        if (step === 0) return form.name && form.nik && form.birthPlace && form.birthDate && form.gender && form.address
        if (step === 1) return form.schoolOrigin && form.nisn
        return true
    }

    const handleSubmit = async () => {
        setSubmitting(true)
        try {
            const data = await PPDB.create({ ...form, avgScore: form.avgScore ? Number(form.avgScore) : null })
            setResult(data)
        } catch (err) {
            alert('Gagal mendaftar: ' + err.message)
        }
        setSubmitting(false)
    }

    // Success view
    if (result) return (
        <section className="py-20 min-h-screen bg-white dark:bg-slate-900">
            <div className="max-w-lg mx-auto px-4 text-center">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-icons-outlined text-green-600 dark:text-green-400 text-4xl">check_circle</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Pendaftaran Berhasil!</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-6">Simpan nomor pendaftaran Anda untuk mengecek status.</p>
                <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-8">
                    <p className="text-sm text-slate-500 mb-1">Nomor Pendaftaran</p>
                    <p className="text-2xl font-bold text-primary">{result.regNumber}</p>
                </div>
                <div className="flex gap-3 justify-center">
                    <button onClick={() => navigate('/ppdb/status')} className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/30">Cek Status</button>
                    <button onClick={() => navigate('/')} className="px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">Beranda</button>
                </div>
            </div>
        </section>
    )

    const inputCls = "w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"

    return (
        <section className="py-20 min-h-screen bg-white dark:bg-slate-900">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 text-center">Formulir Pendaftaran PPDB</h1>
                <p className="text-slate-500 dark:text-slate-400 text-center mb-10">Tahun Ajaran 2026/2027</p>

                {/* Step indicator */}
                <div className="flex items-center justify-center gap-2 mb-10">
                    {STEPS.map((s, i) => (
                        <div key={i} className="flex items-center">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i <= step ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}>{i + 1}</div>
                            <span className={`ml-2 text-sm font-medium hidden sm:inline ${i <= step ? 'text-primary' : 'text-slate-400'}`}>{s}</span>
                            {i < STEPS.length - 1 && <div className={`w-8 h-0.5 mx-2 ${i < step ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}></div>}
                        </div>
                    ))}
                </div>

                <div className="bg-background-light dark:bg-slate-800 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    {step === 0 && (
                        <div className="space-y-5">
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nama Lengkap *</label><input value={form.name} onChange={up('name')} className={inputCls} placeholder="Nama lengkap sesuai akta" /></div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">NIK *</label><input value={form.nik} onChange={up('nik')} maxLength={16} className={inputCls} placeholder="16 digit NIK" /></div>
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Tempat Lahir *</label><input value={form.birthPlace} onChange={up('birthPlace')} className={inputCls} /></div>
                                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Tanggal Lahir *</label><input type="date" value={form.birthDate} onChange={up('birthDate')} className={inputCls} /></div>
                            </div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Jenis Kelamin *</label>
                                <select value={form.gender} onChange={up('gender')} className={inputCls}><option>Laki-laki</option><option>Perempuan</option></select>
                            </div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Alamat *</label><textarea value={form.address} onChange={up('address')} rows={3} className={inputCls} /></div>
                        </div>
                    )}
                    {step === 1 && (
                        <div className="space-y-5">
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Asal Sekolah *</label><input value={form.schoolOrigin} onChange={up('schoolOrigin')} className={inputCls} placeholder="Nama SMP/MTs asal" /></div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">NISN *</label><input value={form.nisn} onChange={up('nisn')} className={inputCls} placeholder="Nomor Induk Siswa Nasional" /></div>
                            <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Rata-rata Nilai Rapor</label><input type="number" step="0.01" min={0} max={100} value={form.avgScore} onChange={up('avgScore')} className={inputCls} placeholder="Opsional" /></div>
                        </div>
                    )}
                    {step === 2 && (
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Konfirmasi Data</h3>
                            <div className="space-y-3 text-sm">
                                {[['Nama', form.name], ['NIK', form.nik], ['TTL', `${form.birthPlace}, ${form.birthDate}`], ['Gender', form.gender], ['Alamat', form.address], ['Asal Sekolah', form.schoolOrigin], ['NISN', form.nisn], ['Rata-rata Nilai', form.avgScore || '-']].map(([k, v]) => (
                                    <div key={k} className="flex"><span className="w-36 text-slate-500 dark:text-slate-400 flex-shrink-0">{k}</span><span className="text-slate-900 dark:text-white font-medium">{v}</span></div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                        {step > 0 ? <button onClick={() => setStep(step - 1)} className="px-6 py-2.5 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">Kembali</button> : <div />}
                        {step < 2 ? (
                            <button onClick={() => setStep(step + 1)} disabled={!canNext()} className="px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/30">Selanjutnya</button>
                        ) : (
                            <button onClick={handleSubmit} disabled={submitting} className="px-8 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50 transition-all shadow-lg shadow-green-600/20">
                                {submitting ? 'Mendaftar...' : 'Kirim Pendaftaran'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
