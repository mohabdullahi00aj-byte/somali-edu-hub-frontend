import { universities, faculties, courses, documentTypes } from '../data/mockData';

interface FilterPanelProps {
  filters: any;
  onFilterChange: (key: string, value: any) => void;
}

export const FilterPanel = ({ filters, onFilterChange }: FilterPanelProps) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-bold mb-4">Filter Documents</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">University</label>
          <select 
            value={filters.universityId || ''} 
            onChange={(e) => onFilterChange('universityId', e.target.value ? Number(e.target.value) : null)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">All Universities</option>
            {universities.map(u => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
          <select 
            value={filters.documentTypeId || ''} 
            onChange={(e) => onFilterChange('documentTypeId', e.target.value ? Number(e.target.value) : null)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">All Types</option>
            {documentTypes.map(dt => (
              <option key={dt.id} value={dt.id}>{dt.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <input 
            type="text" 
            value={filters.search || ''} 
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Search by title..."
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
      </div>
    </div>
  );
};
