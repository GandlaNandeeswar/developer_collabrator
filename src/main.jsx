import React from "react";

import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./index.css";

import App from "./App";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import Kanban from "./pages/Kanban";

import ProtectedRoute from "./components/ProtectedRoute";

import { AuthProvider } from "./context/AuthContext";

import Chat from "./pages/Chat";


ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          {/* HOME */}
          <Route
            path="/"
            element={<App />}
          />


          {/* LOGIN */}
          <Route
            path="/login"
            element={<Login />}
          />


          {/* REGISTER */}
          <Route
            path="/register"
            element={<Register />}
          />


          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />


          {/* KANBAN BOARD */}
          <Route
            path="/kanban"
            element={
              <ProtectedRoute>
                <Kanban />
              </ProtectedRoute>
            }
          />
          <Route
  path="/chat"
  element={
    <ProtectedRoute>
      <Chat />
    </ProtectedRoute>
  }
/>

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  </React.StrictMode>
);