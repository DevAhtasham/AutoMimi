# AutoMimi Form Filler

A Chrome Extension that automatically fills out HTML forms with dummy/fake data for developers and testers.

## Features

- Automatically detects visible, interactive form fields (`<input>`, `<textarea>`, `<select>`) on page load
- Provides a browser action (popup) with a "Fill Form" button to auto-populate all fields with fake/random values
- Intelligently populates fields based on their type, name, ID, or placeholder:
  - `type="email"` → random email
  - `type="date"` → random past date
  - `type="number"` → random number
  - Name, ID, or placeholder analysis to infer best input
  - Select fields → picks a random option
- Customizable settings for email domain and date format

## Installation

### Development Mode

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the extension directory
5. The extension should now be installed and visible in your browser toolbar

### From Chrome Web Store (Coming Soon)

1. Visit the Chrome Web Store page for AutoMimi Form Filler
2. Click "Add to Chrome"
3. Confirm the installation

## Usage

1. Navigate to any webpage with a form
2. Click the AutoMimi icon in your browser toolbar
3. Click the "Fill Form" button in the popup
4. All visible form fields will be automatically filled with appropriate dummy data

## Settings

- **Default Email Domain**: Set the domain to use for generated email addresses (default: example.com)
- **Date Format**: Choose between MM/DD/YYYY, DD/MM/YYYY, or YYYY-MM-DD formats for date fields

## Technical Details

- Built with Vanilla JavaScript, HTML, and CSS (no external libraries or frameworks)
- Uses Chrome Extension APIs:
  - chrome.action (to trigger popup)
  - chrome.scripting.executeScript (to inject content script)
  - chrome.storage.local (for saving settings)
  - chrome.tabs (to communicate between popup and content script)

## Project Structure

```
auto-form-filler/
├── manifest.json                   # Manifest v3 with permissions, scripts, and popup reference
├── icons/                          # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── popup/
│   ├── popup.html                  # UI with a "Fill Form" button and settings
│   ├── popup.css                   # Styling for popup
│   └── popup.js                    # Button action triggers script injection
├── content/
│   └── content.js                  # Main logic: find form fields and inject dummy data
├── background/
│   └── background.js               # Handles storage, tab messaging
├── utils/
│   └── faker.js                    # Simple fake data generation functions
├── storage/
│   └── settings.js                 # Manage Chrome local storage
└── README.md                       # Project description and usage
```

## Development

### Testing

- Test on different websites with forms (login, registration, checkout)
- Ensure only visible/interactive fields are populated (hidden/disabled fields are skipped)
- No form submission occurs - only field population

## License

MIT License
