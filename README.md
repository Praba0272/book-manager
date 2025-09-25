## Book Manager (Next.js + TypeScript)

A fast, client-side CSV manager for large book datasets (≈10,000+ rows). Upload a CSV or generate sample data, view/edit with pagination, filter/sort, reset changes, and download an edited CSV.

### Tech Stack
- Next.js App Router (TypeScript)
- Tailwind CSS
- PapaParse (CSV parsing/unparsing)
- FileSaver (CSV download)
- Faker (sample data generator)

### Features
- Upload CSV (Title, Author, Genre, PublishedYear, ISBN)
- Generate 10,000+ fake books
- Paginated editable table (50 rows/page)
- Filter by Author or Genre; sort by Title/Author/Genre/Year/ISBN
- Track and highlight modified cells
- Reset all edits to the original upload
- Download edited CSV (omits internal id)
- Responsive UI with light/dark-ready styles

### Project Structure
```
src/
  app/
    page.tsx              # Landing page (upload or generate data)
    books/page.tsx        # List, filter, edit, reset, download
    layout.tsx            # Global layout & styles
  components/
    FileUploader.tsx
    DataTable.tsx
    Toolbar.tsx
    Pagination.tsx
  utils/
    csvHelpers.ts         # parseCSV, exportToCSV, types
    fakeData.ts           # generateFakeBookData
```

### Data Flow
1) On `/`, upload CSV or generate data. The app parses the CSV with headers and dynamic typing, assigns a stable `id` per row, validates minimal fields, and saves both `books:data` and `books:originalData` in `localStorage`.
2) The app redirects to `/books` where the table is displayed. Edits update state and persist back to `localStorage`.
3) Reset restores `books:data` from `books:originalData`.
4) Download uses Papa.unparse to export the current data to CSV (without `id`).

### CSV Format
Columns: `Title, Author, Genre, PublishedYear, ISBN`

Example first row:
```
Title,Author,Genre,PublishedYear,ISBN
"The Silent River","Alex Morgan","Thriller",2012,"9781020456783"
```

### Getting Started
Install deps and run the dev server:
```bash
npm install
npm run dev
# open http://localhost:3000
```

### Usage
- Go to `/`:
  - Upload a CSV file or click "Generate Sample Data (10,000 books)".
  - You will be redirected to `/books`.
- On `/books`:
  - Edit cells inline. Modified cells are highlighted.
  - Filter by Author or Genre and sort using the toolbar.
  - Click "Reset All Edits" to revert to the original dataset.
  - Click "Download CSV" to export the edited data.
  - Use "Back to Upload" to return to the landing page.

### Notes & Limits
- Processing is done client-side; no backend required.
- Very large CSVs are parsed with PapaParse efficiently, but consider browser limits for extremely large files.
- `localStorage` persists data between the landing and books pages; clearing site data resets the app.

### Scripts
```bash
npm run dev       # start dev server
npm run build     # production build
npm run start     # start production server
```

### License
MIT
