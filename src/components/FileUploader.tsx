'use client';

import React, { useRef, useState } from 'react';
import { parseCSV, BookData } from '@/utils/csvHelpers';
import { generateFakeBookData } from '@/utils/fakeData';

interface FileUploaderProps {
  onDataLoaded: (data: BookData[], originalData: BookData[]) => void;
  onLoading: (loading: boolean) => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onDataLoaded, onLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      alert('Please select a CSV file');
      return;
    }

    onLoading(true);
    try {
      const data = await parseCSV(file);
      onDataLoaded(data, [...data]);
    } catch (error) {
      console.error('Error parsing CSV:', error);
      alert('Error parsing CSV file. Please check the format and try again.');
    } finally {
      onLoading(false);
    }
  };

  const handleGenerateFakeData = () => {
    onLoading(true);
    try {
      const data = generateFakeBookData(10000).map((b, idx) => ({ ...b, id: idx + 1 }));
      onDataLoaded(data, [...data]);
    } catch (error) {
      console.error('Error generating fake data:', error);
      alert('Error generating fake data');
    } finally {
      onLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(false);
    
    const file = event.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragOver
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="space-y-4">
          <div className="text-gray-600 dark:text-gray-400">
            <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          
          <div>
            <p className="text-lg font-medium text-gray-900 dark:text-white">
              Upload a CSV file
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Drag and drop your CSV file here, or click to browse
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Choose File
            </button>
            
            <button
              onClick={handleGenerateFakeData}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Generate Sample Data (10,000 books)
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="hidden"
          />

          <p className="text-xs text-gray-400 dark:text-gray-500">
            Expected format: Title, Author, Genre, PublishedYear, ISBN
          </p>
        </div>
      </div>
    </div>
  );
};

export default FileUploader;
