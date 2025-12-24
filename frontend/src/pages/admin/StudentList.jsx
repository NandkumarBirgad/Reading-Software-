import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Search, Filter } from 'lucide-react';
import { getAllStudents, deleteStudent } from '../../api/studentApi';
import { getAllSeats } from '../../api/seatApi';
import { getAllShifts } from '../../api/shiftApi';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import StudentForm from '../../components/admin/StudentForm';
import toast from 'react-hot-toast';
import { formatDate, formatCurrency, formatPhone } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [seats, setSeats] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    page: 1,
    limit: 10
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
    fetchSeats();
    fetchShifts();
  }, [filters]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setStudents([
          {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91 9876543210',
            seat_number: 'A-01',
            shift_name: 'Morning',
            monthly_fee: 1500,
            status: 'active',
            joining_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          },
          {
            id: 2,
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+91 9876543211',
            seat_number: 'B-05',
            shift_name: 'Evening',
            monthly_fee: 1500,
            status: 'active',
            joining_date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          }
        ]);
        setPagination({ total: 2, page: 1, limit: 10, pages: 1 });
      } else {
        const response = await getAllStudents(filters);
        setStudents(response.data.data);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      toast.error('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const fetchSeats = async () => {
    try {
      const response = await getAllSeats({ is_active: true });
      setSeats(response.data);
    } catch (error) {
      console.error('Failed to load seats');
    }
  };

  const fetchShifts = async () => {
    try {
      const response = await getAllShifts({ active_only: true });
      setShifts(response.data);
    } catch (error) {
      console.error('Failed to load shifts');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return;
    }

    try {
      await deleteStudent(id);
      toast.success('Student deleted successfully');
      fetchStudents();
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  const handleSuccess = () => {
    handleModalClose();
    fetchStudents();
  };

  const columns = [
    {
      header: 'Name',
      accessor: 'name',
      cell: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.name}</div>
          <div className="text-sm text-gray-500">{row.email}</div>
        </div>
      )
    },
    {
      header: 'Phone',
      accessor: 'phone',
      cell: (row) => formatPhone(row.phone)
    },
    {
      header: 'Seat',
      accessor: 'seat_number',
      cell: (row) => row.seat_number || <span className="text-gray-400">Not assigned</span>
    },
    {
      header: 'Shift',
      accessor: 'shift_name',
      cell: (row) => row.shift_name || <span className="text-gray-400">Not assigned</span>
    },
    {
      header: 'Monthly Fee',
      accessor: 'monthly_fee',
      cell: (row) => formatCurrency(row.monthly_fee)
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
      header: 'Joining Date',
      accessor: 'joining_date',
      cell: (row) => formatDate(row.joining_date)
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

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Students</h1>
          <p className="text-gray-600 mt-1">Manage student registrations</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center">
          <Plus size={20} className="mr-2" />
          Add Student
        </button>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, email, phone..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
                className="input-field pl-10"
              />
            </div>
          </div>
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
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="waiting">Waiting</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <Table
          columns={columns}
          data={students}
          loading={loading}
          pagination={pagination}
          onPageChange={(page) => setFilters({ ...filters, page })}
        />
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedStudent ? 'Edit Student' : 'Add Student'}
        size="large"
      >
        <StudentForm
          student={selectedStudent}
          seats={seats}
          shifts={shifts}
          onSuccess={handleSuccess}
          onCancel={handleModalClose}
        />
      </Modal>
    </div>
  );
};

export default StudentList;