/**
 * Content script for AutoMimi Form Filler
 * This script is injected into web pages and handles the form filling logic
 */

// Cached password for confirm-password fields
let cachedPassword = null;

// Listen for messages from the popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === 'fillForm') {
    fillFormWithDummyData(request.settings);
  }
});

/**
 * Main function to fill form fields with dummy data
 * @param {Object} settings - User settings from popup
 */
function fillFormWithDummyData(settings) {
  // Import faker utility
  importFaker().then(faker => {
    // Find all visible and interactive form elements
    const formElements = findFormElements();
    
    // Fill each form element with appropriate data
    formElements.forEach(element => {
      fillElement(element, faker, settings);
    });
    
    // Visual feedback
    showFeedback('Form filled with dummy data!');
  });
}

/**
 * Import the faker utility dynamically
 * @returns {Promise} - Resolves with the faker object
 */
function importFaker() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'getFaker' }, function(response) {
      resolve(response.faker);
    });
  });
}

/**
 * Find all visible and interactive form elements on the page
 * @returns {Array} - Array of form elements
 */
function findFormElements() {
  // Get all input, textarea, and select elements
  const allElements = [
    ...document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([disabled])'),
    ...document.querySelectorAll('textarea:not([disabled])'),
    ...document.querySelectorAll('select:not([disabled])')
  ];
  
  // Filter to only visible elements
  return allElements.filter(element => {
    // Check if element is visible
    const style = window.getComputedStyle(element);
    return style.display !== 'none' && 
           style.visibility !== 'hidden' && 
           style.opacity !== '0' &&
           element.offsetParent !== null;
  });
}

/**
 * Fill a form element with appropriate dummy data
 * @param {HTMLElement} element - The form element to fill
 * @param {Object} faker - The faker utility object
 * @param {Object} settings - User settings from popup
 */
function fillElement(element, faker, settings) {
  // Default values
  const emailDomain = settings.emailDomain || 'example.com';
  const dateFormat = settings.dateFormat || 'mm/dd/yyyy';
  
  // Handle different element types
  if (element.tagName.toLowerCase() === 'select') {
    fillSelectElement(element);
  } else if (element.tagName.toLowerCase() === 'textarea') {
    element.value = faker.getLoremIpsum(50);
  } else {
    // Handle different input types
    fillInputElement(element, faker, emailDomain, dateFormat);
  }
  
  // Trigger change event to notify the page
  triggerChangeEvent(element);
}

/**
 * Fill an input element based on its type and attributes
 * @param {HTMLInputElement} input - The input element to fill
 * @param {Object} faker - The faker utility object
 * @param {string} emailDomain - Default email domain from settings
 * @param {string} dateFormat - Date format from settings
 */
