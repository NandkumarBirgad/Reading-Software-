import { useState, useEffect } from 'react';
import { createStudent, updateStudent } from '../../api/studentApi';
import toast from 'react-hot-toast';
import { validateField } from '../../utils/validators';

const StudentForm = ({ student, seats, shifts, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    seat_id: '',
    shift_id: '',
    monthly_fee: '',
    joining_date: new Date().toISOString().split('T')[0]
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        email: student.email || '',
        password: '',
        phone: student.phone || '',
        address: student.address || '',
        seat_id: student.seat_id || '',
        shift_id: student.shift_id || '',
        monthly_fee: student.monthly_fee || '',
        joining_date: student.joining_date ? student.joining_date.split('T')[0] : ''
      });
    }
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validate = () => {
    const newErrors = {};

    newErrors.name = validateField('Name', formData.name, { required: true, minLength: 2, maxLength: 100 });
    newErrors.email = validateField('Email', formData.email, { required: true, email: true });
    newErrors.phone = validateField('Phone', formData.phone, { required: true, phone: true });
    newErrors.monthly_fee = validateField('Monthly Fee', formData.monthly_fee, { required: true, min: 0 });
    newErrors.joining_date = validateField('Joining Date', formData.joining_date, { required: true });

    // Password is required only for new students
    if (!student) {
      newErrors.password = validateField('Password', formData.password, { required: true, minLength: 8 });
    }

    // Remove null errors
    Object.keys(newErrors).forEach(key => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);

    try {
      const submitData = { ...formData };
      
      // Convert empty strings to null for optional fields
      if (!submitData.seat_id) submitData.seat_id = null;
      if (!submitData.shift_id) submitData.shift_id = null;
      if (!submitData.address) submitData.address = null;

      // Remove password if editing and password is empty
      if (student && !submitData.password) {
        delete submitData.password;
      }

      if (student) {
        await updateStudent(student.id, submitData);
        toast.success('Student updated successfully');
      } else {
        await createStudent(submitData);
        toast.success('Student created successfully');
      }

      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const availableSeats = seats.filter(seat => !seat.is_occupied || seat.id === student?.seat_id);

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`input-field ${errors.name ? 'border-red-500' : ''}`}
            placeholder="Enter full name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input-field ${errors.email ? 'border-red-500' : ''}`}
            placeholder="student@example.com"
            disabled={!!student}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password {!student && <span className="text-red-500">*</span>}
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`input-field ${errors.password ? 'border-red-500' : ''}`}
            placeholder={student ? 'Leave blank to keep current' : 'Enter password'}
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
            placeholder="10-digit mobile number"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="2"
            className="input-field"
            placeholder="Enter full address"
          />
        </div>

        {/* Seat */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Seat
          </label>
          <select
            name="seat_id"
            value={formData.seat_id}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select Seat</option>
            {availableSeats.map(seat => (
              <option key={seat.id} value={seat.id}>
                {seat.seat_number}
              </option>
            ))}
          </select>
        </div>

        {/* Shift */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shift
          </label>
          <select
            name="shift_id"
            value={formData.shift_id}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select Shift</option>
            {shifts.map(shift => (
              <option key={shift.id} value={shift.id}>
                {shift.name}
              </option>
            ))}
          </select>
        </div>

        {/* Monthly Fee */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Monthly Fee <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="monthly_fee"
            value={formData.monthly_fee}
            onChange={handleChange}
            className={`input-field ${errors.monthly_fee ? 'border-red-500' : ''}`}
            placeholder="Enter monthly fee"
            step="0.01"
            min="0"
          />
          {errors.monthly_fee && <p className="text-red-500 text-sm mt-1">{errors.monthly_fee}</p>}
        </div>

        {/* Joining Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Joining Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="joining_date"
            value={formData.joining_date}
            onChange={handleChange}
            className={`input-field ${errors.joining_date ? 'border-red-500' : ''}`}
            max={new Date().toISOString().split('T')[0]}
          />
          {errors.joining_date && <p className="text-red-500 text-sm mt-1">{errors.joining_date}</p>}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-3 mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            student ? 'Update Student' : 'Create Student'
          )}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;