'use client';

import React from 'react';
import { BookData } from '@/utils/csvHelpers';

interface ToolbarProps {
  data: BookData[];
  originalData: BookData[];
  onReset: () => void;
  onDownload: () => void;
  onFilterChange: (filter: string) => void;
  onSortChange: (sortBy: string) => void;
  filter: string;
  sortBy: string;
  hasChanges: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({
  data,
  originalData,
  onReset,
  onDownload,
  onFilterChange,
  onSortChange,
  filter,
  sortBy,
  hasChanges
}) => {
  const genres = Array.from(new Set(originalData.map(book => book.Genre))).sort();
  const authors = Array.from(new Set(originalData.map(book => book.Author))).sort();

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Stats and Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-medium">{data.length.toLocaleString()}</span> books loaded
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={onReset}
              disabled={!hasChanges}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                hasChanges
                  ? 'bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-900/30'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed'
              }`}
            >
              Reset All Edits
            </button>
            
            <button
              onClick={onDownload}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Download CSV
            </button>
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Genre Filter */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Genre:</label>
            <select
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="">All Genres</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          {/* Author Filter */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Author:</label>
            <select
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="">All Authors</option>
              {authors.slice(0, 50).map(author => (
                <option key={author} value={author}>{author}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="genre">Genre</option>
              <option value="year">Published Year</option>
              <option value="isbn">ISBN</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
