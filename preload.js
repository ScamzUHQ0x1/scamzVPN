const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('scamzAPI', {
    sendControl: (action) => ipcRenderer.send('window-control', action),
    getServers: () => ipcRenderer.invoke('get-servers'),
    controlVPN: (opts) => ipcRenderer.invoke('vpn-control', opts),
    runSpeedtest: () => ipcRenderer.invoke('run-speedtest'),
});