import { useState } from 'react';
import { FilterPanel } from '../components/FilterPanel';
import { DocumentCard } from '../components/DocumentCard';
import { documents } from '../data/documents';

export const BrowsePage = () => {
  const [filters, setFilters] = useState<any>({});
  const [favorites, setFavorites] = useState<number[]>([]);

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev: any) => ({ ...prev, [key]: value }));
  };

  const filteredDocs = documents.filter(doc => {
    if (filters.universityId && doc.universityId !== filters.universityId) return false;
    if (filters.documentTypeId && doc.documentTypeId !== filters.documentTypeId) return false;
    if (filters.search && !doc.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const handleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Browse Documents</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
        </div>
        
        <div className="lg:col-span-3">
          <div className="mb-4 text-gray-600">
            Showing {filteredDocs.length} document(s)
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map(doc => (
              <DocumentCard 
                key={doc.id} 
                document={doc}
                onFavorite={handleFavorite}
                isFavorite={favorites.includes(doc.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
