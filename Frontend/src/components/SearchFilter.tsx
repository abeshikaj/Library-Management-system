import React, { useState, useEffect } from 'react';
import './SearchFilter.css';

interface SearchFilterProps {
  onSearch: (searchTerm: string) => void;
  onFilterByAuthor: (author: string) => void;
  onFilterByYear: (year: number | null) => void;
  onClearFilters: () => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ 
  onSearch, 
  onFilterByAuthor, 
  onFilterByYear,
  onClearFilters 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');

  // Auto-search when user types
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(searchTerm);
    }, 300); // 300ms delay after user stops typing

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleAuthorFilter = (e: React.FormEvent) => {
    e.preventDefault();
    if (authorFilter.trim()) {
      onFilterByAuthor(authorFilter.trim());
    }
  };

  const handleYearFilter = (e: React.FormEvent) => {
    e.preventDefault();
    const year = parseInt(yearFilter, 10);
    if (!isNaN(year) && year > 0) {
      onFilterByYear(year);
    }
  };

  const handleClearAll = () => {
    setSearchTerm('');
    setAuthorFilter('');
    setYearFilter('');
    onClearFilters();
  };

  return (
    <div className="search-filter-container">
      <div className="filter-section">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search by name, author, or type..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </form>
      </div>

      <div className="filter-section">
        <form onSubmit={handleAuthorFilter} className="filter-form">
          <input
            type="text"
            placeholder="Filter by author"
            value={authorFilter}
            onChange={(e) => setAuthorFilter(e.target.value)}
            className="filter-input"
          />
          <button type="submit" className="btn btn-filter">Filter</button>
        </form>

        <form onSubmit={handleYearFilter} className="filter-form">
          <input
            type="number"
            placeholder="Filter by year"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="filter-input"
            min="1000"
            max={new Date().getFullYear()}
          />
          <button type="submit" className="btn btn-filter">Filter</button>
        </form>

        <button 
          onClick={handleClearAll} 
          className="btn btn-clear"
          title="Clear all filters and show all books"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default SearchFilter;
