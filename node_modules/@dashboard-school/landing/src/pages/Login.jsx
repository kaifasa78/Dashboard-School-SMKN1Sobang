import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Auth } from '../store'

export default function Login() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        const success = await Auth.login(username, password)
        if (success) {
            navigate('/admin')
        } else {
            setError('Username atau password salah')
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-primary to-slate-900 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-20 left-20 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

            <div className="relative z-10 w-full max-w-md mx-4">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <span className="material-icons-outlined text-white text-3xl">admin_panel_settings</span>
                        </div>
                        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
                        <p className="text-blue-200 text-sm mt-1">SMKN 1 Sobang</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="bg-red-500/20 border border-red-400/30 text-red-200 px-4 py-3 rounded-lg text-sm text-center">{error}</div>
                        )}
                        <div>
                            <label className="block text-sm font-medium text-blue-200 mb-1.5">Username</label>
                            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-300/50 focus:ring-2 focus:ring-white/50 outline-none backdrop-blur-sm" placeholder="admin" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-blue-200 mb-1.5">Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-300/50 focus:ring-2 focus:ring-white/50 outline-none backdrop-blur-sm" placeholder="••••••••" required />
                        </div>
                        <button type="submit" disabled={loading} className="w-full py-3 bg-white text-primary font-bold rounded-lg hover:bg-slate-100 disabled:opacity-50 transition-all shadow-lg transform hover:-translate-y-0.5">
                            {loading ? 'Masuk...' : 'Masuk'}
                        </button>
                    </form>

                    <p className="text-center text-blue-300/60 text-xs mt-6">
                        Default: admin / admin123
                    </p>
                </div>
            </div>
        </div>
    )
}
