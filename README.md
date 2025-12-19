# Library Management System

A full-stack library management system with CRUD operations, search, and filtering capabilities.

## Features

- ✅ **Create** - Add new books with validation
- ✅ **Read** - View all books in a table
- ✅ **Update** - Edit existing book details
- ✅ **Delete** - Remove books from the system
- 🔍 **Search** - Search by name, author, or type
- 🎯 **Filter** - Filter by author or publication year
- ✔️ **Validation** - Comprehensive input validation
- ⚠️ **Error Handling** - User-friendly error messages

## Tech Stack

### Frontend
- React 19 with TypeScript
- Vite
- Axios for API calls
- CSS for styling

### Backend
- .NET 8.0 Web API
- Entity Framework Core
- SQL Server

## Prerequisites

- Node.js (v18 or higher)
- .NET 8.0 SDK
- SQL Server (localhost with Windows Authentication)

## Database Setup

1. Open SQL Server Management Studio (SSMS)
2. Connect to `localhost` with Windows Authentication
3. Run the script in `Database/CreateDatabase.sql`
   - This creates the `LibraryManagementSystem` database
   - Creates the `Books` table
   - Inserts sample data

## Backend Setup

1. Navigate to the Backend folder:
   ```bash
   cd Backend
   ```

2. Restore NuGet packages:
   ```bash
   dotnet restore
   ```

3. Update the database (apply migrations):
   ```bash
   dotnet ef database update
   ```
   
   If you don't have EF tools installed:
   ```bash
   dotnet tool install --global dotnet-ef
   ```

4. Run the backend:
   ```bash
   dotnet run
   ```

   The API will start at `http://localhost:5000`

## Frontend Setup

1. Navigate to the Frontend folder:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173`

## API Endpoints

- `GET /api/books` - Get all books
- `GET /api/books/{id}` - Get book by ID
- `GET /api/books/search?searchTerm={term}` - Search books
- `GET /api/books/author/{author}` - Filter by author
- `GET /api/books/year/{year}` - Filter by year
- `POST /api/books` - Create new book
- `PUT /api/books/{id}` - Update book
- `DELETE /api/books/{id}` - Delete book

## Usage

### Adding a Book
1. Click "Add New Book" button
2. Fill in all required fields:
   - Book Name (2-200 characters)
   - Type/Genre (2-100 characters)
   - Author (2-200 characters)
   - Publish Year (1000 - current year)
   - Description (optional, max 1000 characters)
3. Click "Add Book"

### Editing a Book
1. Click "Edit" button on any book in the list
2. Modify the fields
3. Click "Update Book"

### Deleting a Book
1. Click "Delete" button on any book
2. Confirm the deletion

### Searching & Filtering
- Use the search bar to search by name, author, or type
- Filter by specific author
- Filter by publication year
- Click "Clear Filters" to show all books

## Validation Rules

- **Name**: Required, 2-200 characters
- **Type**: Required, 2-100 characters
- **Author**: Required, 2-200 characters
- **Publish Year**: Required, number between 1000 and current year
- **Description**: Optional, max 1000 characters

## Error Handling

- Connection errors show clear messages
- Validation errors appear next to form fields
- Success messages appear after operations
- Confirmation dialogs for deletions

## Project Structure

```
Library/
├── Backend/
│   ├── Controllers/
│   │   └── BooksController.cs
│   ├── Data/
│   │   └── LibraryDbContext.cs
│   ├── Models/
│   │   └── Book.cs
│   ├── DTOs/
│   │   └── BookDtos.cs
│   ├── Program.cs
│   └── appsettings.json
├── Database/
│   └── CreateDatabase.sql
└── Frontend/
    └── src/
        ├── components/
        │   ├── BookForm.tsx
        │   ├── BookList.tsx
        │   └── SearchFilter.tsx
        ├── services/
        │   └── bookService.ts
        ├── types/
        │   └── Book.ts
        ├── utils/
        │   └── validation.ts
        └── App.tsx
```

## Troubleshooting

### Backend Issues
- **Connection error**: Verify SQL Server is running and connection string is correct
- **Port conflict**: Change port in `Properties/launchSettings.json`
- **Migration error**: Run `dotnet ef database drop` then `dotnet ef database update`

### Frontend Issues
- **CORS error**: Ensure backend CORS is configured for `http://localhost:5173`
- **API connection**: Verify backend is running at `http://localhost:5000`
- **Port conflict**: Change port in `vite.config.ts`

## License

This project is for educational purposes.
