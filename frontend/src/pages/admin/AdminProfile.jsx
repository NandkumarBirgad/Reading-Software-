import { useEffect, useState } from "react";
import { User, Mail, Phone, MapPin, Calendar, Edit } from "lucide-react";
import { storage } from "../../utils/storage";
import Loader from "../../components/common/Loader";
import toast from "react-hot-toast";
import axiosInstance from "../../api/axios";

const AdminProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  // =========================
  // Fetch Profile
  // =========================
  const fetchProfile = async () => {
    try {
      const token = storage.getToken();

      // Mock mode
      if (token === "mock-token-123") {
        setProfile({
          id: 1,
          name: "Admin User",
          email: "admin@example.com",
          phone: "+1234567890",
          address: "123 Admin Street, City, State",
          joinDate: "2023-01-15",
          role: "ADMIN",
        });
      } else {
        const res = await axiosInstance.get("/auth/profile");
        setProfile(res.data);
      }
    } catch (error) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Edit
  // =========================
  const handleEdit = () => {
    setFormData({ ...profile });
    setEditing(true);
  };

  // =========================
  // Save (FIXED)
  // =========================
  const handleSave = async () => {
    try {
      const token = storage.getToken();

      if (token === "mock-token-123") {
        // Mock save
        setProfile(formData);
      } else {
        // 🔥 REAL API CALL
        const res = await axiosInstance.put("/auth/profile", {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
        });

        setProfile(res.data);
      }

      setEditing(false);
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData({});
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">My Profile</h1>

      <div className="bg-white rounded-xl shadow p-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold">{profile.name}</h2>
            <p className="text-gray-500">{profile.role}</p>
          </div>
          {!editing && (
            <button
              onClick={handleEdit}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              <Edit size={16} className="inline mr-1" />
              Edit
            </button>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            ["name", "Full Name", User],
            ["email", "Email", Mail],
            ["phone", "Phone", Phone],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-sm mb-1">{label}</label>
              {editing ? (
                <input
                  name={key}
                  value={formData[key] || ""}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              ) : (
                <p className="bg-gray-50 px-3 py-2 rounded">
                  {profile[key]}
                </p>
              )}
            </div>
          ))}

          <div>
            <label className="block text-sm mb-1">Join Date</label>
            <p className="bg-gray-50 px-3 py-2 rounded">
              {new Date(profile.joinDate).toLocaleDateString()}
            </p>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Address</label>
            {editing ? (
              <textarea
                name="address"
                value={formData.address || ""}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            ) : (
              <p className="bg-gray-50 px-3 py-2 rounded">
                {profile.address}
              </p>
            )}
          </div>
        </div>

        {editing && (
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={handleCancel}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProfile;
