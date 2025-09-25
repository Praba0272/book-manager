import Papa from 'papaparse';
import { saveAs } from 'file-saver';

export interface BookData {
  id: number;
  Title: string;
  Author: string;
  Genre: string;
  PublishedYear: number;
  ISBN: string;
}

export const parseCSV = (file: File): Promise<BookData[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(`CSV parsing errors: ${results.errors.map(e => e.message).join(', ')}`));
        } else {
          const rows = (results.data as unknown[])
            .filter(Boolean)
            .map((rowUnknown, index) => {
              const row = rowUnknown as Record<string, unknown>;
              const parsed: BookData = {
                id: index + 1,
                Title: String(row.Title ?? ''),
                Author: String(row.Author ?? ''),
                Genre: String(row.Genre ?? ''),
                PublishedYear: Number((row as Record<string, unknown>).PublishedYear ?? 0),
                ISBN: String(row.ISBN ?? ''),
              };
              return parsed;
            });
          resolve(rows);
        }
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};

export const exportToCSV = (data: BookData[], filename: string = 'books.csv') => {
  const rows = data.map(({ Title, Author, Genre, PublishedYear, ISBN }) => ({
    Title,
    Author,
    Genre,
    PublishedYear,
    ISBN,
  }));
  const csv = Papa.unparse(rows, { header: true, delimiter: ',' });
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};

export const validateBookData = (data: BookData[]): BookData[] => {
  return data.filter((item, index) => {
    const hasRequiredFields = item.Title && item.Author && item.Genre && 
                             item.PublishedYear && item.ISBN;
    
    if (!hasRequiredFields) {
      console.warn(`Row ${index + 1} is missing required fields:`, item);
      return false;
    }
    
    if (typeof item.PublishedYear !== 'number' || isNaN(item.PublishedYear)) {
      console.warn(`Row ${index + 1} has invalid PublishedYear:`, item.PublishedYear);
      return false;
    }
    
    return true;
  });
};
