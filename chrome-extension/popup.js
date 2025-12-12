/**
 * Popup Script - UI for the extension
 */

const status = document.getElementById('status');

function updateStatus(message) {
  status.textContent = message;
  console.log(message);
}

async function sendMessageToContent(action, data = {}) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab || !tab.id) {
      updateStatus('❌ No active tab found');
      return;
    }
    
    const response = await chrome.tabs.sendMessage(tab.id, { action, ...data });
    return response;
  } catch (error) {
    updateStatus(`❌ Error: ${error.message}`);
    console.error(error);
  }
}

// Click Data Pane Search
document.getElementById('clickSearch').addEventListener('click', async () => {
  updateStatus('🔍 Clicking Data pane search...');
  const result = await sendMessageToContent('clickDataPaneSearch');
  if (result?.success) {
    updateStatus('✅ Data pane search clicked!');
  } else {
    updateStatus('❌ Failed to click search');
  }
});

// Expand Table
document.getElementById('expandTable').addEventListener('click', async () => {
  const tableName = document.getElementById('tableName').value;
  updateStatus(`📂 Expanding table "${tableName}"...`);
  
  const result = await sendMessageToContent('expandTable', { tableName });
  if (result?.success) {
    updateStatus(`✅ Table "${tableName}" expanded!`);
  } else {
    updateStatus(`❌ Failed to expand table`);
  }
});

// Search Field
document.getElementById('searchField').addEventListener('click', async () => {
  const fieldName = document.getElementById('fieldName').value;
  updateStatus(`🔎 Searching for "${fieldName}"...`);
  
  // First click search box
  await sendMessageToContent('clickDataPaneSearch');
  await sleep(300);
  
  // Then type
  const result = await sendMessageToContent('typeInSearch', { text: fieldName });
  if (result?.success) {
    updateStatus(`✅ Searched for "${fieldName}"!`);
  } else {
    updateStatus(`❌ Failed to search`);
  }
});

// Drag Field
document.getElementById('dragField').addEventListener('click', async () => {
  const fieldName = document.getElementById('fieldName').value;
  updateStatus(`🎯 Dragging "${fieldName}" to canvas...`);
  
  const result = await sendMessageToContent('dragFieldToCanvas', {
    fieldName,
    targetX: 400,
    targetY: 400
  });
  
  if (result?.success) {
    updateStatus(`✅ Field "${fieldName}" dragged!`);
  } else {
    updateStatus(`❌ Failed to drag field`);
  }
});

// Create Line Chart (Auto)
document.getElementById('createLineChart').addEventListener('click', async () => {
  updateStatus('📈 Creating Line Chart automatically...');
  
  const result = await sendMessageToContent('createLineChart');
  
  if (result?.success) {
    updateStatus('✅ Line Chart created!');
  } else {
    updateStatus('❌ Failed to create chart');
  }
});

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Initialize
updateStatus('✅ Ready! Make sure you\'re on a Power BI report page.');


