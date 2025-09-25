'use client';

import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { BookData, exportToCSV } from '@/utils/csvHelpers';
import Toolbar from '@/components/Toolbar';
import DataTable from '@/components/DataTable';
import { useRouter } from 'next/navigation';

export default function BooksPage() {
  const [data, setData] = useState<BookData[]>([]);
  const [originalData, setOriginalData] = useState<BookData[]>([]);
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const router = useRouter();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('books:data');
      const savedOriginal = localStorage.getItem('books:originalData');
      if (!saved || !savedOriginal) {
        router.replace('/');
        return;
      }
      setData(JSON.parse(saved));
      setOriginalData(JSON.parse(savedOriginal));
    } catch {
      router.replace('/');
    }
  }, [router]);

  const hasChanges = useMemo(() =>
    data.some((book) => {
      const originalIndex = originalData.findIndex(({ id: bookId }) => bookId === book.id);
      if (originalIndex === -1) return false;
      return JSON.stringify(book) !== JSON.stringify(originalData[originalIndex]);
    }), [data, originalData]
  );

  const handleDataChange = useCallback((index: number, field: keyof BookData, value: string | number) => {
    setData(prevData => {
      const newData = [...prevData];
      newData[index] = { ...newData[index], [field]: value };
      try { localStorage.setItem('books:data', JSON.stringify(newData)); } catch {}
      return newData;
    });
  }, []);

  const handleReset = useCallback(() => {
    setData([...originalData]);
    try { localStorage.setItem('books:data', JSON.stringify(originalData)); } catch {}
  }, [originalData]);

  const handleDownload = useCallback(() => {
    if (data.length > 0) {
      exportToCSV(data, hasChanges ? 'edited-books.csv' : 'books.csv');
    }
  }, [data, hasChanges]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="px-4 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Books</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Edit, filter, and download your dataset</p>
              </div>
              <button
                onClick={() => router.push('/')}
                className="px-3 py-1 text-sm rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Back to Upload
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 py-6 space-y-6">
          <Toolbar
            data={data}
            originalData={originalData}
            onReset={handleReset}
            onDownload={handleDownload}
            onFilterChange={setFilter}
            onSortChange={setSortBy}
            filter={filter}
            sortBy={sortBy}
            hasChanges={hasChanges}
          />

          <DataTable
            data={data}
            originalData={originalData}
            onDataChange={handleDataChange}
            filter={filter}
            sortBy={sortBy}
          />
        </div>
      </div>
    </div>
  );
}


