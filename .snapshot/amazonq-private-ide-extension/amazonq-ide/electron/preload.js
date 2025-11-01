const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    readFile: (filePath) => ipcRenderer.invoke('read-file', filePath),
    writeFile: (filePath, content) => ipcRenderer.invoke('write-file', filePath, content),
    readDirectory: (dirPath) => ipcRenderer.invoke('read-directory', dirPath),
    createFile: (filePath) => ipcRenderer.invoke('create-file', filePath),
    deletePath: (targetPath) => ipcRenderer.invoke('delete-path', targetPath),
    onFolderOpened: (callback) => ipcRenderer.on('folder-opened', (event, path) => callback(path)),
    onFileOpened: (callback) => ipcRenderer.on('file-opened', (event, data) => callback(data)),
    onSaveFile: (callback) => ipcRenderer.on('save-file', () => callback())
});
