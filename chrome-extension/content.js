/**
 * Content Script - Runs in Power BI pages
 * Has access to all frames including iframes!
 */

console.log('🚀 Power BI Dashboard Builder Extension loaded!');

// Inject our script into the main page context
const script = document.createElement('script');
script.src = chrome.runtime.getURL('injected.js');
script.onload = function() {
  this.remove();
};
(document.head || document.documentElement).appendChild(script);

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('📨 Message received:', request);
  
  if (request.action === 'clickDataPaneSearch') {
    clickDataPaneSearch();
    sendResponse({ success: true });
  }
  
  if (request.action === 'typeInSearch') {
    typeInSearch(request.text);
    sendResponse({ success: true });
  }
  
  if (request.action === 'expandTable') {
    expandTable(request.tableName);
    sendResponse({ success: true });
  }
  
  if (request.action === 'dragFieldToCanvas') {
    dragFieldToCanvas(request.fieldName, request.targetX, request.targetY);
    sendResponse({ success: true });
  }
  
  if (request.action === 'createLineChart') {
    createLineChart();
    sendResponse({ success: true });
  }
  
  return true; // Keep channel open for async response
});

/**
 * Access all iframes (including cross-origin!)
 */
function getAllFrames() {
  const frames = [window];
  
  // Get all iframes
  const iframes = document.querySelectorAll('iframe');
  iframes.forEach(iframe => {
    try {
      if (iframe.contentWindow) {
        frames.push(iframe.contentWindow);
      }
    } catch (e) {
      console.log('Could not access iframe:', e);
    }
  });
  
  return frames;
}

/**
 * Click on Data pane search box
 */
function clickDataPaneSearch() {
  console.log('🔍 Clicking Data pane search...');
  
  const frames = getAllFrames();
  
  for (let frame of frames) {
    try {
      // Look for search input in Data pane
      const searchInput = frame.document.querySelector('[aria-label*="Search"] input, [placeholder*="Search"] input, .data-pane input[type="text"]');
      
      if (searchInput) {
        console.log('✅ Found Data pane search input!');
        searchInput.focus();
        searchInput.click();
        return true;
      }
    } catch (e) {
      console.log('Frame search failed:', e);
    }
  }
  
  console.log('❌ Could not find Data pane search');
  return false;
}

/**
 * Type into currently focused search box
 */
function typeInSearch(text) {
  console.log(`⌨️  Typing "${text}"...`);
  
  const frames = getAllFrames();
  
  for (let frame of frames) {
    try {
      const activeElement = frame.document.activeElement;
      
      if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
        activeElement.value = text;
        
        // Trigger input events
        activeElement.dispatchEvent(new Event('input', { bubbles: true }));
        activeElement.dispatchEvent(new Event('change', { bubbles: true }));
        
        console.log('✅ Text typed successfully!');
        return true;
      }
    } catch (e) {
      console.log('Frame type failed:', e);
    }
  }
  
  return false;
}

/**
 * Expand a table in the Data pane
 */
function expandTable(tableName) {
  console.log(`📂 Expanding table "${tableName}"...`);
  
  const frames = getAllFrames();
  
  for (let frame of frames) {
    try {
      // Look for table name element
      const tableElements = frame.document.querySelectorAll(`[title="${tableName}"], [data-table="${tableName}"], .table-name`);
      
      for (let elem of tableElements) {
        if (elem.textContent.includes(tableName)) {
          console.log('✅ Found table:', tableName);
          
          // Find expand/collapse chevron near this element
          const chevron = elem.parentElement?.querySelector('[data-icon-name="ChevronRight"], [data-icon-name="ChevronDown"], .expand-icon');
          
          if (chevron) {
            chevron.click();
            console.log('✅ Table expanded!');
            return true;
          } else {
            // Try clicking the table element itself
            elem.click();
            return true;
          }
        }
      }
    } catch (e) {
      console.log('Frame expand failed:', e);
    }
  }
  
  console.log('❌ Could not find table:', tableName);
  return false;
}

/**
 * Drag a field from Data pane to canvas
 */
function dragFieldToCanvas(fieldName, targetX, targetY) {
  console.log(`🎯 Dragging field "${fieldName}" to (${targetX}, ${targetY})...`);
  
  const frames = getAllFrames();
  
  for (let frame of frames) {
    try {
      // Find field element
      const fieldElement = frame.document.querySelector(`[title="${fieldName}"], [data-field="${fieldName}"]`);
      
      if (fieldElement) {
        console.log('✅ Found field:', fieldName);
        
        // Get field position
        const rect = fieldElement.getBoundingClientRect();
        
        // Create drag events
        const dragStartEvent = new DragEvent('dragstart', {
          bubbles: true,
          cancelable: true,
          clientX: rect.left + rect.width / 2,
          clientY: rect.top + rect.height / 2,
          dataTransfer: new DataTransfer()
        });
        
        fieldElement.dispatchEvent(dragStartEvent);
        
        // Simulate drag over canvas
        const dragOverEvent = new DragEvent('dragover', {
          bubbles: true,
          cancelable: true,
          clientX: targetX,
          clientY: targetY
        });
        
        frame.document.elementFromPoint(targetX, targetY)?.dispatchEvent(dragOverEvent);
        
        // Drop on canvas
        const dropEvent = new DragEvent('drop', {
          bubbles: true,
          cancelable: true,
          clientX: targetX,
          clientY: targetY
        });
        
        frame.document.elementFromPoint(targetX, targetY)?.dispatchEvent(dropEvent);
        
        console.log('✅ Field dragged!');
        return true;
      }
    } catch (e) {
      console.log('Frame drag failed:', e);
    }
  }
  
  console.log('❌ Could not find field:', fieldName);
  return false;
}

/**
 * Create a Line Chart with created_at and total_amount
 */
async function createLineChart() {
  console.log('📈 Creating Line Chart...');
  
  // Step 1: Click Data pane search
  clickDataPaneSearch();
  await sleep(500);
  
  // Step 2: Search for created_at
  typeInSearch('created_at');
  await sleep(1000);
  
  // Step 3: Drag created_at to canvas
  dragFieldToCanvas('created_at', 400, 400);
  await sleep(1000);
  
  // Step 4: Clear search
  clickDataPaneSearch();
  typeInSearch('');
  await sleep(500);
  
  // Step 5: Search for total_amount
  typeInSearch('total_amount');
  await sleep(1000);
  
  // Step 6: Drag total_amount to canvas
  dragFieldToCanvas('total_amount', 400, 400);
  
  console.log('✅ Line Chart creation complete!');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Expose functions to injected script
window.addEventListener('message', (event) => {
  if (event.source !== window) return;
  
  if (event.data.type === 'FROM_INJECTED') {
    console.log('Message from injected script:', event.data);
  }
});

console.log('✅ Content script ready!');


