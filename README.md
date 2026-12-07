## Student Registration & Management App

### Overview

A responsive **Student Registration & Management System** built with React.js and Vite. It provides a clean dashboard interface to register students, validate inputs in real time, search records dynamically, edit existing student details, delete records with confirmation, and persist all data in the browser's `localStorage`.

### Features

- **Student registration**: Dedicated form capturing Full Name, Student ID / Register Number, Email, 10-digit Indian mobile number, Department, Year, Date of Birth, Gender, and optional Address.
- **Form validation**: Client-side validation with accessible inline error messages, duplicate Student ID detection, and toast notifications on success.
- **Search**: Case-insensitive real-time filtering across student name, Student ID, email, department, and phone number.
- **Edit**: Load any student's information into the form, update details with validation, or cancel editing at any time.
- **Delete**: Confirmation modal before removing a student record to prevent accidental deletion.
- **localStorage**: Automatic persistence under the `students` key with safe parsing so records survive browser refreshes.
- **Responsive UI**: Two-column dashboard layout on desktop and stacked card layout on tablet and mobile screens.
- **Dashboard statistics**: Live summary cards for Total Students, active Departments, and Recently Added students (last 7 days).

### Tech Stack

```text
React.js
Vite
JavaScript
HTML
CSS
localStorage
```

### Installation

1. Clone or download this repository and open the project directory.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal (for example `http://localhost:5173`).

### Project Structure

```text
src/
├── components/
│   ├── DashboardStats.jsx   # Summary metric cards (Total, Departments, Recently Added)
│   ├── DeleteModal.jsx      # Confirmation dialog before deleting a student
│   ├── Header.jsx           # Application title, subtitle, and icon
│   ├── SearchBar.jsx        # Real-time search input with clear button
│   ├── StudentForm.jsx      # Registration and edit form with inline validation
│   ├── StudentList.jsx      # Student directory table, empty state, and search results
│   ├── StudentRow.jsx       # Individual student row and mobile card layout
│   └── Toast.jsx            # Accessible feedback notification banner
├── utils/
│   ├── dateUtils.js         # Date formatting (DD MMM YYYY) and recent-registration check
│   ├── storage.js           # Safe localStorage read/write helpers
│   └── validation.js        # Field rules, constants, and duplicate ID checks
├── App.jsx                  # Root state management and CRUD handlers
├── App.css                  # Dashboard layout, components, and responsive styles
├── index.css                # Global CSS variables and base reset
└── main.jsx                 # React entry point
```

### How It Works

- **React State (`App.jsx`)**: Student records, search query, active edit target, delete confirmation target, and toast state are managed using `useState`. Derived dashboard counts and filtered search results are computed with `useMemo`.
- **Persistence (`localStorage`)**: Initial state lazily reads and validates existing records from `window.localStorage.getItem('students')`. A `useEffect` hook syncs updates back to `localStorage` whenever a student is added, edited, or deleted.

### Future Improvements

- Backend API and database integration (e.g., PostgreSQL or MongoDB)
- User authentication and role-based access control
- Export student records to CSV or Excel
- Pagination and sorting for large student directories
- Admin dashboard with department-wise analytics charts
