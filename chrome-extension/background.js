/**
 * Background Service Worker
 */

chrome.runtime.onInstalled.addListener(() => {
  console.log('✅ Power BI Dashboard Builder Extension installed!');
});

// Handle messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Background received message:', request);
  sendResponse({ received: true });
  return true;
});


