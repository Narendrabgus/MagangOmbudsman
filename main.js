require('./database')

const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  win.loadFile('index.html')
}

const { ipcMain } = require('electron')
const db = require('./database')

ipcMain.on('save-activity', (event, data) => {
  const { tanggal, aktivitas, deskripsi } = data

  const sql = `
    INSERT INTO activities (tanggal, aktivitas, deskripsi)
    VALUES (?, ?, ?)
  `

  db.run(sql, [tanggal, aktivitas, deskripsi], function (err) {
    if (err) {
      console.error('❌ Gagal menyimpan data:', err.message)
    } else {
      console.log('✅ Data berhasil disimpan dengan ID:', this.lastID)
    }
  })
})


app.whenReady().then(() => {
  createWindow()
})

ipcMain.handle('get-activities', async () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM activities ORDER BY id DESC', [], (err, rows) => {
      if (err) {
        reject(err)
      } else {
        resolve(rows)
      }
    })
  })
})
