import { useState, useEffect } from 'react'
import { Profile } from '../../store'

export default function EditProfil() {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saved, setSaved] = useState(false)
    const [saving, setSaving] = useState(false)
    const [misiInput, setMisiInput] = useState('')

    useEffect(() => {
        Profile.get().then((d) => { setProfile(d); setLoading(false) }).catch(() => setLoading(false))
    }, [])

    const handleSave = async () => {
        setSaving(true)
        try {
            await Profile.update(profile)
            setSaved(true)
            setTimeout(() => setSaved(false), 2000)
        } catch (err) {
            alert('Gagal menyimpan: ' + err.message)
        }
        setSaving(false)
    }

    const addMisi = () => {
        if (!misiInput.trim()) return
        setProfile({ ...profile, misi: [...profile.misi, misiInput.trim()] })
        setMisiInput('')
    }

    const removeMisi = (i) => setProfile({ ...profile, misi: profile.misi.filter((_, idx) => idx !== i) })

    if (loading || !profile) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div><h1 className="text-2xl font-bold text-white">Edit Profil Sekolah</h1><p className="text-slate-400 text-sm mt-1">Update informasi profil sekolah</p></div>
                {saved && <div className="flex items-center gap-2 text-green-400 text-sm font-medium bg-green-900/30 px-4 py-2 rounded-lg"><span className="material-icons-outlined text-base">check_circle</span>Tersimpan!</div>}
            </div>
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-6">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Nama Sekolah</label><input value={profile.schoolName} onChange={(e) => setProfile({ ...profile, schoolName: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Visi</label><textarea value={profile.visi} onChange={(e) => setProfile({ ...profile, visi: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none resize-y" /></div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Misi</label>
                    <div className="space-y-2 mb-3">
                        {profile.misi.map((m, i) => (
                            <div key={i} className="flex items-center gap-2 bg-slate-700 rounded-lg px-4 py-2.5">
                                <span className="text-primary font-bold text-sm">{i + 1}.</span>
                                <span className="flex-1 text-white text-sm">{m}</span>
                                <button onClick={() => removeMisi(i)} className="text-red-400 hover:text-red-300"><span className="material-icons-outlined text-base">close</span></button>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input value={misiInput} onChange={(e) => setMisiInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addMisi())} placeholder="Tambah misi baru..." className="flex-1 px-4 py-2.5 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none text-sm" />
                        <button onClick={addMisi} className="px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all text-sm font-medium">Tambah</button>
                    </div>
                </div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Sejarah Sekolah</label><textarea value={profile.history} onChange={(e) => setProfile({ ...profile, history: e.target.value })} rows={4} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none resize-y" /></div>
                <div className="grid sm:grid-cols-2 gap-5">
                    <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Nama Kepala Sekolah</label><input value={profile.principalName} onChange={(e) => setProfile({ ...profile, principalName: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none" /></div>
                    <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Jabatan</label><input value={profile.principalTitle} onChange={(e) => setProfile({ ...profile, principalTitle: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none" /></div>
                </div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Sambutan Kepala Sekolah</label><textarea value={profile.principalMessage} onChange={(e) => setProfile({ ...profile, principalMessage: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none resize-y" /></div>
                <div className="pt-4 border-t border-slate-700">
                    <button onClick={handleSave} disabled={saving} className="px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all shadow-lg shadow-primary/30">
                        {saving ? 'Menyimpan...' : '💾 Simpan Perubahan'}
                    </button>
                </div>
            </div>
        </div>
    )
}
