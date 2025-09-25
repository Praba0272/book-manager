import { faker } from '@faker-js/faker';
import { BookData } from './csvHelpers';

const genres = [
  'Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Science Fiction',
  'Fantasy', 'Thriller', 'Biography', 'History', 'Self-Help',
  'Business', 'Technology', 'Philosophy', 'Poetry', 'Drama',
  'Comedy', 'Horror', 'Adventure', 'Crime', 'Young Adult'
];

const generateISBN = (): string => {
  const prefix = '978';
  const group = faker.number.int({ min: 0, max: 9 });
  const publisher = faker.number.int({ min: 0, max: 999 });
  const title = faker.number.int({ min: 0, max: 9999 });
  const checkDigit = faker.number.int({ min: 0, max: 9 });
  
  return `${prefix}${group}${publisher.toString().padStart(3, '0')}${title.toString().padStart(4, '0')}${checkDigit}`;
};

export const generateFakeBookData = (count: number = 10000): BookData[] => {
  const books: BookData[] = [];
  
  for (let i = 0; i < count; i++) {
    const book: BookData = {
      id: i + 1,
      Title: faker.lorem.words(faker.number.int({ min: 1, max: 6 })).replace(/\b\w/g, l => l.toUpperCase()),
      Author: faker.person.fullName(),
      Genre: faker.helpers.arrayElement(genres),
      PublishedYear: faker.number.int({ min: 1900, max: 2024 }),
      ISBN: generateISBN()
    };
    
    books.push(book);
  }
  
  return books;
};

export const generateSampleCSV = (count: number = 10000): string => {
  const books = generateFakeBookData(count);
  const headers = ['Title', 'Author', 'Genre', 'PublishedYear', 'ISBN'];
  const csvContent = [
    headers.join(','),
    ...books.map(book => [
      `"${book.Title}"`,
      `"${book.Author}"`,
      `"${book.Genre}"`,
      book.PublishedYear,
      `"${book.ISBN}"`
    ].join(','))
  ].join('\n');
  
  return csvContent;
};
