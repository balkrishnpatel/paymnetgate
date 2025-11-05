'use client';
import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import { authUtils } from '@/utils/auth';
import apiService from '@/services/apiService';
import { 
  User, 
  Mail, 
  Phone, 
  Building2, 
  CreditCard, 
  FileText,
  Edit2,
  Save,
  X
} from 'lucide-react';

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const userData = authUtils.getUser();
    setUser(userData);
    setEditData(userData || {});
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(user);
  };

  const handleSave = async () => {
    setLoading(true);
    
    // Here you would call the update API
    // const result = await apiService.updateClientDetails(editData);
    
    // Simulate API call
    setTimeout(() => {
      authUtils.setUser(editData);
      setUser(editData);
      setIsEditing(false);
      setLoading(false);
    }, 1000);
  };

  const InfoCard = ({ icon: Icon, label, value, editable = false, field }) => (
    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
      <div className="p-2 bg-indigo-100 rounded-lg">
        <Icon className="w-5 h-5 text-indigo-600" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-600 mb-1">{label}</p>
        {isEditing && editable ? (
          <input
            type="text"
            value={editData[field] || ''}
            onChange={(e) => setEditData({ ...editData, [field]: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        ) : (
          <p className="font-semibold text-gray-800">{value || 'N/A'}</p>
        )}
      </div>
    </div>
  );

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                {user?.fullName?.charAt(0) || 'U'}
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                  {user?.fullName || 'User'}
                </h1>
                <p className="text-gray-600 mb-4">{user?.email || 'email@example.com'}</p>
                
                {!isEditing ? (
                  <button
                    onClick={handleEdit}
                    className="inline-flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-3 justify-center md:justify-start">
                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-400"
                    >
                      <Save className="w-4 h-4" />
                      {loading ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      onClick={handleCancel}
                      className="inline-flex items-center gap-2 px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Profile Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard
                icon={User}
                label="Full Name"
                value={user?.fullName}
                editable={true}
                field="fullName"
              />
              <InfoCard
                icon={Mail}
                label="Email Address"
                value={user?.email}
                editable={true}
                field="email"
              />
              <InfoCard
                icon={Building2}
                label="Business Name"
                value={user?.businessName}
                editable={true}
                field="businessName"
              />
              <InfoCard
                icon={Phone}
                label="Mobile Number"
                value={authUtils.getMobileNumber()}
                editable={false}
              />
              <InfoCard
                icon={CreditCard}
                label="Client ID"
                value={user?.clientId}
                editable={false}
              />
              <InfoCard
                icon={FileText}
                label="Status"
                value="Active"
                editable={false}
              />
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Account Verified</h3>
                <p className="text-sm text-gray-600">Your account is fully verified and active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

