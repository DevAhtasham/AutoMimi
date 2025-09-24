document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  const fillFormBtn = document.getElementById('fillFormBtn');
  const saveSettingsBtn = document.getElementById('saveSettingsBtn');
  const emailDomainInput = document.getElementById('emailDomain');
  const dateFormatSelect = document.getElementById('dateFormat');

  // Load saved settings
  chrome.storage.local.get(['emailDomain', 'dateFormat'], function(result) {
    if (result.emailDomain) {
      emailDomainInput.value = result.emailDomain;
    }
    if (result.dateFormat) {
      dateFormatSelect.value = result.dateFormat;
    }
  });

  // Fill form button click handler
  fillFormBtn.addEventListener('click', function() {
    // Get current settings
    const settings = {
      emailDomain: emailDomainInput.value || 'example.com',
      dateFormat: dateFormatSelect.value
    };

    // Get the active tab
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      // Send message to content script
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'fillForm',
        settings: settings
      });
    });
  });

  // Save settings button click handler
  saveSettingsBtn.addEventListener('click', function() {
    const settings = {
      emailDomain: emailDomainInput.value,
      dateFormat: dateFormatSelect.value
    };

    // Save settings to Chrome storage
    chrome.storage.local.set(settings, function() {
      // Visual feedback for save
      saveSettingsBtn.textContent = 'Saved!';
      setTimeout(() => {
        saveSettingsBtn.textContent = 'Save Settings';
      }, 1500);
    });
  });
});
