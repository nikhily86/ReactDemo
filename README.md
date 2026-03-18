# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# ReactDemo
# User Directory (React)

## Overview

This project is a simple **User Directory application built using React**.
It allows users to view, search, filter, and manage a list of users. The application is built using **React functional components and hooks** with a modular component structure.

The goal of this project was to demonstrate core React concepts such as component composition, state management, and reusable UI components.

---

## Features

* Display a list of users
* Search users by **name or email**
* Filter users by **role**
* Filter users by **status (Active / Inactive)**
* View **detailed information** for a selected user
* Add new users using a form
* Basic form validation
* Debounced search for better performance
* localStorage persistence so added users remain after refresh

---

## Tech Stack

* React (Functional Components)
* React Hooks (useState, useEffect)
* JavaScript (ES6+)
* HTML & CSS

---

## Component Structure

The application is divided into small reusable components:

```
App
 ├── SearchBar
 ├── FilterPanel
 ├── UserList
 │    └── UserItem
 ├── UserDetails
 └── AddUserForm
```

### Component Responsibilities

**SearchBar**
Handles searching users by name or email.

**FilterPanel**
Provides dropdown filters for role and status.

**UserList**
Displays the list of users.

**UserItem**
Renders a single user card.

**UserDetails**
Displays full information of a selected user.

**AddUserForm**
Allows adding a new user with basic validation.

---

## Assumptions

* User data is stored in **local component state** since no backend API was provided.
* Newly added users are saved in **localStorage** to persist data between page reloads.

---

## Improvements With More Time

If more time was available, the following improvements could be added:

* Improved UI styling using a design system or component library
* Pagination for large datasets
* API integration with a backend service
* Form validation using a library such as React Hook Form
* Unit testing using Jest / React Testing Library
* Advanced performance optimizations

---

## How to Run the Project

Clone the repository:

```
git clone <your-repo-url>
```

Navigate to the project folder:

```
cd ReactDemo
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## Author

Nikhil Shukla
