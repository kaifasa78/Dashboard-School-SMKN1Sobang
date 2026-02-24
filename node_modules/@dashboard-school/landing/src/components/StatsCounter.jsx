import { useState, useEffect } from 'react'
import { Stats } from '../store'

export default function StatsCounter() {
    const [stats, setStats] = useState([])

    useEffect(() => {
        Stats.getAll()
            .then((data) => setStats(data))
            .catch(() => {
                // Fallback to default stats if API fails
                setStats([
                    { icon: 'groups', value: '500+', label: 'Siswa Aktif' },
                    { icon: 'local_library', value: '50+', label: 'Guru Berdedikasi' },
                    { icon: 'school', value: '1000+', label: 'Alumni Sukses' },
                    { icon: 'emoji_events', value: '15+', label: 'Penghargaan Nasional' },
                ])
            })
    }, [])

    if (stats.length === 0) return null

    return (
        <section className="py-12 bg-white dark:bg-background-dark relative -mt-16 z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                        <div
                            key={stat.id || stat.label}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 flex items-center space-x-4 transform hover:-translate-y-1 transition-transform duration-300"
                        >
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
                                <span className="material-icons-outlined text-3xl">{stat.icon}</span>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
