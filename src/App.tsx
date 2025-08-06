import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { SearchResults } from './components/SearchResults';
import { mockAdvisors } from './data/mockData';
import { type Advisor } from './types/advisor';

function App() {
  const [filteredAdvisors, setFilteredAdvisors] = useState<Advisor[]>(mockAdvisors);

  const handleSearch = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    const filtered = mockAdvisors.filter((advisor) => 
      advisor.name.toLowerCase().includes(lowercaseQuery) ||
      advisor.expertise.some(skill => skill.toLowerCase().includes(lowercaseQuery)) ||
      advisor.location.toLowerCase().includes(lowercaseQuery)
    );
    setFilteredAdvisors(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Find an Advisor</h1>
        <SearchBar onSearch={handleSearch} />
        <SearchResults advisors={filteredAdvisors} />
      </div>
    </div>
  );
}

export default App;
