import { useState } from 'react';
import { Hero } from '../components/Hero';
import { DocumentCard } from '../components/DocumentCard';
import { documents } from '../data/documents';

export const HomePage = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const handleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Latest Documents</h2>
          <p className="text-gray-600">Recently uploaded notes and past papers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map(doc => (
            <DocumentCard 
              key={doc.id} 
              document={doc} 
              onFavorite={handleFavorite}
              isFavorite={favorites.includes(doc.id)}
            />
          ))}
        </div>

        <div className="mt-12 bg-teal-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Join Our Community</h3>
          <p className="text-gray-600 mb-6">Upload your notes, help fellow students, and build your academic portfolio</p>
          <a href="/register" className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 inline-block">
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
};
