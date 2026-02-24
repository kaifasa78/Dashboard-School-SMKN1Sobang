import { useState, useEffect } from 'react'
import { Users, ROLE_LABELS, ROLE_COLORS } from '../../store'

export default function KelolaUser() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [filterRole, setFilterRole] = useState('')
    const [editing, setEditing] = useState(null) // null | 'new' | user object
    const [form, setForm] = useState({ username: '', password: '', name: '', role: 'guru' })
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')

    const loadData = () => {
        Users.getAll().then((d) => { setData(d); setLoading(false) }).catch(() => setLoading(false))
    }
    useEffect(() => { loadData() }, [])

    const resetForm = () => {
        setForm({ username: '', password: '', name: '', role: 'guru' })
        setEditing(null)
        setError('')
    }

    const startEdit = (user) => {
        setForm({ username: user.username, password: '', name: user.name, role: user.role })
        setEditing(user)
        setError('')
    }

    const handleSave = async () => {
        if (!form.username.trim()) { setError('Username wajib diisi'); return }
        if (editing === 'new' && !form.password.trim()) { setError('Password wajib diisi untuk user baru'); return }
        setError('')
        setSaving(true)
        try {
            if (editing === 'new') {
                await Users.create(form)
            } else {
                // Only send password if it was changed
                const payload = { username: form.username, name: form.name, role: form.role }
                if (form.password.trim()) payload.password = form.password
                await Users.update(editing.id, payload)
            }
            loadData()
            resetForm()
        } catch (err) {
            setError(err.message)
        }
        setSaving(false)
    }

    const handleDelete = async (user) => {
        if (!confirm(`Yakin ingin menghapus user "${user.username}"?`)) return
        try {
            await Users.delete(user.id)
            loadData()
        } catch (err) {
            alert(err.message)
        }
    }

    const filtered = data.filter((u) => {
        const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase())
        const matchRole = filterRole ? u.role === filterRole : true
        return matchSearch && matchRole
    })

    const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>

    // Editor View
    if (editing !== null) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <button onClick={resetForm} className="p-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors">
                        <span className="material-icons-outlined">arrow_back</span>
                    </button>
                    <h1 className="text-2xl font-bold text-white">{editing === 'new' ? 'Tambah User Baru' : 'Edit User'}</h1>
                </div>
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-5 max-w-xl">
                    {error && (
                        <div className="p-3 rounded-lg bg-red-900/20 border border-red-800/30 text-red-400 text-sm flex items-center gap-2">
                            <span className="material-icons-outlined text-base">error</span>{error}
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Username *</label>
                        <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none" placeholder="username123" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">
                            Password {editing === 'new' ? '*' : <span className="text-slate-500 font-normal">(kosongkan jika tidak ingin mengubah)</span>}
                        </label>
                        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none" placeholder={editing === 'new' ? 'Password' : '••••••••'} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Nama Lengkap</label>
                        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none" placeholder="Nama Lengkap" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Tipe User *</label>
                        <div className="flex gap-3">
                            {Object.entries(ROLE_LABELS).map(([value, label]) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => setForm({ ...form, role: value })}
                                    className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all border ${form.role === value
                                        ? value === 'admin' ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/20'
                                            : value === 'guru' ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20'
                                                : 'bg-green-600 border-green-600 text-white shadow-lg shadow-green-600/20'
                                        : 'border-slate-600 text-slate-400 hover:bg-slate-700'
                                        }`}
                                >
                                    <span className="material-icons-outlined text-base mr-1 align-middle">
                                        {value === 'admin' ? 'admin_panel_settings' : value === 'guru' ? 'person' : 'school'}
                                    </span>
                                    {label}
                                </button>
                            ))}
                        </div>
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
                    <h1 className="text-2xl font-bold text-white">Kelola User</h1>
                    <p className="text-slate-400 text-sm mt-1">{data.length} user terdaftar</p>
                </div>
                <button onClick={() => { setEditing('new'); setError('') }} className="inline-flex items-center px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/30">
                    <span className="material-icons-outlined text-sm mr-2">person_add</span>Tambah User
                </button>
            </div>

            {/* Role summary cards */}
            <div className="grid grid-cols-3 gap-3">
                {Object.entries(ROLE_LABELS).map(([role, label]) => {
                    const count = data.filter(u => u.role === role).length
                    return (
                        <button
                            key={role}
                            onClick={() => setFilterRole(filterRole === role ? '' : role)}
                            className={`bg-slate-800 rounded-xl border p-4 text-center transition-all ${filterRole === role ? 'border-primary ring-1 ring-primary' : 'border-slate-700 hover:border-slate-600'}`}
                        >
                            <p className="text-2xl font-bold text-white">{count}</p>
                            <p className="text-sm text-slate-400">{label}</p>
                        </button>
                    )
                })}
            </div>

            {/* Search */}
            <div className="relative">
                <span className="material-icons-outlined absolute left-3 top-2.5 text-slate-500">search</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari username atau nama..." className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none text-sm" />
            </div>

            {/* Table */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead><tr className="border-b border-slate-700 bg-slate-800/80">
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">Username</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">Nama</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase">Tipe</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase hidden md:table-cell">Dibuat</th>
                            <th className="px-4 py-3.5 text-xs font-semibold text-slate-400 uppercase text-center">Aksi</th>
                        </tr></thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {filtered.map((u) => (
                                <tr key={u.id} className="hover:bg-slate-700/30 transition-colors">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${u.role === 'admin' ? 'bg-red-900/30 text-red-400' : u.role === 'guru' ? 'bg-blue-900/30 text-blue-400' : 'bg-green-900/30 text-green-400'}`}>
                                                <span className="material-icons-outlined text-base">
                                                    {u.role === 'admin' ? 'admin_panel_settings' : u.role === 'guru' ? 'person' : 'school'}
                                                </span>
                                            </div>
                                            <span className="text-white font-medium font-mono text-xs">{u.username}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-white">{u.name}</td>
                                    <td className="px-4 py-3"><span className={`text-xs font-bold px-2.5 py-1 rounded-full ${ROLE_COLORS[u.role]}`}>{ROLE_LABELS[u.role]}</span></td>
                                    <td className="px-4 py-3 text-slate-400 text-xs hidden md:table-cell">{formatDate(u.created_at)}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex gap-1.5 justify-center">
                                            <button onClick={() => startEdit(u)} className="p-1.5 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors" title="Edit"><span className="material-icons-outlined text-base">edit</span></button>
                                            <button onClick={() => handleDelete(u)} className="p-1.5 rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 transition-colors" title="Hapus"><span className="material-icons-outlined text-base">delete</span></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && <div className="text-center py-12 text-slate-500"><span className="material-icons-outlined text-5xl mb-3 block">group</span><p>Tidak ada user ditemukan.</p></div>}
            </div>
        </div>
    )
}
