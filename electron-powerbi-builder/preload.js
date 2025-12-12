/**
 * Electron Preload Script
 * Exposes safe IPC methods to renderer process
 */

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('powerbi', {
  navigateToPowerBI: () => ipcRenderer.invoke('navigate-to-powerbi'),
  refreshPage: () => ipcRenderer.invoke('refresh-page'),
  clickDataPaneSearch: () => ipcRenderer.invoke('click-data-pane-search'),
  expandTable: (tableName) => ipcRenderer.invoke('expand-table', tableName),
  searchField: (fieldName) => ipcRenderer.invoke('search-field', fieldName),
  dragFieldToCanvas: (fieldName, x, y) => ipcRenderer.invoke('drag-field-to-canvas', fieldName, x, y),
  createLineChartAuto: () => ipcRenderer.invoke('create-line-chart-auto')
});

console.log('✅ Preload script loaded - Power BI automation API ready!');


