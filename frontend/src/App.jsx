import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleBasedRoute from "./routes/RoleBasedRoute";
import { USER_ROLES } from "./utils/constants";

// layouts
import AdminLayout from "./layouts/AdminLayout";
import StudentLayout from "./layouts/StudentLayout";

// pages
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProfile from "./pages/admin/AdminProfile";
import PaymentList from "./pages/admin/PaymentList";
import NoticeList from "./pages/admin/NoticeList";
import StudentDashboard from "./pages/StudentDashboard";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* 🔐 AUTHENTICATED ROUTES */}
          <Route element={<ProtectedRoute />}>
            
            {/* ================= ADMIN ================= */}
            <Route
              path="/admin"
              element={<RoleBasedRoute allowedRoles={[USER_ROLES.ADMIN]} />}
            >
              <Route element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="profile" element={<AdminProfile />} />
                <Route path="payments" element={<PaymentList />} />
                <Route path="notices" element={<NoticeList />} />
              </Route>
            </Route>

            {/* ================= STUDENT ================= */}
            <Route
              path="/student"
              element={<RoleBasedRoute allowedRoles={[USER_ROLES.STUDENT]} />}
            >
              <Route element={<StudentLayout />}>
                <Route path="dashboard" element={<StudentDashboard />} />
              </Route>
            </Route>

          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
