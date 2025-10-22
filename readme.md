## What is Electron?

Electron is a framework for building desktop applications using JavaScript, HTML, and CSS. By embedding Chromium and Node.js into its binary, Electron allows you to maintain one JavaScript codebase and create cross-platform apps that work on Windows, macOS, and Linux — no native development experience required.

## Electron Architecture

![](./docs/images/Electron%20Architecture.jpg)

### Operating System

Each operating system (Windows, macOS, Linux) provides its own set of APIs and behaviors for handling system-level tasks such as file management, notifications, and window rendering. Traditionally, building native applications requires writing and maintaining separate codebases for each OS.

Electron simplifies this process by abstracting those platform-specific differences. It provides a consistent runtime environment that lets developers write one codebase in JavaScript, HTML, and CSS, and deploy it seamlessly across all major desktop systems.

### Native API

In Electron’s backend (the Main Process), developers can access and build a set of APIs that bridge JavaScript code with the underlying operating system. These Native APIs handle low-level tasks such as file system access, window management, notifications, clipboard, power state, and hardware interactions.

Through Node.js integration, Electron exposes these OS-level capabilities to JavaScript using modules like fs, path, and child_process, allowing the app to perform operations that a normal web browser cannot.

By leveraging these APIs, developers can create a seamless experience that feels native on each platform — without writing separate C++ or Objective-C code for Windows, macOS, or Linux.

### Main Process

The main process is the entry point of an Electron application. It controls the lifecycle of the app — from startup to shutdown — and is responsible for creating and managing renderer processes using the Electron BrowserWindow API.

Running in a Node.js environment, the main process has full access to the native APIs, allowing it to handle file operations, system events, and application-level logic. Communication between the main process and renderer processes happens through IPC (Inter-Process Communication), ensuring coordinated control across the entire application.

### Renderer Process

The renderer process is responsible for displaying the user interface of an Electron application. It runs in a Chromium-based browser environment, allowing developers to build the front-end using familiar web technologies like HTML, CSS, and JavaScript.

This process handles everything related to the UI and user interactions, offering the flexibility and beauty of modern web design within a desktop application. When advanced system functionality is needed, the renderer communicates with the main process through IPC (Inter-Process Communication) to request access to native APIs — enabling capabilities far beyond what a standard web application can achieve.

### Inter-Process Communication (IPC)

IPC is the message bridge between the main process and renderer processes. It lets each side exchange data, commands, and events while staying isolated for security and stability.

Although renderers often send requests to the main process (e.g., to access native capabilities), the main process also pushes messages to renderers when UI needs to react to system or app-level events. Common main → renderer cases include:

- **Notification callbacks:** notify a renderer when a system notification is clicked, dismissed, or times out.
- **App updates:** broadcast updater status (checking, downloading, progress, ready to install) so the UI can show progress or prompts.
- **Native/system events:** relay OS signals like power/sleep, resume, network online/offline, file-open (macOS), protocol/deep-link, screen/display changes, theme (dark/light) changes.
- **Window/app lifecycle:** inform renderers about focus/blur, window state (min/max/restore), or when to save/restore UI state.
- **Menu & tray actions:** send commands triggered from application menus, tray items, or global shortcuts.
- **Device & hardware hooks:** surface events from USB/Bluetooth devices, clipboard changes, or download progress.
  This two-way channel keeps backend logic and the UI in sync, enabling responsive, native-feeling desktop experiences.

## Fundamental of an Electron app

### Basic project structure

```
src/
├─ main.js
├─ preload.js
├─ renderer.js
├─ index.html
package.json
```

### Handler
