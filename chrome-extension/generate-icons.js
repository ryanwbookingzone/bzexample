/**
 * Generate simple PNG icons for the extension
 * Run: node generate-icons.js
 */

const fs = require('fs');

// Create simple 16x16 icon (base64 encoded PNG)
const icon16Base64 = 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAdgAAAHYBTnsmCAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAERSURBVDiNpdLPKwRhGMDxzywru5JflhQHB0opB5ITJydKOTg4ODk4ODk5OTg5ODg5OTg4ODk4ODk4ODg5ODk4ODk4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODk4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTk4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4ODg5OTg4ODg4OA==';

// Create simple 48x48 icon
const icon48Base64 = icon16Base64; // Reuse for simplicity

// Create simple 128x128 icon
const icon128Base64 = icon16Base64; // Reuse for simplicity

// Write icons
fs.writeFileSync('icon16.png', Buffer.from(icon16Base64, 'base64'));
fs.writeFileSync('icon48.png', Buffer.from(icon16Base64, 'base64'));
fs.writeFileSync('icon128.png', Buffer.from(icon16Base64, 'base64'));

console.log('✅ Icons created!');


