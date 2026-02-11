# Changelog

All notable changes to the OpenClaw Floating Copy Button project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-11

### Added
- Initial release of OpenClaw Floating Copy Button userscript
- GitHub-style floating copy buttons for code blocks
- Support for dark/light mode themes
- Visual feedback on copy success/failure
- Dynamic content detection (works with AJAX-loaded content)
- Single-page application support (handles route changes)
- Fallback copy method for older browsers
- Tampermonkey userscript with proper metadata headers

### Features
- ✅ Automatic detection of code blocks (`pre code`, `.code-block`, etc.)
- ✅ Hover-to-show button with smooth transitions
- ✅ Copy success animation (button color change + icon switch)
- ✅ Error handling with visual feedback
- ✅ Cross-browser compatibility (Chrome, Firefox, Edge)
- ✅ Minimal performance impact

### Technical Details
- Pure JavaScript/CSS implementation
- No external dependencies
- Uses MutationObserver for dynamic content
- Supports both Clipboard API and legacy `execCommand`
- Responsive design with CSS media queries

## [Unreleased]

### Planned Features
- [ ] Configuration panel for button position/style
- [ ] Keyboard shortcut support (Ctrl+C on code block focus)
- [ ] Multiple button style options
- [ ] Per-user settings persistence
- [ ] Analytics (opt-in) for usage statistics
- [ ] Browser extension version
- [ ] OpenClaw Skill version

### Known Issues
- May conflict with other userscripts modifying code blocks
- Button positioning may need adjustment for custom OpenClaw themes
- Some edge cases with nested code blocks

---

## Versioning Scheme

- **Major version**: Breaking changes or major feature additions
- **Minor version**: New features in a backwards-compatible manner
- **Patch version**: Backwards-compatible bug fixes

## Release Process

1. Update version number in userscript header
2. Update this CHANGELOG.md
3. Create Git tag for the version
4. Push to GitHub
5. Update GreasyFork listing (if published)

## Contributing

When contributing to this project, please update this changelog as part of your pull request.