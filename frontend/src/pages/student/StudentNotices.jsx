import { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { getAllNotices } from '../../api/noticeApi';
import { useAuth } from '../../hooks/useAuth';
import { storage } from '../../utils/storage';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';
import { formatDateTime } from '../../utils/formatters';

const StudentNotices = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const token = storage.getToken();
      // Use mock data for mock authentication
      if (token === 'mock-token-123') {
        setNotices([
          {
            id: 1,
            title: 'Welcome to Abhyasika Study Room',
            content: 'Welcome to our study room management system. We are excited to have you as part of our community. Please follow all rules and regulations for a pleasant study environment.',
            created_at: new Date().toISOString(),
            created_by_name: 'Admin'
          },
          {
            id: 2,
            title: 'Monthly Fee Payment Reminder',
            content: 'This is a reminder that monthly fees are due by the 5th of each month. Late payments may result in seat suspension. Please ensure timely payments.',
            created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            created_by_name: 'Admin'
          },
          {
            id: 3,
            title: 'Study Room Timings Update',
            content: 'Due to maintenance work, the study room will be closed on Sunday, December 29th. Normal operations will resume from Monday, December 30th.',
            created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            created_by_name: 'Admin'
          }
        ]);
      } else {
        const response = await getAllNotices({
          target_audience: user?.role,
          is_active: true,
          limit: 100
        });
        setNotices(response.data.data);
      }
    } catch (error) {
      toast.error('Failed to load notices');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Bell className="mr-3 text-primary-600" size={32} />
          Notices & Announcements
        </h1>
        <p className="text-gray-600 mt-2">Stay updated with latest information</p>
      </div>

      {notices.length === 0 ? (
        <div className="card text-center py-12">
          <Bell className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 text-lg">No notices available</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notices.map((notice) => (
            <div key={notice.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <Bell className="text-primary-600" size={20} />
                  </div>
                </div>
                <div className="ml-4 flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                    <span className="text-xs text-gray-500">{formatDateTime(notice.created_at)}</span>
                  </div>
                  <p className="text-gray-700 mt-2 whitespace-pre-wrap">{notice.content}</p>
                  <div className="mt-3 flex items-center text-sm text-gray-500">
                    <span className="capitalize">Posted by: {notice.created_by_name}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentNotices;