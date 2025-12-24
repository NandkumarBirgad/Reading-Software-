import { useEffect, useState } from 'react';
import { MapPin, Clock, CreditCard, Calendar, CheckCircle, AlertCircle, Zap } from 'lucide-react';
import { getStudentDashboard } from '../api/dashboardApi';
import { storage } from '../utils/storage';
import StatCard from '../components/common/StatCard';
import Loader from '../components/common/Loader';
import toast from 'react-hot-toast';
import { formatCurrency, formatDate, formatTime, getMonthName } from '../utils/formatters';
import { STATUS_COLORS } from '../utils/constants';

const StudentDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setDashboard({
          student: {
            name: 'Student User',
            email: 'student@example.com',
            phone: '+91 9876543210',
            monthly_fee: 1500,
            status: 'active',
            joining_date: '2024-01-15'
          },
          seat: {
            seat_number: 'A-15',
            shift_name: 'Morning',
            start_time: '09:00:00',
            end_time: '13:00:00'
          },
          current_payment: {
            month: new Date().getMonth() + 1,
            year: new Date().getFullYear(),
            amount: 1500,
            status: 'paid'
          },
          payment_history: [
            {
              payment_month: new Date().getMonth() + 1,
              payment_year: new Date().getFullYear(),
              amount: 1500,
              payment_date: new Date().toISOString().split('T')[0],
              payment_mode: 'online',
              status: 'paid'
            },
            {
              payment_month: new Date().getMonth(),
              payment_year: new Date().getFullYear(),
              amount: 1500,
              payment_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
              payment_mode: 'cash',
              status: 'paid'
            }
          ]
        });
      } else {
        const response = await getStudentDashboard();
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

  const currentPayment = dashboard?.current_payment;
  const student = dashboard?.student;
  const seat = dashboard?.seat;
  const isPaid = currentPayment?.status === 'paid';

  return (
    <div className="space-y-8">
      {/* Header with Greeting */}
      <div className="fade-in">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome, {student?.name}! 👋
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Your study room dashboard</p>
      </div>

      {/* Student Info Card */}
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg p-8 border border-blue-100">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <Zap className="text-blue-600 mr-2" size={28} />
          My Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all">
            <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-1">Email</p>
            <p className="font-medium text-gray-900">{student?.email}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all">
            <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-1">Phone</p>
            <p className="font-medium text-gray-900">{student?.phone}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all">
            <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-1">Monthly Fee</p>
            <p className="font-bold text-green-600 text-lg">{formatCurrency(student?.monthly_fee)}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all">
            <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-1">Status</p>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${STATUS_COLORS[student?.status]}`}>
              {student?.status}
            </span>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all">
            <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-1">Member Since</p>
            <p className="font-medium text-gray-900">{formatDate(student?.joining_date)}</p>
          </div>
        </div>
      </div>

      {/* Seat Assignment */}
      {seat ? (
        <div className="bg-gradient-to-br from-white to-green-50 rounded-2xl shadow-lg p-8 border border-green-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <MapPin className="text-green-600 mr-2" size={28} />
            My Seat Assignment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200 text-center hover:shadow-lg transition-all">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-white" size={32} />
              </div>
              <p className="text-sm text-gray-600 font-semibold uppercase mb-2">Seat Number</p>
              <p className="text-4xl font-bold text-blue-600">{seat.seat_number}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border border-green-200 text-center hover:shadow-lg transition-all">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <p className="text-sm text-gray-600 font-semibold uppercase mb-2">Shift</p>
              <p className="text-2xl font-bold text-green-600">{seat.shift_name}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200 text-center hover:shadow-lg transition-all">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <p className="text-sm text-gray-600 font-semibold uppercase mb-2">Timings</p>
              <p className="text-lg font-bold text-purple-600">
                {formatTime(seat.start_time)} - {formatTime(seat.end_time)}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-2xl p-8 hover:shadow-lg transition-all">
          <div className="flex items-start">
            <div className="bg-yellow-600 p-3 rounded-lg mr-4 flex-shrink-0">
              <AlertCircle className="text-white" size={24} />
            </div>
            <div>
              <h4 className="text-yellow-900 font-bold text-lg">No Seat Assigned Yet</h4>
              <p className="text-yellow-800 text-base mt-2">
                Your seat is not yet assigned. You are currently on the waiting list. 
                The admin will assign you a seat soon. Please contact the admin for more information.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Current Payment Status */}
      <div className={`bg-gradient-to-br from-white ${isPaid ? 'to-green-50' : 'to-orange-50'} rounded-2xl shadow-lg p-8 border ${isPaid ? 'border-green-100' : 'border-orange-100'}`}>
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <CreditCard className={`mr-2 ${isPaid ? 'text-green-600' : 'text-orange-600'}`} size={28} />
          Current Month Payment
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Payment For</p>
            <p className="text-2xl font-bold text-gray-900">
              {getMonthName(currentPayment?.month)} {currentPayment?.year}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Amount</p>
            <p className="text-3xl font-bold text-blue-600">
              {formatCurrency(currentPayment?.amount)}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 flex items-center justify-center">
            <div className="text-center">
              {isPaid ? (
                <>
                  <CheckCircle className="text-green-600 mx-auto mb-2" size={40} />
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="text-lg font-bold text-green-600">Paid</p>
                </>
              ) : (
                <>
                  <AlertCircle className="text-orange-600 mx-auto mb-2" size={40} />
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="text-lg font-bold text-orange-600">{currentPayment?.status}</p>
                </>
              )}
            </div>
          </div>
        </div>
        {!isPaid && (
          <div className="mt-6 p-4 bg-orange-100 border border-orange-300 rounded-lg">
            <p className="text-orange-800 font-medium">
              ⚠️ Please contact the admin to complete your payment.
            </p>
          </div>
        )}
      </div>

      {/* Recent Payment History */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Payments</h3>
        {dashboard?.payment_history?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Month</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Amount</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Payment Date</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Mode</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.payment_history.map((payment, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">
                        {getMonthName(payment.payment_month)} {payment.payment_year}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-green-600">{formatCurrency(payment.amount)}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{formatDate(payment.payment_date)}</td>
                    <td className="px-6 py-4 capitalize text-gray-700 font-medium">
                      {payment.payment_mode}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[payment.status]}`}>
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <CreditCard className="mx-auto text-gray-400 mb-3" size={48} />
            <p className="text-gray-500 text-lg">No payment history available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;