import mysql from 'mysql2/promise'
import dotenv from 'dotenv'
dotenv.config()

const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'db_sobang',
})

// Add role column
try {
    await conn.query("ALTER TABLE users ADD COLUMN role ENUM('admin','guru','siswa') DEFAULT 'guru' AFTER name")
    console.log('✅ Column "role" added to users table')
} catch (e) {
    if (e.code === 'ER_DUP_FIELDNAME') {
        console.log('ℹ️  Column "role" already exists')
    } else {
        console.error('❌ Error:', e.message)
    }
}

// Set existing admin user to role 'admin'
try {
    const [result] = await conn.query("UPDATE users SET role = 'admin' WHERE username = 'admin'")
    console.log(`✅ Set admin role for ${result.affectedRows} user(s)`)
} catch (e) {
    console.error('❌ Error setting admin role:', e.message)
}

await conn.end()
process.exit(0)
