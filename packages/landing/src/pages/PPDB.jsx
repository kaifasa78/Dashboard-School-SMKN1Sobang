import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function PPDBPage() {
    return (
        <section className="py-20 bg-white dark:bg-slate-900 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">
                        Tahun Ajaran 2026/2027
                    </span>
                    <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                        Penerimaan Peserta Didik Baru
                    </h1>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
                        Daftarkan diri Anda untuk menjadi bagian dari keluarga besar SMKN 1 Sobang.
                    </p>
                </div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-background-light dark:bg-slate-800 rounded-xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary w-fit mb-4">
                            <span className="material-icons-outlined text-3xl">calendar_today</span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">Periode Pendaftaran</h3>
                        <p className="text-slate-500 dark:text-slate-400">1 Juni 2026 — 30 Juli 2026</p>
                    </div>
                    <div className="bg-background-light dark:bg-slate-800 rounded-xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary w-fit mb-4">
                            <span className="material-icons-outlined text-3xl">description</span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">Persyaratan</h3>
                        <ul className="text-slate-500 dark:text-slate-400 text-sm space-y-1">
                            <li>• Foto 3x4 (JPG, maks 2MB)</li>
                            <li>• Scan Akta Kelahiran</li>
                            <li>• Scan Kartu Keluarga</li>
                            <li>• Scan Rapor Semester terakhir</li>
                        </ul>
                    </div>
                    <div className="bg-background-light dark:bg-slate-800 rounded-xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary w-fit mb-4">
                            <span className="material-icons-outlined text-3xl">phone</span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">Informasi</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            Hubungi (021) 1234-5678<br />
                            Senin – Jumat, 08.00 – 15.00 WIB
                        </p>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/ppdb/daftar"
                        className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg text-white bg-primary hover:bg-primary-dark transition-all shadow-lg shadow-primary/30 transform hover:-translate-y-0.5"
                    >
                        <span className="material-icons-outlined mr-2">app_registration</span>
                        Daftar Sekarang
                    </Link>
                    <Link
                        to="/ppdb/status"
                        className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg text-slate-700 dark:text-white border-2 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                    >
                        <span className="material-icons-outlined mr-2">search</span>
                        Cek Status Pendaftaran
                    </Link>
                </div>
            </div>
        </section>
    )
}
