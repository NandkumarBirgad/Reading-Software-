import { useEffect, useState } from 'react';
import { MapPin, Clock, CreditCard, Calendar } from 'lucide-react';
import { getStudentDashboard } from '../api/dashboardApi';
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
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getStudentDashboard();
      setDashboard(response.data);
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

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {student?.name}!
        </h1>
        <p className="text-gray-600 mt-2">Here&apos;s your study room information</p>
      </div>

      {/* Student Info Card */}
      <div className="card mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">My Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium">{student?.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Phone</p>
            <p className="font-medium">{student?.phone}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Monthly Fee</p>
            <p className="font-medium text-green-600">{formatCurrency(student?.monthly_fee)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <span className={`badge ${STATUS_COLORS[student?.status]}`}>
              {student?.status}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-600">Member Since</p>
            <p className="font-medium">{formatDate(student?.joining_date)}</p>
          </div>
        </div>
      </div>

      {/* Seat Information */}
      {seat ? (
        <div className="card mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="mr-2 text-primary-600" size={24} />
            My Seat Assignment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <MapPin className="mx-auto mb-2 text-blue-600" size={32} />
              <p className="text-sm text-gray-600">Seat Number</p>
              <p className="text-2xl font-bold text-blue-600">{seat.seat_number}</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Clock className="mx-auto mb-2 text-green-600" size={32} />
              <p className="text-sm text-gray-600">Shift</p>
              <p className="text-lg font-bold text-green-600">{seat.shift_name}</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Calendar className="mx-auto mb-2 text-purple-600" size={32} />
              <p className="text-sm text-gray-600">Timings</p>
              <p className="text-lg font-bold text-purple-600">
                {formatTime(seat.start_time)} - {formatTime(seat.end_time)}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="card mb-8 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start">
            <MapPin className="text-yellow-600 mt-1 mr-3" size={24} />
            <div>
              <h4 className="text-yellow-800 font-semibold">No Seat Assigned</h4>
              <p className="text-yellow-700 text-sm mt-1">
                Your seat is not yet assigned. You are currently on the waiting list. 
                Please contact the admin for more information.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Current Payment Status */}
      <div className="card mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <CreditCard className="mr-2 text-primary-600" size={24} />
          Current Month Payment
        </h3>
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-600">Payment For</p>
              <p className="text-xl font-bold text-gray-900">
                {getMonthName(currentPayment?.month)} {currentPayment?.year}
              </p>
            </div>
            <span className={`badge ${STATUS_COLORS[currentPayment?.status]}`}>
              {currentPayment?.status}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-gray-600">Amount</p>
            <p className="text-2xl font-bold text-primary-600">
              {formatCurrency(currentPayment?.amount)}
            </p>
          </div>
          {currentPayment?.status !== 'paid' && (
            <div className="mt-4 p-3 bg-yellow-100 rounded-lg">
              <p className="text-sm text-yellow-800">
                Please contact the admin to complete your payment.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Payment History */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Payments</h3>
        {dashboard?.payment_history?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Month
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Payment Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Mode
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dashboard.payment_history.map((payment, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getMonthName(payment.payment_month)} {payment.payment_year}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {formatDate(payment.payment_date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap capitalize">
                      {payment.payment_mode}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`badge ${STATUS_COLORS[payment.status]}`}>
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No payment history available</p>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;