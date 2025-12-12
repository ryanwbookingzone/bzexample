/**
 * Injected Script - Runs in page context (not isolated)
 * Has full access to page variables and functions
 */

(function() {
  console.log('💉 Injected script running in page context');
  
  // Access Power BI internal objects if available
  if (window.powerbi) {
    console.log('✅ Power BI SDK found:', window.powerbi);
  }
  
  // Notify content script
  window.postMessage({ type: 'FROM_INJECTED', message: 'Ready' }, '*');
})();


