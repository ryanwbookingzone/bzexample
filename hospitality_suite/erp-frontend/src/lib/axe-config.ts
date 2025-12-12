/**
 * Axe-core Accessibility Testing Configuration
 * Only runs in development mode to avoid performance impact in production
 */

if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  import('@axe-core/react').then((axe) => {
    const React = require('react');
    const ReactDOM = require('react-dom');
    
    axe.default(React, ReactDOM, 1000, {
      // Axe-core configuration
      rules: [
        // Enable all rules
      ],
    });
    
    console.log('♿ Axe-core accessibility testing enabled');
  }).catch((error) => {
    console.error('Failed to load axe-core:', error);
  });
}

export {};

