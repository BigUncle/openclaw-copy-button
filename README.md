# OpenClaw Floating Copy Button

A Tampermonkey userscript that adds GitHub-style floating copy buttons to code blocks in OpenClaw.

![Demo](https://img.shields.io/badge/demo-available-green) ![License](https://img.shields.io/badge/license-MIT-blue) ![Version](https://img.shields.io/badge/version-1.0.0-orange)

## ✨ Features

- 🎯 **GitHub-style floating buttons** - Appears on hover, clean and unobtrusive
- 🎨 **Dark/Light mode support** - Automatically adapts to system theme
- ✅ **Visual feedback** - Button changes color and icon when copied
- 🔄 **Dynamic content support** - Works with dynamically loaded code blocks
- 📱 **Cross-browser compatible** - Works on Chrome, Firefox, Edge, etc.
- 🛡️ **Error handling** - Fallback copy method if Clipboard API fails
- ⚡ **Lightweight** - No dependencies, pure JavaScript/CSS

## 🚀 Installation

### Prerequisites
1. Install [Tampermonkey](https://www.tampermonkey.net/) browser extension:
   - [Chrome/Edge](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/)

### Install the Script

#### Method 1: One-click Install (Recommended)
[![Install directly from GreasyFork](https://img.shields.io/badge/GreasyFork-Install_script-green)](https://greasyfork.org/scripts/your-script-id)

#### Method 2: Manual Installation
1. Click the Tampermonkey icon → "Create a new script"
2. Delete the default content
3. Copy the entire content from [openclaw-copy-button.user.js](openclaw-copy-button.user.js)
4. Press `Ctrl+S` to save
5. Refresh your OpenClaw page

## 🎯 Usage

Once installed, the script automatically:
1. Adds copy buttons to all code blocks in OpenClaw
2. Buttons appear when you hover over code blocks
3. Click to copy the code to clipboard
4. Visual feedback shows copy success/failure

### Supported Code Block Formats
- `pre code` (standard markdown code blocks)
- `.code-block` (OpenClaw specific)
- `.code-block-wrapper pre code` (OpenClaw PR implementation)

## ⚙️ Configuration

### Customizing Match URLs
Edit the `@match` rules in the script header to match your OpenClaw instance:

```javascript
// ==UserScript==
// @match        http://localhost:18789/*
// @match        http://192.168.1.110:18789/*  // ← Your local IP
// @match        https://*.openclaw.ai/*
// ==/UserScript==
```

### Customizing Appearance
Edit the CSS section to change button style:

```css
.oc-copy-button {
    top: 8px;           /* Position from top */
    right: 8px;         /* Position from right */
    width: 32px;        /* Button size */
    height: 32px;
    /* ... */
}
```

## 🧪 Testing

To test if the script works:

1. Open your OpenClaw instance
2. Navigate to any chat with code blocks
3. Hover over a code block - you should see a copy button
4. Click the button - code should be copied to clipboard
5. Button should change color briefly as feedback

## 🐛 Troubleshooting

### Issue: Buttons not appearing
1. Check Tampermonkey is enabled for the site
2. Verify the URL matches your OpenClaw instance
3. Check browser console for errors (F12 → Console)

### Issue: Copy not working
1. Ensure you're on a secure context (HTTPS or localhost)
2. Check browser permissions for clipboard access
3. Script includes fallback method for older browsers

### Issue: Styling conflicts
1. Check if other extensions/styles are interfering
2. Try adjusting CSS specificity in the script

## 🔧 Development

### Project Structure
```
openclaw-copy-button/
├── openclaw-copy-button.user.js  # Main userscript
├── README.md                     # This file
├── CHANGELOG.md                  # Version history
└── screenshots/                  # Demo images
```

### Building/Testing
1. Install Tampermonkey extension
2. Load the script in Tampermonkey
3. Open OpenClaw and test functionality
4. Use browser DevTools for debugging

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/BigUncle/openclaw-copy-button/issues)
- **Discussion**: [OpenClaw Discord](https://discord.com/invite/clawd)

## 🙏 Acknowledgments

- Inspired by GitHub's code block copy buttons
- Built for the OpenClaw community
- Thanks to all contributors and testers

---

**Enjoy easier code copying in OpenClaw!** 🎉

*If you find this useful, please consider starring the repository!* ⭐