function fillInputElement(input, faker, emailDomain, dateFormat) {
  const type = input.type.toLowerCase();
  const name = (input.name || '').toLowerCase();
  const id = (input.id || '').toLowerCase();
  const placeholder = (input.placeholder || '').toLowerCase();
  
  // Determine what kind of data to fill based on input type
  switch (type) {
    case 'email':
      input.value = faker.getEmail(emailDomain);
      break;
      
    case 'password':
      if (!cachedPassword) {
        cachedPassword = faker.getPassword();
      }
      input.value = cachedPassword;
      break;
      
    case 'tel':
    case 'telephone':
    case 'phone':
      input.value = faker.getPhoneNumber();
      break;
      
    case 'number':
      // Check for specific number fields
      if (containsAny(name + id + placeholder, ['age', 'year'])) {
        input.value = faker.getRandomNumber(18, 80);
      } else if (containsAny(name + id + placeholder, ['zip', 'postal'])) {
        input.value = faker.getZipCode();
      } else if (containsAny(name + id + placeholder, ['otp', 'pin', 'code', 'verify', 'verification'])) {
        input.value = faker.getOtpCode();
      } else if (containsAny(name + id + placeholder, ['cvv', 'cvc', 'security']) && !containsAny(name + id + placeholder,['question'])) {
        input.value = faker.getCreditCardCVV();
      } else {
        // Default random number based on min/max attributes
        const min = input.min ? parseInt(input.min) : 1;
        const max = input.max ? parseInt(input.max) : 100;
        input.value = faker.getRandomNumber(min, max);
      }
      break;
      
    case 'date':
      // Convert faker date to format expected by input[type=date]
      const date = faker.getPastDate('yyyy-mm-dd');
      input.value = date;
      break;
      
    case 'color':
      input.value = faker.getColorHex();
      break;
    case 'datetime-local':
      input.value = faker.getPastDate('yyyy-mm-dd') + 'T12:00';
      break;
    case 'time':
      input.value = '12:00';
      break;
    case 'range': {
      const min = input.min ? parseInt(input.min) : 0;
      const max = input.max ? parseInt(input.max) : 100;
      input.value = faker.getRandomNumber(min, max);
      }
      break;
    case 'url':
      input.value = faker.getWebsite();
      break;
      
    case 'checkbox':
    case 'radio':
      // Randomly check or uncheck
      input.checked = Math.random() > 0.5;
      break;
      
    case 'text':
    default:
      // Try to infer the expected content from field name/id/placeholder
      if (containsAny(name + id + placeholder, ['name', 'fullname', 'full-name', 'full_name'])) {
        input.value = faker.getFullName();
      } else if (containsAny(name + id + placeholder, ['firstname', 'first-name', 'first_name', 'fname', 'givenname'])) {
        input.value = faker.getFirstName();
      } else if (containsAny(name + id + placeholder, ['lastname', 'last-name', 'last_name', 'lname', 'surname', 'familyname'])) {
        input.value = faker.getLastName();
      } else if (containsAny(name + id + placeholder, ['address', 'street'])) {
        input.value = faker.getStreetAddress();
      } else if (containsAny(name + id + placeholder, ['city', 'town'])) {
        input.value = faker.getCity();
      } else if (containsAny(name + id + placeholder, ['state', 'province', 'region'])) {
        input.value = faker.getState();
      } else if (containsAny(name + id + placeholder, ['zip', 'postal', 'postcode'])) {
        input.value = faker.getZipCode();
      } else if (containsAny(name + id + placeholder, ['country', 'nation'])) {
        input.value = faker.getCountry();
      } else if (containsAny(name + id + placeholder, ['company', 'organization', 'business'])) {
        input.value = faker.getCompanyName();
      } else if (containsAny(name + id + placeholder, ['username', 'user-name', 'user_name', 'userid', 'user-id', 'user_id'])) {
        input.value = faker.getUsername();
      } else if (containsAny(name + id + placeholder, ['website', 'site', 'url', 'web'])) {
        input.value = faker.getWebsite();
      } else if (containsAny(name + id + placeholder, ['confirmpassword', 'confirm-password', 'passwordconfirm', 'password-confirm'])) {
        input.value = cachedPassword || (cachedPassword = faker.getPassword());
      } else if (containsAny(name + id + placeholder, ['securityquestion', 'security-question', 'secquestion'])) {
        input.value = 'What is your favorite color?';
      } else if (containsAny(name + id + placeholder, ['securityanswer', 'security-answer', 'secanswer', 'sec-answer'])) {
        input.value = faker.getSecurityAnswer();
      } else if (containsAny(name + id + placeholder, ['twitter', 'linkedin', 'github', 'handle', 'social'])) {
        input.value = faker.getSocialHandle();
      } else if (containsAny(name + id + placeholder, ['phone', 'tel', 'telephone', 'mobile', 'fax', 'homephone', 'workphone'])) {
        input.value = faker.getPhoneNumber();
      } else if (containsAny(name + id + placeholder, ['email', 'e-mail'])) {
        input.value = faker.getEmail(emailDomain);
      } else if (containsAny(name + id + placeholder, ['cc', 'creditcard', 'credit-card', 'card-number', 'cardnumber'])) {
        input.value = faker.getCreditCardNumber();
      } else if (containsAny(name + id + placeholder, ['exp', 'expiry', 'expiration'])) {
        input.value = faker.getCreditCardExpiry();
      } else if (containsAny(name + id + placeholder, ['cvv', 'cvc', 'security'])) {
        input.value = faker.getCreditCardCVV();
      } else if (containsAny(name + id + placeholder, ['date', 'dob', 'birth'])) {
        input.value = faker.getPastDate(dateFormat);
      } else if (containsAny(name + id + placeholder, ['middlename', 'middle-name', 'middle_name', 'mname'])) {
        input.value = faker.getMiddleName();
      } else if (containsAny(name + id + placeholder, ['nickname', 'displayname', 'display-name', 'alias'])) {
        input.value = faker.getNickname();
      } else if (containsAny(name + id + placeholder, ['title', 'honorific'])) {
        input.value = faker.getHonorific();
      } else if (containsAny(name + id + placeholder, ['job', 'occupation', 'position', 'jobtitle', 'job-title'])) {
        input.value = faker.getJobTitle();
      } else if (containsAny(name + id + placeholder, ['department'])) {
        input.value = faker.getRandomItem(['Engineering', 'Marketing', 'Sales', 'HR', 'Finance']);
      } else if (containsAny(name + id + placeholder, ['tax', 'vat', 'ein', 'tin'])) {
        input.value = faker.getTaxId();
      } else if (containsAny(name + id + placeholder, ['iban'])) {
        input.value = faker.getIban();
      } else if (containsAny(name + id + placeholder, ['swift', 'bic'])) {
        input.value = faker.getSwiftCode();
      } else if (containsAny(name + id + placeholder, ['promo', 'coupon', 'voucher', 'discount'])) {
        input.value = faker.getPromoCode();
      } else if (containsAny(name + id + placeholder, ['timezone', 'time-zone'])) {
        input.value = faker.getTimezone();
      } else if (containsAny(name + id + placeholder, ['color', 'colour'])) {
        input.value = faker.getColorHex();
      } else {
        // Default to a short random text
        input.value = faker.getLoremIpsum(3);
      }
      break;
  }
}

/**
 * Fill a select element with a random option
 * @param {HTMLSelectElement} select - The select element to fill
 */
function fillSelectElement(select) {
  const options = Array.from(select.options).filter(option => option.value !== '');
  
  if (options.length > 0) {
    const randomIndex = Math.floor(Math.random() * options.length);
    select.selectedIndex = options[randomIndex].index;
  }
}

/**
 * Check if a string contains any of the keywords
 * @param {string} str - The string to check
 * @param {Array} keywords - Array of keywords to check for
 * @returns {boolean} - True if the string contains any of the keywords
 */
function containsAny(str, keywords) {
  return keywords.some(keyword => str.includes(keyword));
}

/**
 * Trigger a change event on an element
 * @param {HTMLElement} element - The element to trigger the event on
 */
function triggerChangeEvent(element) {
  const event = new Event('change', { bubbles: true });
  element.dispatchEvent(event);
  
  // Also trigger input event for modern frameworks
  const inputEvent = new Event('input', { bubbles: true });
  element.dispatchEvent(inputEvent);
}

/**
 * Show visual feedback to the user
 * @param {string} message - The message to show
 */
function showFeedback(message) {
  // Create a floating notification
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: #3498db;
    color: white;
    padding: 10px 20px;
    border-radius: 4px;
    z-index: 10000;
    font-family: sans-serif;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    transition: opacity 0.3s;
  `;
  
  // Add to page
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}
