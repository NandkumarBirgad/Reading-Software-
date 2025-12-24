import { useEffect, useState } from 'react';
import { Users, MapPin, CreditCard, AlertCircle, TrendingUp, Clock } from 'lucide-react';
import { getAdminDashboard } from '../api/dashboardApi';
import { storage } from '../utils/storage';
import StatCard from '../components/common/StatCard';
import Loader from '../components/common/Loader';
import toast from 'react-hot-toast';
import { formatCurrency, getMonthName } from '../utils/formatters';

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setDashboard({
          students: {
            total: 150,
            active: 120,
            waiting: 15
          },
          seats: {
            total: 200,
            occupied: 120,
            available: 80,
            occupancy_percentage: 60
          },
          payments: {
            current_month: {
              month: new Date().getMonth() + 1,
              total_collection: 45000,
              paid_count: 105,
              pending_amount: 15000
            },
            overdue: {
              count: 8,
              amount: 12000
            }
          }
        });
      } else {
        const response = await getAdminDashboard();
        setDashboard(response.data);
      }
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  const currentMonth = getMonthName(dashboard?.payments?.current_month?.month);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="fade-in">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Welcome back! Here&apos;s your real-time overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={dashboard?.students?.total || 0}
          icon={Users}
          color="blue"
          description="All registered students"
        />
        <StatCard
          title="Active Students"
          value={dashboard?.students?.active || 0}
          icon={Users}
          color="green"
          description="Currently studying"
        />
        <StatCard
          title="Available Seats"
          value={dashboard?.seats?.available || 0}
          icon={MapPin}
          color="purple"
          description="Ready to assign"
        />
        <StatCard
          title="Waiting List"
          value={dashboard?.students?.waiting || 0}
          icon={AlertCircle}
          color="yellow"
          description="Pending assignment"
        />
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Month Collection */}
        <div className="bg-gradient-to-br from-white to-green-50 rounded-2xl shadow-lg p-8 border border-green-100 hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">{currentMonth} Collection</h3>
            <CreditCard className="text-green-600" size={32} />
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-600 font-medium">Total Collection</span>
              <span className="text-3xl font-bold text-green-600">
                {formatCurrency(dashboard?.payments?.current_month?.total_collection)}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-sm text-gray-600 mb-1">Paid Students</p>
                <p className="text-2xl font-bold text-green-600">
                  {dashboard?.payments?.current_month?.paid_count || 0}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-sm text-gray-600 mb-1">Pending Amount</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {formatCurrency(dashboard?.payments?.current_month?.pending_amount)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Seat Occupancy */}
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg p-8 border border-blue-100 hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Seat Occupancy</h3>
            <MapPin className="text-blue-600" size={32} />
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
                <p className="text-xs text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">{dashboard?.seats?.total || 0}</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
                <p className="text-xs text-gray-600">Occupied</p>
                <p className="text-2xl font-bold text-green-600">{dashboard?.seats?.occupied || 0}</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
                <p className="text-xs text-gray-600">Available</p>
                <p className="text-2xl font-bold text-blue-600">{dashboard?.seats?.available || 0}</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
                <span>Occupancy Rate</span>
                <span className="text-blue-600">{dashboard?.seats?.occupancy_percentage || 0}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${dashboard?.seats?.occupancy_percentage || 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overdue Payments Alert */}
        {dashboard?.payments?.overdue?.count > 0 && (
          <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300 rounded-2xl p-6 hover:shadow-lg transition-all">
            <div className="flex items-start">
              <div className="bg-red-600 p-3 rounded-lg mr-4">
                <AlertCircle className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <h4 className="text-red-900 font-bold text-lg">Overdue Payments</h4>
                <p className="text-red-800 text-sm mt-1">
                  <span className="font-semibold">{dashboard.payments.overdue.count}</span> student(s) have overdue payments
                </p>
                <p className="text-red-700 font-bold text-lg mt-2">
                  {formatCurrency(dashboard.payments.overdue.amount)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-2xl p-6 hover:shadow-lg transition-all">
          <div className="flex items-start">
            <div className="bg-purple-600 p-3 rounded-lg mr-4">
              <TrendingUp className="text-white" size={24} />
            </div>
            <div className="flex-1">
              <h4 className="text-purple-900 font-bold text-lg">Recent Activity</h4>
              <p className="text-purple-800 text-sm mt-1">
                System is running smoothly with all services active
              </p>
              <div className="flex items-center mt-2 text-green-600 font-semibold text-sm">
                <Clock size={16} className="mr-1" />
                Last updated: Just now
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;