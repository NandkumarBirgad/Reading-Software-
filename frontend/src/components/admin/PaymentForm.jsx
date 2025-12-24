import { useState, useEffect } from 'react';
import { createPayment, updatePayment } from '../../api/paymentApi';
import toast from 'react-hot-toast';
import { PAYMENT_MODES, MONTHS } from '../../utils/constants';

const PaymentForm = ({ payment, students, onSuccess, onCancel }) => {
  const currentDate = new Date();
  const [formData, setFormData] = useState({
    student_id: '',
    amount: '',
    payment_date: currentDate.toISOString().split('T')[0],
    payment_month: currentDate.getMonth() + 1,
    payment_year: currentDate.getFullYear(),
    payment_mode: 'cash',
    status: 'paid',
    remarks: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (payment) {
      setFormData({
        student_id: payment.student_id || '',
        amount: payment.amount || '',
        payment_date: payment.payment_date ? payment.payment_date.split('T')[0] : '',
        payment_month: payment.payment_month || currentDate.getMonth() + 1,
        payment_year: payment.payment_year || currentDate.getFullYear(),
        payment_mode: payment.payment_mode || 'cash',
        status: payment.status || 'paid',
        remarks: payment.remarks || ''
      });
    }
  }, [payment]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Auto-fill amount when student is selected
    if (name === 'student_id' && !payment) {
      const selectedStudent = students.find(s => s.id === parseInt(value));
      if (selectedStudent) {
        setFormData(prev => ({ ...prev, amount: selectedStudent.monthly_fee }));
      }
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.student_id) newErrors.student_id = 'Student is required';
    if (!formData.amount || formData.amount <= 0) newErrors.amount = 'Valid amount is required';
    if (!formData.payment_date) newErrors.payment_date = 'Payment date is required';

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
      submitData.student_id = parseInt(submitData.student_id);
      submitData.amount = parseFloat(submitData.amount);
      submitData.payment_month = parseInt(submitData.payment_month);
      submitData.payment_year = parseInt(submitData.payment_year);

      if (payment) {
        await updatePayment(payment.id, submitData);
        toast.success('Payment updated successfully');
      } else {
        await createPayment(submitData);
        toast.success('Payment recorded successfully');
      }

      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Student */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Student <span className="text-red-500">*</span>
          </label>
          <select
            name="student_id"
            value={formData.student_id}
            onChange={handleChange}
            className={`input-field ${errors.student_id ? 'border-red-500' : ''}`}
            disabled={!!payment}
          >
            <option value="">Select Student</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - {student.email} (₹{student.monthly_fee})
              </option>
            ))}
          </select>
          {errors.student_id && <p className="text-red-500 text-sm mt-1">{errors.student_id}</p>}
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className={`input-field ${errors.amount ? 'border-red-500' : ''}`}
            placeholder="Enter amount"
            step="0.01"
            min="0"
          />
          {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount}</p>}
        </div>

        {/* Payment Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="payment_date"
            value={formData.payment_date}
            onChange={handleChange}
            className={`input-field ${errors.payment_date ? 'border-red-500' : ''}`}
            max={currentDate.toISOString().split('T')[0]}
          />
          {errors.payment_date && <p className="text-red-500 text-sm mt-1">{errors.payment_date}</p>}
        </div>

        {/* Payment Month */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Month <span className="text-red-500">*</span>
          </label>
          <select
            name="payment_month"
            value={formData.payment_month}
            onChange={handleChange}
            className="input-field"
          >
            {MONTHS.map((month, index) => (
              <option key={index} value={index + 1}>
                {month}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Year */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Year <span className="text-red-500">*</span>
          </label>
          <select
            name="payment_year"
            value={formData.payment_year}
            onChange={handleChange}
            className="input-field"
          >
            {[2024, 2025, 2026].map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        {/* Payment Mode */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Mode <span className="text-red-500">*</span>
          </label>
          <select
            name="payment_mode"
            value={formData.payment_mode}
            onChange={handleChange}
            className="input-field"
          >
            {Object.entries(PAYMENT_MODES).map(([key, value]) => (
              <option key={key} value={value} className="capitalize">
                {value}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="input-field"
          >
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        {/* Remarks */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Remarks
          </label>
          <textarea
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            rows="2"
            className="input-field"
            placeholder="Any additional notes..."
          />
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
            payment ? 'Update Payment' : 'Record Payment'
          )}
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;