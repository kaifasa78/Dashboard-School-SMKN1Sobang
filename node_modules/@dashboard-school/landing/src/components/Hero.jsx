import { Link } from 'react-router-dom'

export default function Hero() {
    return (
        <section className="relative bg-background-dark min-h-[600px] flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFl_CzZdC4-1q61yCAUMmymaFw40Eks2CH5Xh-MUsuEoiupVf5J9g-DNDm3psUx17vjmoj_1xcxe_XqTABSB7rcICJDO_ITEh8TvKUg2kMGcQBmV6P6ITtUpRcGUYxY3CtfV5eH6ACs6hcpZqHzA18sS1J9Pc6T2w4OYG4fJGWfFZodP6tE2TCexiOOhN2rV8yFRCkb1GPpZe9DfAzYoSTzNu3yG5HBTw3p87Om7aehprZYhTCII3LDfGTVrRV3iBw8CQSPRt2xTI"
                    alt="Modern school campus building exterior"
                    className="w-full h-full object-cover object-center"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 hero-gradient opacity-90"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center lg:text-left">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        {/* PPDB Badge */}
                        <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-4">
                            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                            Pendaftaran PPDB Telah Dibuka
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            SELAMAT DATANG DI <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-teal-200">
                                SMKN 1 Sobang
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
                            Mewujudkan generasi unggul, berkarakter, dan berdaya saing global
                            melalui pendidikan berkualitas dan inovasi berkelanjutan.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                            <Link
                                to="/ppdb/daftar"
                                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-semibold rounded-lg text-primary bg-white hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                <span className="material-icons-outlined mr-2">app_registration</span>
                                Daftar PPDB
                            </Link>
                            <Link
                                to="/profil"
                                className="inline-flex items-center justify-center px-8 py-4 border border-white text-base font-semibold rounded-lg text-white hover:bg-white/10 transition-all backdrop-blur-sm"
                            >
                                <span className="material-icons-outlined mr-2">school</span>
                                Lihat Profil
                            </Link>
                        </div>
                    </div>

                    {/* Decorative blobs */}
                    <div className="hidden lg:block relative">
                        <div className="absolute -top-10 -right-10 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                        <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
