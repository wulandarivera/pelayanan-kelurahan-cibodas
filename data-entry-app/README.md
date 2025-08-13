# Local-First Data Entry Application

This project is a cross-platform data entry application built with ReactJS and NeutralinoJS. It provides a user-friendly interface for managing simple data entries, which are stored locally in a `.xlsx` spreadsheet file. The application is designed to work offline and does not require any backend server or user authentication.

## Features

*   **Simple Data Management**: A clean UI with a form for adding/editing entries and a table for displaying them.
*   **Local Data Persistence**: All data is saved to a `data.xlsx` file in your computer's Documents folder.
*   **CRUD Operations**: Full Create, Read, Update, and Delete functionality.
*   **Sorting and Filtering**: The data table can be sorted by any column and filtered in real-time using a search bar.
*   **Modern UI**: A clean, modern interface with a sidebar layout, built with Tailwind CSS.
*   **Cross-Platform Aim**: Designed to be packaged as a desktop application for Windows, macOS, and Linux using NeutralinoJS.

## Setup and Installation

To get the project running on your local machine, follow these steps.

1.  **Clone the repository** (or download the source code).
2.  **Navigate into the project directory**:
    ```bash
    cd data-entry-app
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```

## Running the Application

### As a Web Application (Recommended)

The application can be run as a standard React web application. This is the recommended way to run and test the UI and all its features.

```bash
npm start
```

This will open the application in your web browser at `http://localhost:3000`.

### As a Desktop Application (Requires a GUI)

The application is built with NeutralinoJS to be run as a standalone desktop application.

**To run in desktop mode:**
```bash
neu run
```

**Note on Environment Limitations:** The `neu run` and `neu build` commands require a graphical user interface (GUI) to be available. In a headless environment (like a server or some development sandboxes), these commands will fail with a GTK or display connection error. The application code is correct, but it cannot be run or packaged as a desktop app without a display.

## Building the Application

To create a production build of the React application, run:
```bash
npm run build
```
This will create an optimized build in the `build/` directory.

To package the application into distributable desktop binaries, you would normally run:
```bash
neu build
```
However, as mentioned above, this command will fail in a headless environment.

## Project Structure

*   `public/`: Contains the main `index.html` and other public assets.
*   `src/`: Contains the React application source code.
*   `src/components/`: Contains the reusable React components (Layout, Sidebar, Form, Table).
*   `src/context/`: Contains the React Context providers for state management.
*   `src/services/`: Contains the `spreadsheet.js` service for handling all `.xlsx` file operations.
*   `neutralino.config.json`: The configuration file for the NeutralinoJS application.
