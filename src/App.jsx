import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "./auth/AuthProvider";
// import MainLayout from "./layouts/MainLayout";
import RequireAuth from "./routes/RequireRole";
import PublicRoute from "./routes/PublicRoute";

import Login from "./Pages/Login";
import NotFound from "./Pages/NotFound";
import Home from "./Pages/Home";
import Unauthorised from "./Pages/Unauthorised";
import Dashboard from "./Pages/Dashboard";
import Profile from "./Pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* <Route path="/" element={<MainLayout />}> */}

          <Route
            path="/"
            element={
              <RequireAuth role={["admin", "user"]}>
                <Home />
              </RequireAuth>
            }
          />

          {/* Public-only pages (login/register) */}
          <Route
            path="login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="profile"
            element={
              <RequireAuth role={["admin"]}>
                <Profile />
              </RequireAuth>
            }
          />

          <Route
            path="unauthorised"
            element={
              <PublicRoute>
                <Unauthorised />
              </PublicRoute>
            }
          />

          {/* Private pages */}
          <Route
            path="dashboard"
            element={
              <RequireAuth role={["admin", "user"]}>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="profile"
            element={
              <RequireAuth role={["admin"]}>{/* <Profile /> */}</RequireAuth>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
