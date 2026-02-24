// API-based data store — all CRUD operations call the Express.js backend
// which stores data in MariaDB

const API = '/api'

// ── Helper ──────────────────────────────────────────────────────────────
async function request(path, options = {}) {
    const token = localStorage.getItem('auth_token')
    const headers = { 'Content-Type': 'application/json', ...options.headers }
    if (token) headers['Authorization'] = `Bearer ${token}`

    const res = await fetch(`${API}${path}`, { ...options, headers })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Request failed')
    return data
}

// ── Init (no-op for API mode, seed data lives in DB) ────────────────────
export function initStore() {
    // Nothing to initialize — migration script handles seeding
}

// ── News CRUD ───────────────────────────────────────────────────────────
export const News = {
    getAll: () => request('/news'),
    getById: (id) => request(`/news/${id}`),
    create: (item) => request('/news', { method: 'POST', body: JSON.stringify(item) }),
    update: (id, data) => request(`/news/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => request(`/news/${id}`, { method: 'DELETE' }),
}

// ── PPDB CRUD ───────────────────────────────────────────────────────────
export const PPDB = {
    getAll: () => request('/ppdb'),
    getById: (id) => request(`/ppdb/${id}`),
    getByRegNumber: (regNumber) => request(`/ppdb/search?regNumber=${encodeURIComponent(regNumber)}`).catch(() => null),
    create: (item) => request('/ppdb', { method: 'POST', body: JSON.stringify(item) }),
    updateStatus: (id, status, response) => request(`/ppdb/${id}/status`, { method: 'PUT', body: JSON.stringify({ status, response }) }),
    delete: (id) => request(`/ppdb/${id}`, { method: 'DELETE' }),
}

// ── Alumni CRUD ─────────────────────────────────────────────────────────
export const Alumni = {
    getAll: () => request('/alumni'),
    create: (item) => request('/alumni', { method: 'POST', body: JSON.stringify(item) }),
    delete: (id) => request(`/alumni/${id}`, { method: 'DELETE' }),
}

// ── Profile ─────────────────────────────────────────────────────────────
export const Profile = {
    get: () => request('/profile'),
    update: (data) => request('/profile', { method: 'PUT', body: JSON.stringify(data) }),
}

// ── Stats CRUD ──────────────────────────────────────────────────────────
export const Stats = {
    getAll: () => request('/stats'),
    create: (item) => request('/stats', { method: 'POST', body: JSON.stringify(item) }),
    update: (id, data) => request(`/stats/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => request(`/stats/${id}`, { method: 'DELETE' }),
}

// ── Users CRUD ──────────────────────────────────────────────────────────
export const Users = {
    getAll: () => request('/users'),
    getById: (id) => request(`/users/${id}`),
    create: (item) => request('/users', { method: 'POST', body: JSON.stringify(item) }),
    update: (id, data) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => request(`/users/${id}`, { method: 'DELETE' }),
}

export const ROLE_LABELS = { admin: 'Admin', guru: 'Guru', siswa: 'Siswa' }
export const ROLE_COLORS = {
    admin: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    guru: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    siswa: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
}

// ── Auth ────────────────────────────────────────────────────────────────
export const Auth = {
    login: async (username, password) => {
        try {
            const data = await request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ username, password }),
            })
            if (data.token) {
                localStorage.setItem('auth_token', data.token)
                localStorage.setItem('auth_user', JSON.stringify(data.user))
            }
            return data.success
        } catch {
            return false
        }
    },
    logout: () => {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
    },
    isLoggedIn: () => !!localStorage.getItem('auth_token'),
}

// ── Export CSV helper ───────────────────────────────────────────────────
export function exportCSV(data, filename) {
    if (!data.length) return
    const headers = Object.keys(data[0])
    const csv = [
        headers.join(','),
        ...data.map((row) => headers.map((h) => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(',')),
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${filename}.csv`
    a.click()
    URL.revokeObjectURL(url)
}

// Status helpers (same as before)
export const STATUS_LABELS = { 1: 'Diverifikasi', 2: 'Diterima', 3: 'Ditolak' }
export const STATUS_COLORS = {
    1: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    2: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    3: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
}
