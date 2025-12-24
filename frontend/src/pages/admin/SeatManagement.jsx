import { useEffect, useState } from 'react';
import { Plus, MapPin } from 'lucide-react';
import { getAllSeats, createSeat, updateSeat } from '../../api/seatApi';
import { storage } from '../../utils/storage';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';

const SeatManagement = () => {
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSeatNumber, setNewSeatNumber] = useState('');

  useEffect(() => {
    fetchSeats();
  }, []);

  const fetchSeats = async () => {
    setLoading(true);
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setSeats([
          { id: 1, seat_number: 'A-01', is_active: true, is_occupied: true },
          { id: 2, seat_number: 'A-02', is_active: true, is_occupied: false },
          { id: 3, seat_number: 'A-03', is_active: true, is_occupied: true },
          { id: 4, seat_number: 'B-01', is_active: true, is_occupied: false },
          { id: 5, seat_number: 'B-02', is_active: true, is_occupied: true },
          { id: 6, seat_number: 'B-03', is_active: true, is_occupied: false },
          { id: 7, seat_number: 'C-01', is_active: false, is_occupied: false },
          { id: 8, seat_number: 'C-02', is_active: false, is_occupied: false }
        ]);
      } else {
        const response = await getAllSeats();
        setSeats(response.data);
      }
    } catch (error) {
      toast.error('Failed to load seats');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSeat = async (e) => {
    e.preventDefault();
    
    if (!newSeatNumber.trim()) {
      toast.error('Please enter a seat number');
      return;
    }

    try {
      await createSeat({ seat_number: newSeatNumber.trim() });
      toast.success('Seat created successfully');
      setNewSeatNumber('');
      setIsModalOpen(false);
      fetchSeats();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create seat');
    }
  };

  const handleToggleSeat = async (seat) => {
    try {
      await updateSeat(seat.id, { is_active: !seat.is_active });
      toast.success(`Seat ${seat.is_active ? 'deactivated' : 'activated'} successfully`);
      fetchSeats();
    } catch (error) {
      toast.error('Failed to update seat');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  const activeSeats = seats.filter(s => s.is_active);
  const occupiedCount = activeSeats.filter(s => s.is_occupied).length;
  const availableCount = activeSeats.filter(s => !s.is_occupied).length;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Seat Management</h1>
          <p className="text-gray-600 mt-1">Manage study room seats</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center">
          <Plus size={20} className="mr-2" />
          Add Seat
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Seats</p>
              <p className="text-3xl font-bold text-gray-900">{activeSeats.length}</p>
            </div>
            <MapPin className="text-primary-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Occupied</p>
              <p className="text-3xl font-bold text-green-600">{occupiedCount}</p>
            </div>
            <MapPin className="text-green-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Available</p>
              <p className="text-3xl font-bold text-blue-600">{availableCount}</p>
            </div>
            <MapPin className="text-blue-600" size={32} />
          </div>
        </div>
      </div>

      {/* Seats Grid */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">All Seats</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {seats.map(seat => (
            <div
              key={seat.id}
              className={`relative p-4 rounded-lg text-center cursor-pointer transition-all ${
                !seat.is_active
                  ? 'bg-gray-100 text-gray-400'
                  : seat.is_occupied
                  ? 'bg-green-100 text-green-800 border-2 border-green-300'
                  : 'bg-blue-100 text-blue-800 border-2 border-blue-300 hover:bg-blue-200'
              }`}
              onClick={() => handleToggleSeat(seat)}
            >
              <MapPin className="mx-auto mb-2" size={24} />
              <p className="font-semibold">{seat.seat_number}</p>
              <p className="text-xs mt-1">
                {!seat.is_active ? 'Inactive' : seat.is_occupied ? 'Occupied' : 'Available'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="card mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Legend</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-blue-100 border-2 border-blue-300 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-green-100 border-2 border-green-300 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Occupied</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-gray-100 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Inactive</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-3">
          * Click on a seat to activate/deactivate it
        </p>
      </div>

      {/* Add Seat Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setNewSeatNumber('');
        }}
        title="Add New Seat"
        size="small"
      >
        <form onSubmit={handleAddSeat}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Seat Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newSeatNumber}
              onChange={(e) => setNewSeatNumber(e.target.value)}
              className="input-field"
              placeholder="e.g., A1, B2, C3"
              autoFocus
            />
            <p className="text-sm text-gray-500 mt-2">
              Enter a unique identifier for the seat
            </p>
          </div>
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setNewSeatNumber('');
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Seat
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default SeatManagement;