const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  saveActivity: (data) => ipcRenderer.send('save-activity', data),
  getActivities: () => ipcRenderer.invoke('get-activities')
})
