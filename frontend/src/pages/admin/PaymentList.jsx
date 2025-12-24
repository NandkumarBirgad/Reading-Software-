import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Filter } from 'lucide-react';
import { getAllPayments, deletePayment, getDueList } from '../../api/paymentApi';
import { getAllStudents } from '../../api/studentApi';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import PaymentForm from '../../components/admin/PaymentForm';
import toast from 'react-hot-toast';
import { formatDate, formatCurrency, getMonthName } from '../../utils/formatters';
import { STATUS_COLORS, MONTHS } from '../../utils/constants';

const PaymentList = () => {
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    payment_month: '',
    payment_year: new Date().getFullYear(),
    page: 1,
    limit: 10
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showDueList, setShowDueList] = useState(false);
  const [dueList, setDueList] = useState([]);

  // Fetch payments when filters change
  useEffect(() => {
    fetchPayments();
  }, [filters.status, filters.payment_month, filters.payment_year, filters.page]); // ✅ Only watch specific properties

  // Fetch students only once on mount
  useEffect(() => {
    fetchStudents();
  }, []); // ✅ Empty dependency array

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const response = await getAllPayments(filters);
      setPayments(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setStudents([
          { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', monthly_fee: 1500, status: 'active' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211', monthly_fee: 1500, status: 'active' }
        ]);
      } else {
        const response = await getAllStudents({ status: 'active', limit: 1000 });
        setStudents(response.data.data);
      }
    } catch (error) {
      console.error('Failed to load students');
    }
  };

  const fetchDueList = async () => {
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setDueList([
          {
            student_id: 3,
            student_name: 'Bob Johnson',
            student_email: 'bob@example.com',
            student_phone: '+91 9876543212',
            monthly_fee: 1500,
            payment_month: new Date().getMonth() + 1,
            payment_year: new Date().getFullYear(),
            is_overdue: true
          }
        ]);
        setShowDueList(true);
      } else {
        const response = await getDueList({
          month: filters.payment_month || undefined,
          year: filters.payment_year
        });
        setDueList(response.data);
        setShowDueList(true);
      }
    } catch (error) {
      toast.error('Failed to load due list');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this payment?')) {
      return;
    }

    try {
      await deletePayment(id);
      toast.success('Payment deleted successfully');
      fetchPayments();
    } catch (error) {
      toast.error('Failed to delete payment');
    }
  };

  const handleEdit = (payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedPayment(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedPayment(null);
  };

  const handleSuccess = () => {
    handleModalClose();
    fetchPayments();
  };

  const columns = [
    {
      header: 'Student',
      cell: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.student_name}</div>
          <div className="text-sm text-gray-500">{row.student_email}</div>
        </div>
      )
    },
    {
      header: 'Amount',
      accessor: 'amount',
      cell: (row) => (
        <span className="font-semibold">{formatCurrency(row.amount)}</span>
      )
    },
    {
      header: 'Payment For',
      cell: (row) => (
        <span>{getMonthName(row.payment_month)} {row.payment_year}</span>
      )
    },
    {
      header: 'Payment Date',
      accessor: 'payment_date',
      cell: (row) => formatDate(row.payment_date)
    },
    {
      header: 'Mode',
      accessor: 'payment_mode',
      cell: (row) => (
        <span className="capitalize">{row.payment_mode}</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      cell: (row) => (
        <span className={`badge ${STATUS_COLORS[row.status]}`}>
          {row.status}
        </span>
      )
    },
    {
      header: 'Created By',
      accessor: 'created_by_name'
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleEdit(row)}
            className="text-blue-600 hover:text-blue-800"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => handleDelete(row.id)}
            className="text-red-600 hover:text-red-800"
          >
            <Trash2 size={18} />
          </button>
        </div>
      )
    }
  ];

  const dueListColumns = [
    {
      header: 'Student',
      cell: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.student_name}</div>
          <div className="text-sm text-gray-500">{row.student_phone}</div>
        </div>
      )
    },
    {
      header: 'Email',
      accessor: 'student_email'
    },
    {
      header: 'Monthly Fee',
      cell: (row) => formatCurrency(row.monthly_fee)
    },
    {
      header: 'For Month',
      cell: (row) => `${getMonthName(row.payment_month)} ${row.payment_year}`
    },
    {
      header: 'Status',
      cell: (row) => (
        <span className={`badge ${row.is_overdue ? 'badge-danger' : 'badge-warning'}`}>
          {row.is_overdue ? 'Overdue' : 'Pending'}
        </span>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600 mt-1">Manage payment records</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={fetchDueList}
            className="btn-secondary flex items-center"
          >
            <Filter size={20} className="mr-2" />
            Due List
          </button>
          <button onClick={handleAdd} className="btn-primary flex items-center">
            <Plus size={20} className="mr-2" />
            Add Payment
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
              className="input-field"
            >
              <option value="">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Month
            </label>
            <select
              value={filters.payment_month}
              onChange={(e) => setFilters({ ...filters, payment_month: e.target.value, page: 1 })}
              className="input-field"
            >
              <option value="">All Months</option>
              {MONTHS.map((month, index) => (
                <option key={index} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year
            </label>
            <select
              value={filters.payment_year}
              onChange={(e) => setFilters({ ...filters, payment_year: e.target.value, page: 1 })}
              className="input-field"
            >
              {[2024, 2025, 2026].map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <Table
          columns={columns}
          data={payments}
          loading={loading}
          pagination={pagination}
          onPageChange={(page) => setFilters({ ...filters, page })}
        />
      </div>

      {/* Add/Edit Payment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedPayment ? 'Edit Payment' : 'Add Payment'}
        size="large"
      >
        <PaymentForm
          payment={selectedPayment}
          students={students}
          onSuccess={handleSuccess}
          onCancel={handleModalClose}
        />
      </Modal>

      {/* Due List Modal */}
      <Modal
        isOpen={showDueList}
        onClose={() => setShowDueList(false)}
        title="Due List"
        size="xlarge"
      >
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing students who haven&apos;t paid for {filters.payment_month ? getMonthName(filters.payment_month) : 'current month'} {filters.payment_year}
          </p>
        </div>
        <Table
          columns={dueListColumns}
          data={dueList}
          loading={false}
        />
      </Modal>
    </div>
  );
};

export default PaymentList;