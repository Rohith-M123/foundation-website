# Contributing to HopeBridge Foundation

First off, thank you for considering contributing to HopeBridge Foundation! It's people like you that make HopeBridge such a great platform.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps which reproduce the problem**
* **Describe the behavior you observed after following the steps**
* **Explain which behavior you expected to see instead and why**
* **Include screenshots and animated GIFs if possible**
* **Include your environment details** (OS, Node version, npm version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a step-by-step description of the suggested enhancement**
* **Provide specific examples to demonstrate the steps**
* **Describe the current behavior and expected behavior**
* **Include screenshots or mockups if applicable**

### Pull Requests

* Fill in the required template
* Follow the TypeScript / React styleguides
* Include appropriate test cases
* Document new code as per the style guide
* End all files with a newline

## Development Setup

1. Fork and clone the repository
   ```bash
   git clone https://github.com/your-username/hopebridge-foundation.git
   cd hopebridge-foundation
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. Make your changes and test them
   ```bash
   npm run dev
   npm run lint
   ```

5. Commit your changes
   ```bash
   git commit -m 'Add meaningful commit message'
   ```

6. Push to your fork
   ```bash
   git push origin feature/your-feature-name
   ```

7. Open a Pull Request

## Style Guides

### Git Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line

### TypeScript/React Code Style

* Use functional components with hooks
* Use TypeScript types/interfaces for all props
* Follow existing naming conventions
* Use meaningful variable and function names
* Add JSDoc comments for complex functions
* Use Tailwind CSS utility classes for styling

### File Organization

```
src/
├── components/      # Reusable React components
├── App.tsx         # Main app component
├── main.tsx        # Entry point
├── data.ts         # Static data
├── types.ts        # TypeScript interfaces
└── index.css       # Global styles
```

## Testing

While we primarily use browser testing currently, please:

* Test on multiple screen sizes (mobile, tablet, desktop)
* Test in different browsers (Chrome, Firefox, Safari, Edge)
* Verify no console errors or warnings

## Additional Notes

### Issue and Pull Request Labels

* `bug` - Something isn't working
* `enhancement` - New feature or request
* `documentation` - Improvements or additions to documentation
* `good first issue` - Good for newcomers
* `help wanted` - Extra attention is needed
* `question` - Further information is requested

## Recognition

Contributors will be recognized in the README.md under a "Contributors" section.

Thank you for your interest in HopeBridge Foundation! 🌉
