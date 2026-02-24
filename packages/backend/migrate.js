import mysql from 'mysql2/promise'
import md5 from 'md5'
import dotenv from 'dotenv'

dotenv.config()

const DB = {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
}

const DB_NAME = process.env.DB_NAME || 'db_sobang'

async function migrate() {
    // Connect without specifying database first (it may not exist yet)
    const conn = await mysql.createConnection(DB)

    console.log('🔧 Creating database if not exists...')
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`)
    await conn.query(`USE \`${DB_NAME}\``)

    // ── Create tables ───────────────────────────────────────────────────

    console.log('📦 Creating tables...')

    await conn.query(`
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            password VARCHAR(32) NOT NULL,
            name VARCHAR(100),
            role ENUM('admin','guru','siswa') DEFAULT 'guru',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `)

    await conn.query(`
        CREATE TABLE IF NOT EXISTS news (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            content TEXT NOT NULL,
            badge VARCHAR(50),
            badge_color VARCHAR(50),
            image TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `)

    await conn.query(`
        CREATE TABLE IF NOT EXISTS ppdb (
            id INT AUTO_INCREMENT PRIMARY KEY,
            reg_number VARCHAR(20) UNIQUE NOT NULL,
            name VARCHAR(100) NOT NULL,
            nik VARCHAR(16),
            birth_place VARCHAR(100),
            birth_date DATE,
            gender ENUM('Laki-laki','Perempuan'),
            address TEXT,
            school_origin VARCHAR(200),
            nisn VARCHAR(20),
            avg_score DECIMAL(5,2),
            status TINYINT DEFAULT 1,
            response TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `)

    await conn.query(`
        CREATE TABLE IF NOT EXISTS alumni (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            graduation_year SMALLINT NOT NULL,
            job VARCHAR(200),
            phone VARCHAR(20),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `)

    await conn.query(`
        CREATE TABLE IF NOT EXISTS profile (
            id INT PRIMARY KEY DEFAULT 1,
            school_name VARCHAR(200),
            visi TEXT,
            misi JSON,
            history TEXT,
            principal_name VARCHAR(100),
            principal_title VARCHAR(200),
            principal_message TEXT
        )
    `)

    await conn.query(`
        CREATE TABLE IF NOT EXISTS stats (
            id INT AUTO_INCREMENT PRIMARY KEY,
            icon VARCHAR(50) NOT NULL,
            value VARCHAR(50) NOT NULL,
            label VARCHAR(100) NOT NULL,
            sort_order INT DEFAULT 0
        )
    `)

    // ── Seed data (only if tables are empty) ────────────────────────────

    console.log('🌱 Seeding data...')

    // Admin user (password: admin123, hashed with MD5)
    const [existingUsers] = await conn.query('SELECT COUNT(*) as count FROM users')
    if (existingUsers[0].count === 0) {
        await conn.query(
            'INSERT INTO users (username, password, name) VALUES (?, ?, ?)',
            ['admin', md5('admin123'), 'Administrator']
        )
        console.log('   ✅ Admin user created (admin / admin123)')
    }

    // News
    const [existingNews] = await conn.query('SELECT COUNT(*) as count FROM news')
    if (existingNews[0].count === 0) {
        const newsData = [
            ['Juara 1 Olimpiade Sains Nasional', 'Tim Sains SMKN 1 Sobang berhasil membawa pulang medali emas dalam ajang bergengsi tingkat nasional. Prestasi ini membuktikan kualitas pendidikan di sekolah kami yang terus berkembang.', 'PRESTASI', 'bg-primary', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZCMLotIqHzz7pS3xjE-j3d5fN73VGC-Aik6vF0mAPa6GjfT451F_nyfDnRhfvpCVuZdB6D14AuCBNmS3rwo-Fg9WrvdzOSP1EAIzdqFiPkx87dqWbqFDYRsrQgzntDnGFsXm9yjpkSKS_yNVd8nrhzfS1veh3684wyKlHOO3Y4aLOZRWgBlmVqFGtEwSEuxY6GxZ8Ii-8QyJQeBrgRULnjnW3jVjj6dDON_YohKlzPSH3zjYbBao2U86we_-xV2L9_jryPzYP6rw'],
            ['Penerimaan Peserta Didik Baru (PPDB) 2026', 'Informasi lengkap mengenai jadwal, persyaratan, dan alur pendaftaran siswa baru tahun ajaran 2026/2027. Pendaftaran dibuka mulai 1 Juni hingga 30 Juli 2026.', 'AKADEMIK', 'bg-teal-500', 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8CII9ZH4GQXq6Dj9lv9-OAKlr6HT31JwPAt4FIW6gt2Wa3sWooIUbvAx9MBNWkpvXzvWoWn7bbqfBb8foC-mZvnYKZVK6c61T1aWm3F2B1BgW5tqa73g0EoNvsf6fvbzoDClA6j-9GmPNKmnhYgwYf9SH2MY57irnZENvD_0y239few0tcg5-gcFgLqMh3tzsjxROkEyLBExi_kKspwoRYutQEtimhiKt7cSxmR5sLzVEj6TOwnqmHX9y8pfxHRRGy7QXOoayI_o'],
            ['Kunjungan Industri ke Tech Valley', 'Siswa kelas XII melakukan kunjungan belajar ke perusahaan teknologi terkemuka untuk mendapatkan wawasan karir dan pengalaman langsung dari dunia industri.', 'KEGIATAN', 'bg-orange-500', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMCj3vyW_cXLmu7VwQoDohzI1hZHJMyX_7JujiOjceZPA7f8LAJ7ooFw1uyOaV5ZsgzszJUwhoTsth3PDJz3sqN0KTlAKpomtLzf8e6daFGtFxRb37-SWi9GAn0bi2pK17AmoUVQw-wZaysqDLqPiPRf1iwC0F6sqmdpfgzvN1c1QL0hVLpMHZ3XmB-4FD6GGFfjyAYx88cFnD-R0fyF1L8hmE5mAzNo-SL9kUre6O6EhHclWB6fv6V5kZOxheTjsrdt15jxE2j0k'],
            ['Workshop Coding untuk Siswa Kelas XI', 'Dalam rangka mempersiapkan siswa menghadapi era digital, SMKN 1 Sobang mengadakan workshop intensif pemrograman selama 3 hari yang diikuti oleh seluruh siswa kelas XI jurusan TKJ.', 'KEGIATAN', 'bg-orange-500', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMCj3vyW_cXLmu7VwQoDohzI1hZHJMyX_7JujiOjceZPA7f8LAJ7ooFw1uyOaV5ZsgzszJUwhoTsth3PDJz3sqN0KTlAKpomtLzf8e6daFGtFxRb37-SWi9GAn0bi2pK17AmoUVQw-wZaysqDLqPiPRf1iwC0F6sqmdpfgzvN1c1QL0hVLpMHZ3XmB-4FD6GGFfjyAYx88cFnD-R0fyF1L8hmE5mAzNo-SL9kUre6O6EhHclWB6fv6V5kZOxheTjsrdt15jxE2j0k'],
        ]
        for (const n of newsData) {
            await conn.query('INSERT INTO news (title, content, badge, badge_color, image) VALUES (?, ?, ?, ?, ?)', n)
        }
        console.log('   ✅ News seeded')
    }

    // PPDB
    const [existingPpdb] = await conn.query('SELECT COUNT(*) as count FROM ppdb')
    if (existingPpdb[0].count === 0) {
        const ppdbData = [
            ['PPDB-2026-00001', 'Ahmad Fajar Nugroho', '3201234567890001', 'Jakarta', '2010-05-15', 'Laki-laki', 'Jl. Merdeka No. 45, Lebak', 'SMP Negeri 1 Jakarta', '0012345678', 85.5, 1],
            ['PPDB-2026-00002', 'Siti Aisyah Putri', '3201234567890002', 'Bandung', '2010-08-22', 'Perempuan', 'Jl. Asia Afrika No. 12, Bandung', 'SMP Negeri 3 Bandung', '0012345679', 90.2, 2],
            ['PPDB-2026-00003', 'Budi Hartono', '3201234567890003', 'Surabaya', '2010-03-10', 'Laki-laki', 'Jl. Pahlawan No. 8, Surabaya', 'SMP Negeri 5 Surabaya', '0012345680', 78.8, 1],
            ['PPDB-2026-00004', 'Dewi Anggraini', '3201234567890004', 'Semarang', '2010-11-30', 'Perempuan', 'Jl. Pemuda No. 20, Semarang', 'SMP Negeri 2 Semarang', '0012345681', 72.0, 3],
            ['PPDB-2026-00005', 'Rizky Maulana', '3201234567890005', 'Lebak', '2010-07-18', 'Laki-laki', 'Jl. Raya Sobang No. 3, Lebak', 'SMP Negeri 1 Sobang', '0012345682', 88.0, 2],
        ]
        for (const p of ppdbData) {
            await conn.query('INSERT INTO ppdb (reg_number, name, nik, birth_place, birth_date, gender, address, school_origin, nisn, avg_score, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', p)
        }
        console.log('   ✅ PPDB seeded')
    }

    // Alumni
    const [existingAlumni] = await conn.query('SELECT COUNT(*) as count FROM alumni')
    if (existingAlumni[0].count === 0) {
        const alumniData = [
            ['Siti Rahma', 2020, 'Dokter — RS Harapan Kita', '08123456701'],
            ['Budi Santoso', 2019, 'Software Engineer — Tokopedia', '08123456702'],
            ['Dewi Lestari', 2018, 'Guru — SDN 01 Sobang', '08123456703'],
            ['Rizky Pratama', 2017, 'Wiraswasta', '08123456704'],
            ['Anisa Putri', 2020, 'Mahasiswa S2 — Universitas Indonesia', '08123456705'],
            ['Fajar Hidayat', 2016, 'PNS — Kemendikbud', '08123456706'],
            ['Nurul Aini', 2019, 'Desainer Grafis — Freelance', '08123456707'],
            ['Hendra Wijaya', 2015, 'Dosen — UNPAD', '08123456708'],
        ]
        for (const a of alumniData) {
            await conn.query('INSERT INTO alumni (name, graduation_year, job, phone) VALUES (?, ?, ?, ?)', a)
        }
        console.log('   ✅ Alumni seeded')
    }

    // Profile
    const [existingProfile] = await conn.query('SELECT COUNT(*) as count FROM profile')
    if (existingProfile[0].count === 0) {
        await conn.query(
            'INSERT INTO profile (id, school_name, visi, misi, history, principal_name, principal_title, principal_message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [
                1,
                'SMKN 1 Sobang',
                'Menjadi sekolah unggulan yang mencetak generasi berkarakter, kreatif, dan berdaya saing global.',
                JSON.stringify([
                    'Menyelenggarakan pembelajaran yang inovatif dan berbasis teknologi',
                    'Mengembangkan potensi siswa secara optimal melalui kegiatan akademik dan non-akademik',
                    'Membangun karakter siswa berbasis nilai-nilai Pancasila dan kearifan lokal',
                    'Menjalin kerjasama dengan dunia industri untuk meningkatkan kompetensi lulusan',
                ]),
                'SMKN 1 Sobang didirikan pada tahun 2005 dengan semangat untuk menyediakan pendidikan kejuruan berkualitas bagi masyarakat Lebak, Banten. Sejak berdiri, sekolah ini terus berkembang dan telah meluluskan ribuan siswa yang kini berkarya di berbagai bidang.',
                'Aminuddin, M.Pd',
                'Kepala Sekolah SMKN 1 Sobang',
                'SMKN 1 Sobang berkomitmen untuk tidak hanya mencetak siswa yang cerdas secara akademis, tetapi juga memiliki integritas moral yang tinggi.',
            ]
        )
        console.log('   ✅ Profile seeded')
    }

    // Stats
    const [existingStats] = await conn.query('SELECT COUNT(*) as count FROM stats')
    if (existingStats[0].count === 0) {
        const statsData = [
            ['groups', '500+', 'Siswa Aktif', 1],
            ['local_library', '50+', 'Guru Berdedikasi', 2],
            ['school', '1000+', 'Alumni Sukses', 3],
            ['emoji_events', '15+', 'Penghargaan Nasional', 4],
        ]
        for (const s of statsData) {
            await conn.query('INSERT INTO stats (icon, value, label, sort_order) VALUES (?, ?, ?, ?)', s)
        }
        console.log('   ✅ Stats seeded')
    }

    console.log('\n🎉 Migration complete!')
    await conn.end()
    process.exit(0)
}

migrate().catch((err) => {
    console.error('❌ Migration failed:', err)
    process.exit(1)
})
