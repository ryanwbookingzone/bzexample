/**
 * Electron Main Process - Power BI Dashboard Builder
 * NO RESTRICTIONS! Full automation access!
 */

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  console.log('🚀 Starting Power BI Dashboard Builder...');
  
  mainWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false,        // ← DISABLE ALL SECURITY!
      allowRunningInsecureContent: true,
      preload: path.join(__dirname, 'preload.js'),
      partition: 'persist:powerbi' // ← PERSIST COOKIES/SESSION!
    },
    icon: path.join(__dirname, 'icon.png')
  });

  // Disable all web security features
  mainWindow.webContents.session.webRequest.onBeforeSendHeaders((details, callback) => {
    details.requestHeaders['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    callback({ requestHeaders: details.requestHeaders });
  });

  // Handle navigation events
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.log(`❌ Failed to load: ${errorDescription} (${errorCode})`);
    console.log(`URL: ${validatedURL}`);
    // Don't close window on navigation errors
    event.preventDefault();
  });

  mainWindow.webContents.on('did-finish-load', () => {
    console.log('✅ Page loaded successfully!');
  });

  // Prevent window from closing unexpectedly
  mainWindow.on('close', (event) => {
    console.log('🛑 Window close requested');
  });

  // Load control panel first
  mainWindow.loadFile('index.html');
  
  // Open DevTools
  mainWindow.webContents.openDevTools();
  
  console.log('✅ Window created!');
}

// IPC Handlers
ipcMain.handle('navigate-to-powerbi', async () => {
  console.log('🌐 Navigating to Power BI...');
  
  try {
    // First, just load Power BI home to establish session
    await mainWindow.loadURL('https://app.powerbi.com');
    
    console.log('✅ Loaded Power BI home');
    
    return { 
      success: true, 
      message: 'Power BI loaded! Please log in if needed, then navigate to your report manually.' 
    };
  } catch (error) {
    console.error('Navigation error:', error);
    return { 
      success: false, 
      message: `Navigation failed: ${error.message}` 
    };
  }
});

ipcMain.handle('refresh-page', async () => {
  console.log('🔄 Refreshing page...');
  
  try {
    mainWindow.webContents.reload();
    console.log('✅ Page refreshed');
    
    return { 
      success: true, 
      message: 'Page refreshed successfully!' 
    };
  } catch (error) {
    console.error('Refresh error:', error);
    return { 
      success: false, 
      message: `Refresh failed: ${error.message}` 
    };
  }
});

ipcMain.handle('click-data-pane-search', async () => {
  console.log('🔍 Clicking Data pane search...');
  
  const result = await mainWindow.webContents.executeJavaScript(`
    (function() {
      // Access ALL frames (no restrictions!)
      const frames = Array.from(document.querySelectorAll('iframe'));
      
      for (let iframe of frames) {
        try {
          const doc = iframe.contentDocument || iframe.contentWindow.document;
          const searchInput = doc.querySelector('[aria-label*="Search"] input, [placeholder*="Search"] input, .data-pane-search');
          
          if (searchInput) {
            searchInput.focus();
            searchInput.click();
            return { success: true, message: 'Data pane search clicked!' };
          }
        } catch (e) {
          // Try next frame
        }
      }
      
      return { success: false, message: 'Could not find search box' };
    })();
  `);
  
  return result;
});

ipcMain.handle('expand-table', async (event, tableName) => {
  console.log(`📂 Expanding table "${tableName}"...`);
  
  const result = await mainWindow.webContents.executeJavaScript(`
    (function() {
      const frames = Array.from(document.querySelectorAll('iframe'));
      
      for (let iframe of frames) {
        try {
          const doc = iframe.contentDocument || iframe.contentWindow.document;
          const tableElements = doc.querySelectorAll('[title="${tableName}"], .table-name');
          
          for (let elem of tableElements) {
            if (elem.textContent.includes("${tableName}")) {
              const chevron = elem.parentElement?.querySelector('[data-icon-name="ChevronRight"]');
              if (chevron) {
                chevron.click();
                return { success: true, message: 'Table expanded!' };
              }
            }
          }
        } catch (e) {
          // Try next frame
        }
      }
      
      return { success: false, message: 'Could not find table' };
    })();
  `);
  
  return result;
});

ipcMain.handle('search-field', async (event, fieldName) => {
  console.log(`🔎 Searching for field "${fieldName}"...`);
  
  const result = await mainWindow.webContents.executeJavaScript(`
    (function() {
      const frames = Array.from(document.querySelectorAll('iframe'));
      
      for (let iframe of frames) {
        try {
          const doc = iframe.contentDocument || iframe.contentWindow.document;
          const searchInput = doc.querySelector('[aria-label*="Search"] input, [placeholder*="Search"] input');
          
          if (searchInput) {
            searchInput.value = "${fieldName}";
            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
            searchInput.dispatchEvent(new Event('change', { bubbles: true }));
            return { success: true, message: 'Field searched!' };
          }
        } catch (e) {
          // Try next frame
        }
      }
      
      return { success: false, message: 'Could not find search box' };
    })();
  `);
  
  return result;
});

ipcMain.handle('drag-field-to-canvas', async (event, fieldName, targetX, targetY) => {
  console.log(`🎯 Dragging field "${fieldName}" to (${targetX}, ${targetY})...`);
  
  const result = await mainWindow.webContents.executeJavaScript(`
    (function() {
      const frames = Array.from(document.querySelectorAll('iframe'));
      
      for (let iframe of frames) {
        try {
          const doc = iframe.contentDocument || iframe.contentWindow.document;
          const fieldElement = doc.querySelector('[title="${fieldName}"], [data-field="${fieldName}"]');
          
          if (fieldElement) {
            // Simulate drag and drop
            const rect = fieldElement.getBoundingClientRect();
            
            fieldElement.dispatchEvent(new DragEvent('dragstart', {
              bubbles: true,
              cancelable: true,
              clientX: rect.left + rect.width / 2,
              clientY: rect.top + rect.height / 2
            }));
            
            // Wait a bit
            setTimeout(() => {
              const target = doc.elementFromPoint(${targetX}, ${targetY});
              if (target) {
                target.dispatchEvent(new DragEvent('drop', {
                  bubbles: true,
                  cancelable: true,
                  clientX: ${targetX},
                  clientY: ${targetY}
                }));
              }
            }, 100);
            
            return { success: true, message: 'Field dragged!' };
          }
        } catch (e) {
          // Try next frame
        }
      }
      
      return { success: false, message: 'Could not find field' };
    })();
  `);
  
  return result;
});

ipcMain.handle('create-line-chart-auto', async () => {
  console.log('📈 Creating Line Chart automatically...');
  
  try {
    // Step 1: Click search
    await ipcMain.emit('click-data-pane-search');
    await sleep(500);
    
    // Step 2: Search for created_at
    await ipcMain.emit('search-field', null, 'created_at');
    await sleep(1000);
    
    // Step 3: Drag created_at
    await ipcMain.emit('drag-field-to-canvas', null, 'created_at', 400, 400);
    await sleep(1000);
    
    // Step 4: Clear search
    await ipcMain.emit('search-field', null, '');
    await sleep(500);
    
    // Step 5: Search for total_amount
    await ipcMain.emit('search-field', null, 'total_amount');
    await sleep(1000);
    
    // Step 6: Drag total_amount
    await ipcMain.emit('drag-field-to-canvas', null, 'total_amount', 400, 400);
    
    return { success: true, message: 'Line Chart created!' };
  } catch (error) {
    return { success: false, message: error.message };
  }
});

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

console.log('✅ Electron Power BI Builder ready!');


