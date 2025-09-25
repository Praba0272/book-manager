'use client';

import React, { useState, useCallback } from 'react';
import FileUploader from '@/components/FileUploader';
import { BookData } from '@/utils/csvHelpers';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDataLoaded = useCallback((newData: BookData[], newOriginalData: BookData[]) => {
    try {
      localStorage.setItem('books:data', JSON.stringify(newData));
      localStorage.setItem('books:originalData', JSON.stringify(newOriginalData));
    } catch {}
    router.push('/books');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="px-4 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Book Manager</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  Upload, edit, and manage your book collection with CSV support
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 py-6">
          <div className="text-center">
            <FileUploader 
              onDataLoaded={handleDataLoaded}
              onLoading={setLoading}
            />
            {loading && (
              <div className="mt-8 flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600">Loading data...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
