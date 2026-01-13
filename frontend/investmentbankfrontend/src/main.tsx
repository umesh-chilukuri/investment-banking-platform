import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "./app/store";
import { restoreSession, fetchUserProfile } from "./features/auth/authSlice";
import './index.css'
import App from './App.tsx'

// Restore session on app load
const token = localStorage.getItem("token");
if (token) {
  // Try to restore session by fetching user profile
  store.dispatch(restoreSession({ token, username: null, role: null }));
  // Fetch profile to get user details
  store.dispatch(fetchUserProfile());
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
)
