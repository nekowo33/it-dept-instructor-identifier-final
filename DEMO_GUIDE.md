# IT Dept. Instructor Identifier - Demo & User Guide

This guide provides instructions for initializing, using, and troubleshooting the IT Dept. Instructor Identifier application.

## 1. Data Initialization

The application uses **localStorage** to simulate a database. This allows it to run entirely in the browser without a backend server.

*   **Automatic Seeding**: When you open the application for the first time, it automatically populates your browser's local storage with a default set of instructors, subjects, and schedules.
*   **Data Versioning**: The system tracks a `DATA_VERSION` (currently `1.2`). If the code is updated with a new version number, the system will automatically re-seed the data, overwriting local changes to ensure you have the latest structure.

**Note**: Since data is stored in your browser, using "Incognito" or "Private" mode means changes will be lost when you close the window. For persistent demo data, use a normal browser window.

## 2. Admin Access

To access the administrative dashboard for managing instructors:

1.  Navigate to the Admin Login page: `admin/login.html` (or click "Admin" in the footer if available).
2.  Enter the following credentials:
    *   **Username**: `admin`
    *   **Password**: `admin123`
3.  Upon successful login, you will be redirected to the Dashboard.

## 3. Feature Walkthrough

### 3.1 Global Search
*   **Location**: The search bar on the homepage (`index.html`).
*   **Usage**:
    *   **By Name**: Type "Abuke" or "Benesisto" to find specific instructors.
    *   **By COR Code**: Type "B.PTL1" or "R. BENESISTO" to find instructors by their Certificate of Registration code.
*   **Results**: Clicking a result card takes you to the dynamic profile page.

### 3.2 Notify Feature (Profile Page)
On an instructor's profile page, the "Notify" button provides contact options:
*   **Email**: Opens your default email client with the instructor's address pre-filled.
*   **SMS**: Opens your device's messaging app.
    *   *Note*: On desktops without a linked phone, this may do nothing or ask to pick an app. On mobile devices, it opens the SMS app.

### 3.3 Admin CRUD (Create, Read, Update, Delete)
From the Admin Dashboard:
*   **View Instructors**: Click "Manage Instructors" to see a table of all faculty.
*   **Edit**: Click the "Edit" (pencil) icon next to a name to modify details or schedule.
*   **Delete**: Click the "Delete" (trash) icon to remove an instructor. *Warning: This is immediate.*
*   **Add New**: Click "Add New Instructor" to create a blank record.

## 4. Troubleshooting / Reset

If the data appears corrupted, missing, or you simply want to restore the original demo dataset:

1.  Open the application in your browser.
2.  Open the **Developer Tools** (Press `F12` or `Ctrl+Shift+I`).
3.  Go to the **Console** tab.
4.  Type the following command and press Enter:
    ```javascript
    DataService.resetData()
    ```
5.  The page may need a refresh (`F5`), or the console will confirm "DataService: Seeding...".
6.  Navigate back to the homepage to see the fresh data.
