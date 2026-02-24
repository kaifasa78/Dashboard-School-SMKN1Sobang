import { Link } from 'react-router-dom'

export default function CallToAction() {
    return (
        <section className="py-16 bg-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-teal-400 opacity-20 rounded-full blur-3xl"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h2 className="text-3xl font-bold text-white mb-4">
                    Siap Bergabung dengan Keluarga Besar SMKN 1 Sobang?
                </h2>
                <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                    Jangan lewatkan kesempatan untuk menjadi bagian dari sekolah berprestasi. Daftarkan diri
                    Anda sekarang juga.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/ppdb/daftar" className="px-8 py-3 bg-white text-primary font-bold rounded-lg shadow-lg hover:shadow-xl hover:bg-slate-100 transition-all transform hover:-translate-y-0.5">
                        Daftar Sekarang
                    </Link>
                    <Link to="/profil" className="px-8 py-3 bg-primary-dark border border-blue-400 text-white font-bold rounded-lg shadow-lg hover:bg-blue-800 transition-all">
                        Hubungi Kami
                    </Link>
                </div>
            </div>
        </section>
    )
}
