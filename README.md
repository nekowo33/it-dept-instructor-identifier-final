# IT Dept. Instructor Identifier

A browser-based tool for identifying IT Department instructors, viewing their schedules, and managing faculty data.

## Quick Start

1.  **Download/Clone** the repository.
2.  **Open** `index.html` in any modern web browser.
    *   No server installation (Node.js, Python, etc.) is required.
    *   The application uses `localStorage` to mock a database.

## Usage & Demo

For detailed instructions on how to log in as an admin, manage data, and use the features, please refer to the **[Demo & User Guide](DEMO_GUIDE.md)**.

*   **Admin Credentials**: `admin` / `admin123`
*   **Reset Data**: Open Console (`F12`) -> Run `DataService.resetData()`

## Project Structure

The project follows a component-based architecture using vanilla JavaScript:

*   `index.html`: The public search page.
*   `profile.html`: Dynamic template for displaying any instructor's profile (`?id=...`).
*   `professors.html`: List view of all professors.
*   `admin/`: Administrative dashboard and management pages.
*   `assets/js/data.js`: The central data service that manages state and `localStorage`.
*   `docs/`: Project documentation (PDFs, instructor .txt files).

## Architecture

This project demonstrates a **Zero-Dependency** approach:
*   **Frontend**: HTML5, CSS3, ES6+ JavaScript.
*   **Persistence**: Native Browser `localStorage`.
*   **Routing**: Query Parameters (e.g., `profile.html?id=abuke-mar-riel`).