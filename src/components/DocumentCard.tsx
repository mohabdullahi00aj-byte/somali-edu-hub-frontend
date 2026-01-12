import { useState } from 'react';
import { universities, faculties, courses, documentTypes } from '../data/mockData';

interface DocumentCardProps {
  document: any;
  onFavorite?: (id: number) => void;
  isFavorite?: boolean;
}

export const DocumentCard = ({ document, onFavorite, isFavorite }: DocumentCardProps) => {
  const university = universities.find(u => u.id === document.universityId);
  const faculty = faculties.find(f => f.id === document.facultyId);
  const course = courses.find(c => c.id === document.courseId);
  const docType = documentTypes.find(dt => dt.id === document.documentTypeId);

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <img src={document.image} alt={document.title} className="w-full h-48 object-cover" />
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{document.title}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{document.description}</p>
        
        <div className="space-y-1 text-xs text-gray-500 mb-3">
          <p><span className="font-semibold">Course:</span> {course?.name}</p>
          <p><span className="font-semibold">University:</span> {university?.name}</p>
          <p><span className="font-semibold">Type:</span> {docType?.name} | {document.year}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{document.downloadCount} downloads</span>
          <div className="flex space-x-2">
            {onFavorite && (
              <button onClick={() => onFavorite(document.id)} className="text-red-500 hover:text-red-600">
                {isFavorite ? '❤️' : '🤍'}
              </button>
            )}
            <a href={`/document/${document.id}`} className="bg-teal-600 text-white px-4 py-1 rounded text-sm hover:bg-teal-700">
              View
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
