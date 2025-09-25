'use client';

import React, { useState, useMemo } from 'react';
import { BookData } from '@/utils/csvHelpers';
import Pagination from './Pagination';

interface DataTableProps {
  data: BookData[];
  originalData: BookData[];
  onDataChange: (index: number, field: keyof BookData, value: string | number) => void;
  filter: string;
  sortBy: string;
}

const DataTable: React.FC<DataTableProps> = ({
  data,
  originalData,
  onDataChange,
  filter,
  sortBy
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  const filteredAndSortedData = useMemo(() => {
    let filtered = data;

    if (filter) {
      filtered = data.filter(book => 
        book.Genre.toLowerCase().includes(filter.toLowerCase()) ||
        book.Author.toLowerCase().includes(filter.toLowerCase())
      );
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.Title.localeCompare(b.Title);
        case 'author':
          return a.Author.localeCompare(b.Author);
        case 'genre':
          return a.Genre.localeCompare(b.Genre);
        case 'year':
          return b.PublishedYear - a.PublishedYear;
        case 'isbn':
          return a.ISBN.localeCompare(b.ISBN);
        default:
          return 0;
      }
    });

    return filtered;
  }, [data, filter, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredAndSortedData.slice(startIndex, endIndex);
  console.log(currentData, 'currentData', originalData, 'originalData');
  
  const isCellModified = (id: number, field: keyof BookData) => {
    const originalIndex = originalData.findIndex(({ id: bookId }) => bookId === id);
    const currentIndex = currentData.findIndex(({ id: bookId }) => bookId === id);
    if (originalIndex === -1 || currentIndex === -1) return false;
    
    const currentValue = currentData[currentIndex][field];
    const originalValue = originalData[originalIndex]?.[field];
    console.log(currentValue, originalValue);
    return currentValue !== originalValue;
  };

  const handleCellEdit = (index: number, field: keyof BookData, value: string | number) => {
    const actualIndex = startIndex + index;
    onDataChange(actualIndex, field, value);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Author
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Genre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Year
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                ISBN
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            {currentData.map((book, index) => (
              <tr key={startIndex + index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="text"
                    value={book.Title}
                    onChange={(e) => handleCellEdit(index, 'Title', e.target.value)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      isCellModified(book.id, 'Title')
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-600'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="text"
                    value={book.Author}
                    onChange={(e) => handleCellEdit(index, 'Author', e.target.value)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      isCellModified(book.id, 'Author')
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-600'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="text"
                    value={book.Genre}
                    onChange={(e) => handleCellEdit(index, 'Genre', e.target.value)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      isCellModified(book.id, 'Genre')
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-600'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="number"
                    value={book.PublishedYear}
                    onChange={(e) => handleCellEdit(index, 'PublishedYear', parseInt(e.target.value) || 0)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      isCellModified(book.id, 'PublishedYear')
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-600'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="text"
                    value={book.ISBN}
                    onChange={(e) => handleCellEdit(index, 'ISBN', e.target.value)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      isCellModified(book.id, 'ISBN')
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-600'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSortedData.length > itemsPerPage && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredAndSortedData.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default DataTable;
