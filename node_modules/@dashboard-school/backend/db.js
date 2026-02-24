import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'db_sobang',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
})

// Test connection on import
pool.getConnection()
    .then((conn) => {
        console.log('✅ MariaDB connected —', process.env.DB_NAME)
        conn.release()
    })
    .catch((err) => {
        console.error('❌ MariaDB connection failed:', err.message)
    })

export default pool
