# Contributing to RTSP Livestream Overlay Manager

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/RSTP.git
   cd RSTP
   ```

3. **Set up the development environment** (see [SETUP.md](SETUP.md))

## Development Workflow

### Making Changes

1. Create a new branch for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

2. Make your changes
3. Test your changes thoroughly
4. Commit with clear messages:
   ```bash
   git commit -m "Add: Feature description"
   git commit -m "Fix: Bug description"
   ```

5. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

6. Create a Pull Request on GitHub

## Code Style

### Frontend (React)
- Use functional components with hooks
- Follow React best practices
- Use meaningful component and variable names
- Add comments for complex logic

### Backend (Flask)
- Follow PEP 8 Python style guide
- Use descriptive function and variable names
- Add docstrings to functions
- Keep routes organized and RESTful

## Testing

Before submitting a PR, ensure:
- [ ] Backend API endpoints work correctly
- [ ] Frontend components render properly
- [ ] Overlays can be created, edited, and deleted
- [ ] Drag and resize functionality works
- [ ] No console errors or warnings
- [ ] Code is properly formatted

## Pull Request Guidelines

- Provide a clear description of changes
- Reference any related issues
- Include screenshots for UI changes
- Ensure all tests pass
- Update documentation if needed

## Feature Ideas

Some areas where contributions would be welcome:
- Additional overlay types (shapes, graphics)
- Overlay animation effects
- Video recording functionality
- Multiple video stream support
- User authentication
- Overlay templates/presets
- Export overlay configurations

## Questions?

Feel free to open an issue for questions or discussions about features.
