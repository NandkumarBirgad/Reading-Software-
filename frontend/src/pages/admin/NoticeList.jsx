import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Bell } from 'lucide-react';
import { getAllNotices, deleteNotice } from '../../api/noticeApi';
import { storage } from '../../utils/storage';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import NoticeForm from '../../components/admin/NoticeForm';
import toast from 'react-hot-toast';
import { formatDateTime, truncate } from '../../utils/formatters';

const NoticeList = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState({
    is_active: true,
    page: 1,
    limit: 10
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);

  useEffect(() => {
    fetchNotices();
  }, [filters]);

  const fetchNotices = async () => {
    setLoading(true);
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setNotices([
          {
            id: 1,
            title: 'Welcome to Study Room Management System',
            content: 'We are excited to have you join our study room management system. Please familiarize yourself with the rules and regulations.',
            target_audience: 'all',
            is_active: true,
            created_by_name: 'Admin',
            created_at: new Date().toISOString()
          },
          {
            id: 2,
            title: 'Fee Payment Reminder',
            content: 'Monthly fees are due by the 5th of each month. Late payments will incur a penalty of ₹50.',
            target_audience: 'students',
            is_active: true,
            created_by_name: 'Admin',
            created_at: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: 3,
            title: 'Timings Update',
            content: 'Due to maintenance work, the study room will be closed from 2 AM to 4 AM tonight.',
            target_audience: 'all',
            is_active: true,
            created_by_name: 'Admin',
            created_at: new Date(Date.now() - 172800000).toISOString()
          }
        ]);
        setPagination({ total: 3, page: 1, limit: 10, pages: 1 });
      } else {
        const response = await getAllNotices(filters);
        setNotices(response.data.data);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      toast.error('Failed to load notices');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this notice?')) {
      return;
    }

    try {
      await deleteNotice(id);
      toast.success('Notice deleted successfully');
      fetchNotices();
    } catch (error) {
      toast.error('Failed to delete notice');
    }
  };

  const handleEdit = (notice) => {
    setSelectedNotice(notice);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedNotice(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedNotice(null);
  };

  const handleSuccess = () => {
    handleModalClose();
    fetchNotices();
  };

  const columns = [
    {
      header: 'Title',
      accessor: 'title',
      cell: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.title}</div>
          <div className="text-sm text-gray-500">{truncate(row.content, 80)}</div>
        </div>
      )
    },
    {
      header: 'Target Audience',
      accessor: 'target_audience',
      cell: (row) => (
        <span className="capitalize badge badge-info">
          {row.target_audience}
        </span>
      )
    },
    {
      header: 'Status',
      accessor: 'is_active',
      cell: (row) => (
        <span className={`badge ${row.is_active ? 'badge-success' : 'badge-warning'}`}>
          {row.is_active ? 'Active' : 'Inactive'}
        </span>
      )
    },
    {
      header: 'Created By',
      accessor: 'created_by_name'
    },
    {
      header: 'Created At',
      accessor: 'created_at',
      cell: (row) => formatDateTime(row.created_at)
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
          <h1 className="text-3xl font-bold text-gray-900">Notices</h1>
          <p className="text-gray-600 mt-1">Manage announcements and notices</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center">
          <Plus size={20} className="mr-2" />
          Create Notice
        </button>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.is_active}
              onChange={(e) => setFilters({ ...filters, is_active: e.target.checked, page: 1 })}
              className="mr-2"
            />
            <span className="text-sm font-medium text-gray-700">Show Active Only</span>
          </label>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <Table
          columns={columns}
          data={notices}
          loading={loading}
          pagination={pagination}
          onPageChange={(page) => setFilters({ ...filters, page })}
        />
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedNotice ? 'Edit Notice' : 'Create Notice'}
        size="large"
      >
        <NoticeForm
          notice={selectedNotice}
          onSuccess={handleSuccess}
          onCancel={handleModalClose}
        />
      </Modal>
    </div>
  );
};

export default NoticeList;