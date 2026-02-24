import { useState, useEffect } from 'react'
import { News } from '../../store'

function formatDate(d) {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function KelolaBerita() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState({ title: '', content: '', badge: 'KEGIATAN', badgeColor: 'bg-orange-500', image: '' })
    const [saving, setSaving] = useState(false)

    const loadData = () => {
        News.getAll().then((d) => { setData(d); setLoading(false) }).catch(() => setLoading(false))
    }
    useEffect(() => { loadData() }, [])

    const resetForm = () => {
        setForm({ title: '', content: '', badge: 'KEGIATAN', badgeColor: 'bg-orange-500', image: '' })
        setEditing(null)
    }

    const startEdit = (item) => {
        setForm({ title: item.title, content: item.content, badge: item.badge || '', badgeColor: item.badge_color || item.badgeColor || 'bg-primary', image: item.image || '' })
        setEditing(item)
    }

    const handleSave = async () => {
        if (!form.title.trim() || !form.content.trim()) return
        setSaving(true)
        try {
            if (editing === 'new') {
                await News.create(form)
            } else {
                await News.update(editing.id, form)
            }
            loadData()
            resetForm()
        } catch (err) {
            alert('Gagal menyimpan: ' + err.message)
        }
        setSaving(false)
    }

    const handleDelete = async (id) => {
        await News.delete(id)
        loadData()
    }

    const badgeOptions = [
        { badge: 'PRESTASI', color: 'bg-primary' },
        { badge: 'AKADEMIK', color: 'bg-teal-500' },
        { badge: 'KEGIATAN', color: 'bg-orange-500' },
        { badge: 'PENGUMUMAN', color: 'bg-purple-500' },
    ]

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>

    // Editor View
    if (editing !== null) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <button onClick={resetForm} className="p-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors">
                        <span className="material-icons-outlined">arrow_back</span>
                    </button>
                    <h1 className="text-2xl font-bold text-white">{editing === 'new' ? 'Buat Berita Baru' : 'Edit Berita'}</h1>
                </div>
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-5">
                    <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Judul *</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none" placeholder="Judul berita" /></div>
                    <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Konten *</label><textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none resize-y" /></div>
                    <div className="grid sm:grid-cols-2 gap-5">
                        <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Kategori</label>
                            <select value={form.badge} onChange={(e) => { const opt = badgeOptions.find(b => b.badge === e.target.value); setForm({ ...form, badge: e.target.value, badgeColor: opt?.color || 'bg-primary' }) }} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none">
                                {badgeOptions.map((b) => <option key={b.badge} value={b.badge}>{b.badge}</option>)}
                            </select>
                        </div>
                        <div><label className="block text-sm font-medium text-slate-300 mb-1.5">URL Gambar</label><input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none" placeholder="https://..." /></div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button onClick={handleSave} disabled={saving} className="px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all shadow-lg shadow-primary/30">
                            {saving ? 'Menyimpan...' : '💾 Simpan'}
                        </button>
                        <button onClick={resetForm} className="px-6 py-3 border border-slate-600 text-slate-300 rounded-lg hover:bg-slate-700 transition-all">Batal</button>
                    </div>
                </div>
            </div>
        )
    }

    // List View
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div><h1 className="text-2xl font-bold text-white">Kelola Berita</h1><p className="text-slate-400 text-sm mt-1">{data.length} berita terpublikasi</p></div>
                <button onClick={() => setEditing('new')} className="inline-flex items-center px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/30">
                    <span className="material-icons-outlined text-sm mr-2">add</span>Buat Berita
                </button>
            </div>
            <div className="bg-slate-800 rounded-xl border border-slate-700 divide-y divide-slate-700">
                {data.map((item) => (
                    <div key={item.id} className="p-4 flex items-center gap-4 hover:bg-slate-700/30 transition-colors">
                        {item.image && <img src={item.image} alt="" className="w-16 h-16 rounded-lg object-cover flex-shrink-0 hidden sm:block" />}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-white font-medium truncate">{item.title}</h3>
                            <div className="flex items-center gap-3 mt-1">
                                {item.badge && <span className={`${item.badge_color || item.badgeColor} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>{item.badge}</span>}
                                <span className="text-slate-400 text-xs">{formatDate(item.created_at || item.date)}</span>
                            </div>
                        </div>
                        <div className="flex gap-1.5">
                            <button onClick={() => startEdit(item)} className="p-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors" title="Edit"><span className="material-icons-outlined text-base">edit</span></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 transition-colors" title="Hapus"><span className="material-icons-outlined text-base">delete</span></button>
                        </div>
                    </div>
                ))}
                {data.length === 0 && <div className="text-center py-12 text-slate-500"><span className="material-icons-outlined text-5xl mb-3 block">newspaper</span><p>Belum ada berita.</p></div>}
            </div>
        </div>
    )
}
