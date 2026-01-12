import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { documents } from '../data/documents';
import { DocumentCard } from '../components/DocumentCard';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-600 mb-4">Access denied. Admin only.</p>
        <a href="/" className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700">Go Home</a>
      </div>
    );
  }

  const totalDownloads = documents.reduce((sum, doc) => sum + doc.downloadCount, 0);
  const pendingDocs = documents.filter(d => !d.isApproved);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Documents</h3>
          <p className="text-3xl font-bold text-teal-600">{documents.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Downloads</h3>
          <p className="text-3xl font-bold text-orange-600">{totalDownloads}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Pending Approval</h3>
          <p className="text-3xl font-bold text-red-600">{pendingDocs.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600">156</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'documents'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Documents
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Users
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div>
              <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-teal-600 pl-4 py-2">
                  <p className="font-medium">New document uploaded</p>
                  <p className="text-sm text-gray-600">CS101 Final Exam 2024 - 2 hours ago</p>
                </div>
                <div className="border-l-4 border-orange-600 pl-4 py-2">
                  <p className="font-medium">New user registered</p>
                  <p className="text-sm text-gray-600">Mohamed Ali - 5 hours ago</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4 py-2">
                  <p className="font-medium">Document approved</p>
                  <p className="text-sm text-gray-600">Data Structures Notes - 1 day ago</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div>
              <h3 className="text-xl font-bold mb-4">Manage Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {documents.slice(0, 6).map(doc => (
                  <DocumentCard key={doc.id} document={doc} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h3 className="text-xl font-bold mb-4">User Management</h3>
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3">Name</th>
                    <th className="text-left py-3">Email</th>
                    <th className="text-left py-3">Role</th>
                    <th className="text-left py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3">Ahmed Hassan</td>
                    <td className="py-3">ahmed@test.com</td>
                    <td className="py-3">Teacher</td>
                    <td className="py-3">
                      <button className="text-teal-600 hover:underline">Edit</button>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">Fatima Ali</td>
                    <td className="py-3">fatima@test.com</td>
                    <td className="py-3">Teacher</td>
                    <td className="py-3">
                      <button className="text-teal-600 hover:underline">Edit</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
