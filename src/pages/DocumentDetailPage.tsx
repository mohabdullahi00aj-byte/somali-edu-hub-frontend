import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { documents } from '../data/documents';
import { universities, faculties, courses, documentTypes } from '../data/mockData';

export const DocumentDetailPage = () => {
  const { user } = useAuth();
  const [downloadCount, setDownloadCount] = useState(0);
  
  // Get document ID from URL (mock - would use useParams in real router)
  const docId = 1;
  const document = documents.find(d => d.id === docId);

  if (!document) {
    return <div className="max-w-7xl mx-auto px-4 py-12">Document not found</div>;
  }

  const university = universities.find(u => u.id === document.universityId);
  const faculty = faculties.find(f => f.id === document.facultyId);
  const course = courses.find(c => c.id === document.courseId);
  const docType = documentTypes.find(dt => dt.id === document.documentTypeId);

  const handleDownload = () => {
    setDownloadCount(prev => prev + 1);
    alert('Download started! (This is a demo)');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <img src={document.image} alt={document.title} className="w-full h-64 object-cover" />
        
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{document.title}</h1>
          
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div>
              <span className="font-semibold text-gray-700">Course:</span>
              <p className="text-gray-600">{course?.name} ({course?.code})</p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">University:</span>
              <p className="text-gray-600">{university?.name}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Faculty:</span>
              <p className="text-gray-600">{faculty?.name}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Type:</span>
              <p className="text-gray-600">{docType?.name}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Year:</span>
              <p className="text-gray-600">{document.year}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Semester:</span>
              <p className="text-gray-600">{document.semester}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-2">Description</h3>
            <p className="text-gray-600">{document.description}</p>
          </div>

          <div className="mb-6">
            <span className="text-sm text-gray-500">
              {document.downloadCount + downloadCount} downloads
            </span>
          </div>

          <div className="flex space-x-4">
            <button 
              onClick={handleDownload}
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700"
            >
              Download Document
            </button>
            {user && (
              <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600">
                Add to Favorites
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
