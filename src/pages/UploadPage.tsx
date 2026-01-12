import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { universities, faculties, courses, documentTypes } from '../data/mockData';

export const UploadPage = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    universityId: '',
    facultyId: '',
    courseId: '',
    year: new Date().getFullYear(),
    semester: '',
    documentTypeId: '',
  });
  const [success, setSuccess] = useState(false);

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-600 mb-4">Please login to upload documents</p>
        <a href="/login" className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700">Login</a>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Upload Document</h1>
      
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          Document uploaded successfully! It will be reviewed by admins.
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
          <input 
            type="text" 
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
            className="w-full border border-gray-300 rounded px-4 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea 
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            rows={3}
            className="w-full border border-gray-300 rounded px-4 py-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">University *</label>
            <select 
              value={formData.universityId}
              onChange={(e) => setFormData({...formData, universityId: e.target.value})}
              required
              className="w-full border border-gray-300 rounded px-4 py-2"
            >
              <option value="">Select</option>
              {universities.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Document Type *</label>
            <select 
              value={formData.documentTypeId}
              onChange={(e) => setFormData({...formData, documentTypeId: e.target.value})}
              required
              className="w-full border border-gray-300 rounded px-4 py-2"
            >
              <option value="">Select</option>
              {documentTypes.map(dt => (
                <option key={dt.id} value={dt.id}>{dt.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Year *</label>
            <input 
              type="number" 
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: Number(e.target.value)})}
              required
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
            <input 
              type="text" 
              value={formData.semester}
              onChange={(e) => setFormData({...formData, semester: e.target.value})}
              placeholder="e.g., Semester 1"
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">File *</label>
          <input 
            type="file" 
            accept=".pdf,.doc,.docx,.ppt,.pptx"
            required
            className="w-full border border-gray-300 rounded px-4 py-2"
          />
          <p className="text-xs text-gray-500 mt-1">Accepted: PDF, DOC, DOCX, PPT, PPTX (Max 10MB)</p>
        </div>

        <button type="submit" className="w-full bg-teal-600 text-white py-3 rounded font-semibold hover:bg-teal-700">
          Upload Document
        </button>
      </form>
    </div>
  );
};
