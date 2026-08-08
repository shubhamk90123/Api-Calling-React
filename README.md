# 📸 Media Search & Collection App (React & Redux Toolkit)

A modern, fast, and responsive media search application that lets users search for **Photos**, **Videos**, and **GIFs** all in one place. Users can browse results in a clean grid and save their favorite media items to a persistent/local collections list.

This project is built to demonstrate integration with multiple third-party media APIs (Unsplash, Pexels, Giphy) using **Redux Toolkit** for centralized state management.

---

## 🚀 Key Features

* **Multi-Source Media Search**:
  * 📷 **Photos**: Powered by the **Unsplash API**
  * 🎥 **Videos**: Powered by the **Pexels API**
  * 🎭 **GIFs**: Powered by the **GIPHY API**
* **Centralized State Management**: Powered by Redux Toolkit for seamless search queries, results caching, tab changes, and collections state.
* **Personal Collections**: Add/remove search results to/from your personal collection with a single click.
* **Modern Design**: Styled using Tailwind CSS v4 for a sleek, responsive, and mobile-friendly dark UI.
* **User Notifications**: Toast messages powered by React-Toastify for adding and removing collection items.

---

## 🛠️ Tech Stack

* **Frontend Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/) (fast dev builds)
* **State Management**: [@reduxjs/toolkit](https://redux-toolkit.js.org/) & [react-redux](https://react-redux.js.org/)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
* **Routing**: [React Router v7](https://reactrouter.com/)
* **HTTP Client**: [Axios](https://axios-http.com/)
* **Notifications**: [React-Toastify](https://github.com/fkhadra/react-toastify)

---

## 📦 Installation & Setup

Follow these steps to run the project locally:

### 1. Clone the repository
```bash
git clone https://github.com/your-username/Api-Calling-React.git
cd Api-Calling-React
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Duplicate the `.env.example` file and rename it to `.env`:
```bash
cp .env.example .env
```
Open `.env` and fill in your API keys:
```env
VITE_UNSPLASH_KEY=your_unsplash_access_key
VITE_GIPSY_KEY=your_giphy_api_key
VITE_PEXELS_KEY=your_pexels_api_key
```
> **Note:** To obtain these keys, you will need to sign up for free developer accounts on:
> * [Unsplash Developer Portal](https://unsplash.com/developers)
> * [Pexels API Portal](https://www.pexels.com/api/)
> * [GIPHY Developer Portal](https://developers.giphy.com/)

---

## ⚙️ Available Scripts

In the project directory, you can run:

### `npm run dev`
Runs the app in development mode. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### `npm run build`
Builds the app for production to the `dist` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run lint`
Runs ESLint to check for code issues or code style guidelines.

### `npm run preview`
Locally previews the production build created by `npm run build`.