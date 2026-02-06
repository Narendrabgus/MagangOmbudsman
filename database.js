const sqlite3 = require('sqlite3').verbose()
const path = require('path')

// lokasi file database
const dbPath = path.join(__dirname, 'activity.db')

// buka / buat database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Gagal membuka database:', err.message)
  } else {
    console.log('Database SQLite siap digunakan')
  }
})

// buat tabel jika belum ada
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tanggal TEXT NOT NULL,
      aktivitas TEXT NOT NULL,
      deskripsi TEXT
    )
  `)
})

module.exports = db
