import { useAuth } from '../../hooks/useAuth';
import { User, Mail, Phone, Calendar, CreditCard, MapPin } from 'lucide-react';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';

const StudentProfile = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">View your account information</p>
      </div>

      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-3">
            <User className="text-primary-600 mt-1" size={20} />
            <div>
              <p className="text-sm text-gray-600">Full Name</p>
              <p className="font-semibold text-gray-900">{user?.name}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Mail className="text-primary-600 mt-1" size={20} />
            <div>
              <p className="text-sm text-gray-600">Email Address</p>
              <p className="font-semibold text-gray-900">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Phone className="text-primary-600 mt-1" size={20} />
            <div>
              <p className="text-sm text-gray-600">Phone Number</p>
              <p className="font-semibold text-gray-900">{user?.phone || 'Not provided'}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Calendar className="text-primary-600 mt-1" size={20} />
            <div>
              <p className="text-sm text-gray-600">Member Since</p>
              <p className="font-semibold text-gray-900">{formatDate(user?.joining_date)}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <CreditCard className="text-primary-600 mt-1" size={20} />
            <div>
              <p className="text-sm text-gray-600">Monthly Fee</p>
              <p className="font-semibold text-gray-900">{formatCurrency(user?.monthly_fee)}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <MapPin className="text-primary-600 mt-1" size={20} />
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <span className={`badge ${STATUS_COLORS[user?.status]}`}>
                {user?.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;