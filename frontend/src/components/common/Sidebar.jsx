import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  Users,
  CreditCard,
  MapPin,
  Clock,
  Bell,
  BarChart3,
  FileText,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { USER_ROLES } from "../../utils/constants";

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  // 🔥 ROLE NORMALIZATION (MAIN FIX)
  const role = user?.role?.toUpperCase();

  const adminMenuItems = [
    { path: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/admin/profile", icon: User, label: "My Profile" },
    { path: "/admin/students", icon: Users, label: "Students" },
    { path: "/admin/payments", icon: CreditCard, label: "Payment History" },
    { path: "/admin/seats", icon: MapPin, label: "Seats" },
    { path: "/admin/shifts", icon: Clock, label: "Shifts" },
    { path: "/admin/notices", icon: Bell, label: "Notices" },
    { path: "/admin/reports", icon: BarChart3, label: "Reports" },
    { path: "/admin/audit-logs", icon: FileText, label: "Audit Logs" },
  ];

  const studentMenuItems = [
    { path: "/student/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/student/profile", icon: Users, label: "My Profile" },
    { path: "/student/payments", icon: CreditCard, label: "Payment History" },
    { path: "/student/notices", icon: Bell, label: "Notices" },
  ];

  // ✅ FIXED MENU LOGIC
  const menuItems =
    role === USER_ROLES.ADMIN ? adminMenuItems : studentMenuItems;

  return (
    <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl min-h-screen sticky top-0 overflow-y-auto">
      {/* Sidebar Header */}
      <div className="px-6 py-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            {role === USER_ROLES.ADMIN ? "A" : "S"}
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              {role === USER_ROLES.ADMIN ? "Admin" : "Student"}
            </p>
            <p className="text-xs text-gray-400">{user?.name}</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="px-3 py-6">
        <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
          Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-4 py-3 mt-1 rounded-lg transition-all duration-300 group ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <div className="flex items-center">
                <Icon
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="ml-3 font-medium text-sm">
                  {item.label}
                </span>
              </div>

              {isActive && (
                <ChevronRight size={18} className="text-white" />
              )}

              {item.badge && (
                <span className="ml-2 px-2 py-1 bg-red-500 text-white text-xs rounded-full font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="absolute bottom-0 left-0 right-0 px-3 py-6 border-t border-gray-700 bg-gradient-to-t from-gray-900 to-transparent">
        <div className="bg-blue-600/20 border border-blue-500/30 rounded-lg p-4 text-center">
          <p className="text-xs text-gray-300 mb-2">Need help?</p>
          <button className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
