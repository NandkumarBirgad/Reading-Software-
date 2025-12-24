import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Clock } from 'lucide-react';
import { getAllShifts, createShift, updateShift, deleteShift } from '../../api/shiftApi';
import { storage } from '../../utils/storage';
import Modal from '../../components/common/Modal';
import ShiftForm from '../../components/admin/ShiftForm';
import toast from 'react-hot-toast';
import { formatTime } from '../../utils/formatters';

const ShiftManagement = () => {
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState(null);

  useEffect(() => {
    fetchShifts();
  }, []);

  const fetchShifts = async () => {
    setLoading(true);
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setShifts([
          {
            id: 1,
            name: 'Morning',
            start_time: '09:00:00',
            end_time: '13:00:00',
            is_active: true
          },
          {
            id: 2,
            name: 'Afternoon',
            start_time: '14:00:00',
            end_time: '18:00:00',
            is_active: true
          },
          {
            id: 3,
            name: 'Evening',
            start_time: '19:00:00',
            end_time: '23:00:00',
            is_active: true
          },
          {
            id: 4,
            name: 'Night',
            start_time: '00:00:00',
            end_time: '04:00:00',
            is_active: false
          }
        ]);
      } else {
        const response = await getAllShifts();
        setShifts(response.data);
      }
    } catch (error) {
      toast.error('Failed to load shifts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this shift?')) {
      return;
    }

    try {
      await deleteShift(id);
      toast.success('Shift deleted successfully');
      fetchShifts();
    } catch (error) {
      toast.error('Failed to delete shift');
    }
  };

  const handleEdit = (shift) => {
    setSelectedShift(shift);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedShift(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedShift(null);
  };

  const handleSuccess = () => {
    handleModalClose();
    fetchShifts();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shift Management</h1>
          <p className="text-gray-600 mt-1">Manage study room time slots</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center">
          <Plus size={20} className="mr-2" />
          Add Shift
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shifts.map((shift) => (
          <div key={shift.id} className={`card ${!shift.is_active ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                  <Clock className="text-primary-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{shift.name}</h3>
                  <span className={`text-xs ${shift.is_active ? 'text-green-600' : 'text-gray-500'}`}>
                    {shift.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(shift)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(shift.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Start Time:</span>
                <span className="font-semibold">{formatTime(shift.start_time)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">End Time:</span>
                <span className="font-semibold">{formatTime(shift.end_time)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {shifts.length === 0 && (
        <div className="card text-center py-12">
          <Clock className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500">No shifts configured</p>
          <button onClick={handleAdd} className="btn-primary mt-4">
            Add Your First Shift
          </button>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedShift ? 'Edit Shift' : 'Add Shift'}
        size="medium"
      >
        <ShiftForm
          shift={selectedShift}
          onSuccess={handleSuccess}
          onCancel={handleModalClose}
        />
      </Modal>
    </div>
  );
};

export default ShiftManagement;