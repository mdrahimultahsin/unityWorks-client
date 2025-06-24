# UnityWorks Client (Frontend)

A React-based platform for discovering, creating, and joining social development events like road cleaning and tree plantations.

## Live URL

Deployed at: `https://unityworks-da908.web.app/`

---

## Features

* Firebase Authentication (Email/Password & Google Login)
* Route protection
* Fully responsive layout for mobile, tablet, and desktop
* Private Routes for creating, managing, and viewing joined events
* Event search and filter using backend MongoDB query
* Eye-friendly UI using TailwindCSS and DaisyUI
* Date validation using `react-datepicker`
* Theme toggler (Light/Dark mode)
* Toast & Alert feedback (toastlify, SweetAlert2)

---

## Pages & Routes

### Public Routes:

* `/` - Home page (Banner, Features, Gallery, Newsletter)
* `/login` - User Login
* `/register` - User Registration
* `/upcoming-events` - View all future events

### Private Routes:

* `/create-event` - Form to create new event
* `/view-event/:id` - Single event details with join functionality
* `/joined-events` - Events user has joined
* `/manage-events` - Events created by the user

---

## Tech Stack & Packages

* **React**
* **React Router DOM**
* **Firebase** (Auth)
* **Axios**
* **Tailwind CSS**
* **DaisyUI**
* **Toastlify**(Alerts)
* **SweetAlert2** (Success)
* **React Icons**
* **React Datepicker** (date input validation)

---

## Deployment Notes

* Hosted on Firebase
* Firebase config keys secured using `.env.local` file


