# SimpleToDoApp

## Brief Description
SimpleToDoApp is a lightweight, client‑side Todo List web application. It runs entirely in the browser, allowing users to add, edit, delete, complete, filter, and clear tasks. All data is stored locally using **localStorage**, so your todos persist across page reloads and browser restarts without any backend or build step.

---

## Features
- **Add tasks** – Type a task in the input field and press **Enter**.
- **Edit tasks** – Click a task's text, modify it inline, then press **Enter** to save or **Escape** to cancel.
- **Delete tasks** – Click the delete (✕) button next to a task.
- **Mark as completed** – Toggle the checkbox to mark a task done.
- **Filter view** – Switch between *All*, *Active*, and *Completed* tasks.
- **Clear completed** – Remove all completed tasks with a single button.
- **Persistence** – All tasks are saved to `localStorage` and restored on page load.
- **Responsive design** – Works on desktop and mobile browsers.
- **Keyboard shortcuts** –
  - **Enter** – Add a new task or confirm an edit.
  - **Escape** – Cancel an ongoing edit.

---

## Tech Stack
- **HTML** – Structure of the application (`index.html`).
- **CSS** – Styling, layout, and responsive behavior (`style.css`).
- **JavaScript** – Application logic, DOM manipulation, and data persistence (`script.js`).

---

## Installation / Setup
1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/simple-todo-app.git
   cd simple-todo-app
   ```
2. **Open the app** – No build step or server is required. Simply open `index.html` in any modern web browser:
   ```bash
   # macOS / Linux
   open index.html
   # Windows
   start index.html
   ```
3. The app will load and automatically retrieve any saved tasks from `localStorage`.

---

## Usage Guide
> *(Screenshots are optional – replace the placeholders with actual images if available.)*

### 1. Adding a Task
1. Click the input field at the top.
2. Type your task description.
3. Press **Enter**.
   - The new task appears in the list.

### 2. Editing a Task
1. Click on the task text you wish to edit.
2. The text becomes an editable input.
3. Modify the text.
4. Press **Enter** to save or **Escape** to cancel.

### 3. Completing a Task
- Click the checkbox next to a task. Completed tasks are visually distinguished (e.g., strikethrough).

### 4. Deleting a Task
- Click the ✕ button on the right side of the task you want to remove.

### 5. Filtering Tasks
- Use the filter buttons (**All**, **Active**, **Completed**) at the bottom to view a subset of tasks.

### 6. Clearing Completed Tasks
- Click the **Clear Completed** button to delete all tasks marked as completed in one action.

### 7. Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| **Enter** | Add a new task (when input is focused) or save an edit. |
| **Escape** | Cancel an edit and revert to the original text. |

---

## Project Structure
| File | Description |
|------|-------------|
| `index.html` | Main HTML markup – defines the UI layout and includes references to CSS & JS. |
| `style.css` | Styles for layout, colors, typography, and responsive behavior. |
| `script.js` | Core JavaScript – handles task CRUD operations, filtering, persistence, and UI updates. |
| `README.md` | This documentation file – provides overview, setup, and usage instructions. |

---

## Contributing
*Contributions are welcome!* If you would like to improve SimpleToDoApp, please follow these steps:
1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes, ensuring existing functionality remains intact.
4. Test the app by opening `index.html` in a browser.
5. Submit a pull request with a clear description of your changes.

---

## License
[Insert License Here] – e.g., MIT License.

---

**File References**
- `index.html` – The main HTML markup.
- `style.css` – Styles for layout, colors, and responsiveness.
- `script.js` – All JavaScript logic handling tasks, UI interactions, filtering, and localStorage.
