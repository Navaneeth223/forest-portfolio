# Contributing to Forest Portfolio

Thank you for considering contributing! This project is designed as a framework/template, and contributions are welcome.

---

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/forest-portfolio/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/videos if applicable
   - Browser/OS information

### Suggesting Features

1. Check [Issues](https://github.com/yourusername/forest-portfolio/issues) for existing suggestions
2. Create a new issue with:
   - Clear description of the feature
   - Use case / problem it solves
   - Mockups or examples (if applicable)

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Test locally:**
   ```bash
   npm install
   npm run dev
   npm run build
   ```
5. **Commit with clear messages:**
   ```bash
   git commit -m "Add: Feature description"
   ```
6. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Open a Pull Request** with:
   - Description of changes
   - Reference to related issues
   - Screenshots/videos of new features

---

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/forest-portfolio.git
cd forest-portfolio

# Install dependencies
npm install

# Start dev server
npm run dev

# Build
npm run build

# Preview build
npm run preview
```

---

## Code Style

- **JavaScript/JSX:** Follow existing patterns in the codebase
- **CSS:** Use Tailwind utility classes where possible
- **Components:** Keep components small and focused
- **Comments:** Add comments for complex logic

### Linting

```bash
npm run lint
```

---

## Commit Messages

Use clear, descriptive commit messages:

- `Add: New feature description`
- `Fix: Bug description`
- `Update: Component/file changes`
- `Refactor: Code improvement`
- `Docs: Documentation updates`
- `Style: Formatting, no code change`
- `Test: Adding or updating tests`

---

## Areas for Contribution

### High Priority
- [ ] Canvas frame sequence component (Phase 2)
- [ ] Interactive rock drag component (Phase 3)
- [ ] Mobile optimization improvements
- [ ] Accessibility enhancements
- [ ] Performance optimizations

### Documentation
- [ ] More detailed setup guides
- [ ] Video tutorials
- [ ] Example footage prompts for AI generation
- [ ] Troubleshooting guides

### Features
- [ ] Alternative footage themes (urban, desert, ocean)
- [ ] Keyboard navigation
- [ ] Chapter/section navigation UI
- [ ] WebGL effects overlay
- [ ] Dark/light mode toggle
- [ ] Internationalization (i18n)

---

## Testing

Currently no automated tests (contributions welcome!). Manual testing checklist:

- [ ] Scroll scrubbing works smoothly
- [ ] Captions appear at correct positions
- [ ] Responsive on mobile/tablet
- [ ] Works in Chrome, Firefox, Safari, Edge
- [ ] Build completes without errors
- [ ] No console errors

---

## Questions?

Open an issue or discussion on GitHub!

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
