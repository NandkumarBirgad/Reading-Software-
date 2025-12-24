import { useNavigate } from "react-router-dom";
import { Zap } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { APP_NAME, USER_ROLES } from "../utils/constants";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleDirectLogin = (role) => {
    console.log("CLICKED:", role); // ✅ हे console मध्ये दिसलं पाहिजे

    const mockUser = {
      id: role === USER_ROLES.ADMIN ? 1 : 2,
      name: role === USER_ROLES.ADMIN ? "Admin User" : "Student User",
      email:
        role === USER_ROLES.ADMIN
          ? "admin@abhyasika.com"
          : "student@abhyasika.com",
      role,
    };

    // 🔐 mock login (NO backend)
    login(mockUser, role, "mock-token-123");

    // 🚀 redirect
    navigate(
      role === USER_ROLES.ADMIN
        ? "/admin/dashboard"
        : "/student/dashboard"
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-[420px] text-center">
        <h1 className="text-3xl font-bold mb-2">{APP_NAME}</h1>
        <p className="text-gray-500 mb-6">Study Room Management</p>

        <button
          type="button"
          onClick={() => handleDirectLogin(USER_ROLES.ADMIN)}
          className="w-full mb-4 py-3 rounded-lg bg-blue-600 text-white font-semibold flex items-center justify-center gap-2"
        >
          <Zap size={18} />
          Login as Admin
        </button>

        <button
          type="button"
          onClick={() => handleDirectLogin(USER_ROLES.STUDENT)}
          className="w-full py-3 rounded-lg bg-green-600 text-white font-semibold flex items-center justify-center gap-2"
        >
          <Zap size={18} />
          Login as Student
        </button>
      </div>
    </div>
  );
};

export default Login;
