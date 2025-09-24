/**
 * Background script for AutoMimi Form Filler
 * Handles communication between popup and content scripts
 */

// Store the faker module in memory
let fakerModule = null;

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  // Handle request to get faker module
  if (request.action === 'getFaker') {
    // If we don't have the faker module yet, fetch it
    if (!fakerModule) {
      // Fetch the faker module
      fetch(chrome.runtime.getURL('/utils/faker.js'))
        .then(response => response.text())
        .then(code => {
          // Execute the code to get the faker module
          const fakeFn = new Function('module', code + '; return module.exports;');
          fakerModule = fakeFn({ exports: {} });
          
          // Send the faker module back to the content script
          sendResponse({ faker: fakerModule });
        })
        .catch(error => {
          console.error('Error loading faker module:', error);
          sendResponse({ error: 'Failed to load faker module' });
        });
    } else {
      // We already have the faker module, send it back
      sendResponse({ faker: fakerModule });
    }
    
    // Return true to indicate we'll send a response asynchronously
    return true;
  }
});

// Initialize default settings when extension is installed
chrome.runtime.onInstalled.addListener(function() {
  chrome.storage.local.get(['emailDomain', 'dateFormat'], function(result) {
    // Set default settings if they don't exist
    if (!result.emailDomain) {
      chrome.storage.local.set({ emailDomain: 'example.com' });
    }
    if (!result.dateFormat) {
      chrome.storage.local.set({ dateFormat: 'mm/dd/yyyy' });
    }
  });
});
