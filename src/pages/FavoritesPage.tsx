import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { DocumentCard } from '../components/DocumentCard';
import { documents } from '../data/documents';

export const FavoritesPage = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<number[]>([1, 2, 5]); // Mock favorites

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-600 mb-4">Please login to view your favorites</p>
        <a href="/login" className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700">Login</a>
      </div>
    );
  }

  const handleFavorite = (id: number) => {
    setFavorites(prev => prev.filter(fid => fid !== id));
  };

  const favoriteDocuments = documents.filter(doc => favorites.includes(doc.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">My Favorites</h1>
      
      {favoriteDocuments.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">You haven't saved any documents yet</p>
          <a href="/browse" className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700 inline-block">
            Browse Documents
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteDocuments.map(doc => (
            <DocumentCard 
              key={doc.id} 
              document={doc}
              onFavorite={handleFavorite}
              isFavorite={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};
