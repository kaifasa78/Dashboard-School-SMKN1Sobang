export default function PrincipalWelcome() {
    return (
        <section id="profil" className="py-20 bg-background-light dark:bg-background-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 relative group">
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary to-teal-400 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0PEDX_Cmkfk-6h9mNvgRXOz7urIOkPMilgztmnFxkzUh2Kev2miFN6gTpIvBhIpk5bnPe8cuoCan5xcFjHvhh8oWCkrpMcGIiCc5mEPtwmFMIQvewE2zq3urPqYU-5OxfMXgqteWVOnV4iyrZhj1G1ZTjGm19T_qsiThDdHmFK0UbjC22zoAcCpVWvN-xEebf0HgSrpoK34odg3dHeTT1zmo-QQvA8UHwFfpnbPEHduX0NQdHkDKe0JkUMrEBhMNDlpBmJmzvpd8"
                                alt="Principal of SMA Nusantara smiling professionally"
                                className="w-full h-full object-cover transform transition duration-700 hover:scale-105"
                            />
                        </div>
                        <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-lg shadow-lg">
                            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                                Aminuddin, M.Pd
                            </h4>
                            <p className="text-primary text-sm font-medium">Kepala Sekolah SMKN 1 Sobang</p>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        <div className="inline-flex items-center space-x-2 text-primary font-bold uppercase tracking-wider text-sm">
                            <span className="w-8 h-[2px] bg-primary"></span>
                            <span>Sambutan Kepala Sekolah</span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                            Membangun Masa Depan Gemilang
                        </h2>

                        <div className="relative pl-6 border-l-4 border-primary/30">
                            <span className="material-icons-outlined absolute -top-4 -left-4 text-4xl text-primary/20">
                                format_quote
                            </span>
                            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed italic">
                                &ldquo;SMKN 1 Sobang berkomitmen untuk tidak hanya mencetak siswa yang cerdas
                                secara akademis, tetapi juga memiliki integritas moral yang tinggi. Kami percaya
                                bahwa pendidikan adalah jembatan menuju masa depan yang lebih baik, dan kami siap
                                mengantarkan putra-putri Anda menuju gerbang kesuksesan.&rdquo;
                            </p>
                        </div>

                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            Kami menyediakan fasilitas modern dan kurikulum yang adaptif terhadap perkembangan
                            zaman, didukung oleh tenaga pengajar profesional yang siap membimbing siswa menggali
                            potensi terbaik mereka.
                        </p>

                        <div className="pt-4">
                            <button className="text-primary hover:text-primary-dark font-semibold inline-flex items-center group">
                                Baca Selengkapnya
                                <span className="material-icons-outlined ml-2 transform group-hover:translate-x-1 transition-transform">
                                    arrow_forward
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
