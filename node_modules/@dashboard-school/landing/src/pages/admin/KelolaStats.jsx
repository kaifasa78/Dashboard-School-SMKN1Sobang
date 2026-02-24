import { useState, useEffect } from 'react'
import { Stats } from '../../store'

const ICON_OPTIONS = [
    { value: 'groups', label: 'Groups (Siswa)' },
    { value: 'local_library', label: 'Library (Guru)' },
    { value: 'school', label: 'School (Alumni)' },
    { value: 'emoji_events', label: 'Trophy (Penghargaan)' },
    { value: 'workspace_premium', label: 'Premium' },
    { value: 'star', label: 'Star' },
    { value: 'trending_up', label: 'Trending Up' },
    { value: 'public', label: 'Globe' },
    { value: 'handshake', label: 'Handshake' },
    { value: 'military_tech', label: 'Medal' },
]

export default function KelolaStats() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState({ icon: 'groups', value: '', label: '', sort_order: 0 })
    const [saving, setSaving] = useState(false)

    const loadData = () => {
        Stats.getAll().then((d) => { setData(d); setLoading(false) }).catch(() => setLoading(false))
    }
    useEffect(() => { loadData() }, [])

    const resetForm = () => {
        setForm({ icon: 'groups', value: '', label: '', sort_order: 0 })
        setEditing(null)
    }

    const startEdit = (item) => {
        setForm({ icon: item.icon, value: item.value, label: item.label, sort_order: item.sort_order })
        setEditing(item)
    }

    const handleSave = async () => {
        if (!form.value.trim() || !form.label.trim()) return
        setSaving(true)
        try {
            if (editing === 'new') {
                await Stats.create({ ...form, sort_order: form.sort_order || data.length + 1 })
            } else {
                await Stats.update(editing.id, form)
            }
            loadData()
            resetForm()
        } catch (err) {
            alert('Gagal menyimpan: ' + err.message)
        }
        setSaving(false)
    }

    const handleDelete = async (id) => {
        if (!confirm('Yakin ingin menghapus statistik ini?')) return
        await Stats.delete(id)
        loadData()
    }

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>

    // Editor View
    if (editing !== null) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <button onClick={resetForm} className="p-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors">
                        <span className="material-icons-outlined">arrow_back</span>
                    </button>
                    <h1 className="text-2xl font-bold text-white">{editing === 'new' ? 'Tambah Statistik' : 'Edit Statistik'}</h1>
                </div>
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-5">
                    {/* Preview Card */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Preview</label>
                        <div className="bg-slate-700/50 rounded-xl p-6 flex items-center space-x-4 max-w-xs">
                            <div className="p-3 bg-blue-900/20 rounded-lg text-primary">
                                <span className="material-icons-outlined text-3xl">{form.icon}</span>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-white">{form.value || '0'}</p>
                                <p className="text-sm font-medium text-slate-400">{form.label || 'Label'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">Icon</label>
                            <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none">
                                {ICON_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">Urutan</label>
                            <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:ring-2 focus:ring-primary outline-none" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Nilai / Angka *</label>
                        <input value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} placeholder='e.g. 500+' className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Label *</label>
                        <input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder='e.g. Siswa Aktif' className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none" />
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
                <div>
                    <h1 className="text-2xl font-bold text-white">Kelola Statistik</h1>
                    <p className="text-slate-400 text-sm mt-1">Data statistik yang tampil di halaman utama</p>
                </div>
                <button onClick={() => setEditing('new')} className="inline-flex items-center px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/30">
                    <span className="material-icons-outlined text-sm mr-2">add</span>Tambah Statistik
                </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.map((stat) => (
                    <div key={stat.id} className="bg-slate-800 rounded-xl border border-slate-700 p-5 group relative">
                        {/* Action buttons */}
                        <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => startEdit(stat)} className="p-1.5 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors" title="Edit">
                                <span className="material-icons-outlined text-sm">edit</span>
                            </button>
                            <button onClick={() => handleDelete(stat.id)} className="p-1.5 rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 transition-colors" title="Hapus">
                                <span className="material-icons-outlined text-sm">delete</span>
                            </button>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-blue-900/20 rounded-lg text-primary flex-shrink-0">
                                <span className="material-icons-outlined text-3xl">{stat.icon}</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-white">{stat.value}</p>
                                <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                            </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-slate-700/50">
                            <span className="text-xs text-slate-500">Urutan: {stat.sort_order}</span>
                        </div>
                    </div>
                ))}
            </div>

            {data.length === 0 && (
                <div className="bg-slate-800 rounded-xl border border-slate-700 text-center py-16 text-slate-500">
                    <span className="material-icons-outlined text-5xl block mb-3">bar_chart</span>
                    <p>Belum ada data statistik.</p>
                    <button onClick={() => setEditing('new')} className="mt-4 text-primary text-sm font-medium hover:underline">Tambah statistik pertama</button>
                </div>
            )}
        </div>
    )
}
