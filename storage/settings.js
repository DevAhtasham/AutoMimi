/**
 * Settings utility for AutoMimi Form Filler
 * Handles Chrome storage operations
 */

const settings = {
  /**
   * Get all settings from Chrome storage
   * @returns {Promise} - Resolves with settings object
   */
  getAll() {
    return new Promise((resolve) => {
      chrome.storage.local.get(null, (result) => {
        resolve(result);
      });
    });
  },

  /**
   * Get a specific setting from Chrome storage
   * @param {string} key - The setting key to get
   * @param {any} defaultValue - Default value if setting doesn't exist
   * @returns {Promise} - Resolves with setting value
   */
  get(key, defaultValue = null) {
    return new Promise((resolve) => {
      chrome.storage.local.get([key], (result) => {
        resolve(result[key] !== undefined ? result[key] : defaultValue);
      });
    });
  },

  /**
   * Save a setting to Chrome storage
   * @param {string} key - The setting key to save
   * @param {any} value - The value to save
   * @returns {Promise} - Resolves when setting is saved
   */
  set(key, value) {
    return new Promise((resolve) => {
      const data = {};
      data[key] = value;
      chrome.storage.local.set(data, () => {
        resolve();
      });
    });
  },

  /**
   * Save multiple settings to Chrome storage
   * @param {Object} data - Object with key-value pairs to save
   * @returns {Promise} - Resolves when settings are saved
   */
  setMultiple(data) {
    return new Promise((resolve) => {
      chrome.storage.local.set(data, () => {
        resolve();
      });
    });
  },

  /**
   * Remove a setting from Chrome storage
   * @param {string} key - The setting key to remove
   * @returns {Promise} - Resolves when setting is removed
   */
  remove(key) {
    return new Promise((resolve) => {
      chrome.storage.local.remove(key, () => {
        resolve();
      });
    });
  },

  /**
   * Clear all settings from Chrome storage
   * @returns {Promise} - Resolves when all settings are cleared
   */
  clear() {
    return new Promise((resolve) => {
      chrome.storage.local.clear(() => {
        resolve();
      });
    });
  }
};

// Export the settings object
if (typeof module !== 'undefined' && module.exports) {
  module.exports = settings;
}
