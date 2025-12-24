import { useEffect, useState } from 'react';
import { CreditCard } from 'lucide-react';
import { getStudentPaymentHistory } from '../../api/paymentApi';
import { useAuth } from '../../hooks/useAuth';
import { storage } from '../../utils/storage';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';
import { formatDate, formatCurrency, getMonthName } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';

const StudentPaymentHistory = () => {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setPayments([
          {
            id: 1,
            payment_month: new Date().getMonth() + 1,
            payment_year: new Date().getFullYear(),
            amount: 1500,
            payment_date: new Date().toISOString().split('T')[0],
            payment_mode: 'online',
            status: 'paid',
            transaction_id: 'TXN_001234',
            remarks: 'Monthly fee payment'
          },
          {
            id: 2,
            payment_month: new Date().getMonth(),
            payment_year: new Date().getFullYear(),
            amount: 1500,
            payment_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            payment_mode: 'cash',
            status: 'paid',
            transaction_id: 'TXN_001235',
            remarks: 'Previous month fee'
          },
          {
            id: 3,
            payment_month: new Date().getMonth() - 1,
            payment_year: new Date().getFullYear(),
            amount: 1500,
            payment_date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            payment_mode: 'online',
            status: 'paid',
            transaction_id: 'TXN_001236',
            remarks: 'Two months ago fee'
          }
        ]);
      } else {
        const response = await getStudentPaymentHistory(user?.id);
        setPayments(response.data);
      }
    } catch (error) {
      toast.error('Failed to load payment history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  const totalPaid = payments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + parseFloat(p.amount), 0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Payment History</h1>
        <p className="text-gray-600 mt-1">View all your payment transactions</p>
      </div>

      {/* Summary Card */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Amount Paid</p>
            <p className="text-3xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
          </div>
          <CreditCard className="text-primary-600" size={48} />
        </div>
      </div>

      {/* Payment Table */}
      <div className="card">
        {payments.length === 0 ? (
          <div className="text-center py-12">
            <CreditCard className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-500">No payment history available</p>
          </div>
        ) : (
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Remarks
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">
                        {getMonthName(payment.payment_month)} {payment.payment_year}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold">{formatCurrency(payment.amount)}</span>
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
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{payment.remarks || '-'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentPaymentHistory;