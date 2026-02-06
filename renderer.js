const addBtn = document.getElementById('addBtn')
const formArea = document.getElementById('formArea')
const saveBtn = document.getElementById('saveBtn')

addBtn.addEventListener('click', () => {
  formArea.style.display = 'block'
})

saveBtn.addEventListener('click', () => {
  const tanggal = document.getElementById('tanggal').value
  const aktivitas = document.getElementById('aktivitas').value
  const deskripsi = document.getElementById('deskripsi').value

  if (!tanggal || !aktivitas) {
    alert('Tanggal dan aktivitas wajib diisi!')
    return
  }

  const yakin = confirm('Simpan aktivitas ini?')
  if (!yakin) return

  window.api.saveActivity({
    tanggal,
    aktivitas,
    deskripsi
  })

  alert('✅ Aktivitas berhasil disimpan')
})

async function loadActivities() {
  const data = await window.api.getActivities()
  const table = document.getElementById('activityTable')

  table.innerHTML = ''

  data.forEach(item => {
    const row = document.createElement('tr')

    row.innerHTML = `
      <td>${item.tanggal}</td>
      <td>${item.aktivitas}</td>
      <td>${item.deskripsi || ''}</td>
    `

    table.appendChild(row)
  })
}

window.api.saveActivity({ tanggal, aktivitas, deskripsi })
loadActivities()
