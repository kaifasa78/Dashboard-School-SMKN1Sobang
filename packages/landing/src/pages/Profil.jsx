import { useState, useEffect } from 'react'
import { Profile } from '../store'

export default function Profil() {
    const [profile, setProfile] = useState(null)
    const [tab, setTab] = useState('visi')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Profile.get().then((d) => { setProfile(d); setLoading(false) }).catch(() => setLoading(false))
    }, [])

    if (loading || !profile) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>

    return (
        <section className="py-20 bg-white dark:bg-slate-900 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Tentang Kami</span>
                    <h1 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">Profil {profile.schoolName}</h1>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 border-b border-slate-200 dark:border-slate-700">
                    {[['visi', 'Visi & Misi'], ['sejarah', 'Sejarah']].map(([key, label]) => (
                        <button key={key} onClick={() => setTab(key)} className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all ${tab === key ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>{label}</button>
                    ))}
                </div>

                {tab === 'visi' && (
                    <div className="space-y-8">
                        <div className="bg-primary/5 dark:bg-slate-800 rounded-xl p-8 border border-primary/10 dark:border-slate-700">
                            <h2 className="text-xl font-bold text-primary mb-4 flex items-center"><span className="material-icons-outlined mr-2">visibility</span>Visi</h2>
                            <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed italic">"{profile.visi}"</p>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center"><span className="material-icons-outlined mr-2 text-primary">flag</span>Misi</h2>
                            <div className="space-y-4">
                                {profile.misi.map((m, i) => (
                                    <div key={i} className="flex items-start gap-4 bg-background-light dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700">
                                        <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">{i + 1}</div>
                                        <p className="text-slate-700 dark:text-slate-300">{m}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {tab === 'sejarah' && (
                    <div className="bg-background-light dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center"><span className="material-icons-outlined mr-2 text-primary">history_edu</span>Sejarah Sekolah</h2>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">{profile.history}</p>
                    </div>
                )}
            </div>
        </section>
    )
}
