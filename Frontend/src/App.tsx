import React, { useState, useEffect, useCallback } from 'react';
import type { Book } from './types/Book';
import { bookService } from './services/bookService';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import SearchFilter from './components/SearchFilter';
import './App.css';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [deletedBooks, setDeletedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [showDeleted, setShowDeleted] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | undefined>(undefined);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  const quotes = [
    "A room without books is like a body without a soul. - Marcus Tullius Cicero",
    "The more that you read, the more things you will know. - Dr. Seuss",
    "Reading is to the mind what exercise is to the body. - Joseph Addison",
    "Books are a uniquely portable magic. - Stephen King",
    "A book is a dream that you hold in your hand. - Neil Gaiman",
    "Reading is essential for those who seek to rise above the ordinary. - Jim Rohn",
    "There is no friend as loyal as a book. - Ernest Hemingway",
    "Books are the quietest and most constant of friends. - Charles W. Eliot"
  ];

  // Load all books on component mount
  useEffect(() => {
    loadBooks();
  }, []);

  // Rotate quotes every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await bookService.getAllBooks();
      setBooks(data);
    } catch (err: any) {
      console.error('Error loading books:', err);
      setError('Failed to load books. Please make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback(async (searchTerm: string) => {
    if (!searchTerm.trim()) {
      loadBooks();
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await bookService.searchBooks(searchTerm);
      setBooks(data);
    } catch (err: any) {
      console.error('Error searching books:', err);
      setError('Failed to search books. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [loadBooks]);

  const handleFilterByAuthor = async (author: string) => {
    setLoading(true);
    setError('');
    try {
      const data = await bookService.filterByAuthor(author);
      setBooks(data);
    } catch (err: any) {
      console.error('Error filtering by author:', err);
      setError('Failed to filter books by author. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterByYear = async (year: number | null) => {
    if (year === null) {
      loadBooks();
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await bookService.filterByYear(year);
      setBooks(data);
    } catch (err: any) {
      console.error('Error filtering by year:', err);
      setError('Failed to filter books by year. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (book: Omit<Book, 'id'>) => {
    try {
      await bookService.createBook(book);
      setShowForm(false);
      setSuccessMessage('Book added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      loadBooks();
    } catch (err: any) {
      console.error('Error adding book:', err);
      throw err;
    }
  };

  const handleUpdateBook = async (book: Omit<Book, 'id'>) => {
    if (!editingBook) return;
    
    try {
      await bookService.updateBook(editingBook.id, book);
      setShowForm(false);
      setEditingBook(undefined);
      setSuccessMessage('Book updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      loadBooks();
    } catch (err: any) {
      console.error('Error updating book:', err);
      throw err;
    }
  };

  const loadDeletedBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await bookService.getDeletedBooks();
      setDeletedBooks(data);
    } catch (err: any) {
      console.error('Error loading deleted books:', err);
      setError('Failed to load deleted books.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (id: number) => {
    try {
      await bookService.deleteBook(id);
      setSuccessMessage('Book moved to deleted items!');
      setTimeout(() => setSuccessMessage(''), 3000);
      loadBooks();
    } catch (err: any) {
      console.error('Error deleting book:', err);
      setError('Failed to delete book. Please try again.');
    }
  };

  const handleRestoreBook = async (id: number) => {
    try {
      await bookService.restoreBook(id);
      setSuccessMessage('Book restored successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      loadDeletedBooks();
      loadBooks();
    } catch (err: any) {
      console.error('Error restoring book:', err);
      setError('Failed to restore book. Please try again.');
    }
  };

  const handlePermanentDelete = async (id: number) => {
    try {
      await bookService.permanentlyDeleteBook(id);
      setSuccessMessage('Book permanently deleted!');
      setTimeout(() => setSuccessMessage(''), 3000);
      loadDeletedBooks();
    } catch (err: any) {
      console.error('Error permanently deleting book:', err);
      setError('Failed to permanently delete book. Please try again.');
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingBook(undefined);
  };

  const handleNewBook = () => {
    setEditingBook(undefined);
    setShowForm(true);
    setShowDeleted(false);
  };

  const handleShowDeleted = () => {
    setShowDeleted(true);
    setShowForm(false);
    loadDeletedBooks();
  };

  const handleShowActive = () => {
    setShowDeleted(false);
    loadBooks();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Library Management System</h1>
        <p>Manage your book collection with ease</p>
        <div className="quote-container">
          <p className="quote-text">" {quotes[currentQuoteIndex]} "</p>
        </div>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <button 
            onClick={handleNewBook} 
            className={`sidebar-btn ${!showDeleted && showForm ? 'active' : ''}`}
          >
            Add New Book
          </button>
          <button 
            onClick={handleShowActive} 
            className={`sidebar-btn ${!showDeleted && !showForm ? 'active' : ''}`}
          >
            Active Books
          </button>
          <button 
            onClick={handleShowDeleted} 
            className={`sidebar-btn ${showDeleted ? 'active' : ''}`}
          >
            Deleted Books
          </button>
        </aside>

        <main className="app-main">
        {(showForm || showDeleted) && (
          <button onClick={showForm ? handleCancel : handleShowActive} className="back-button" title="Go back">
            &lt;
          </button>
        )}

        {error && (
          <div className="alert alert-error">
            {error}
            <button onClick={() => setError('')} className="alert-close">×</button>
          </div>
        )}

        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
            <button onClick={() => setSuccessMessage('')} className="alert-close">×</button>
          </div>
        )}

        {!showForm ? (
          <>
            {!showDeleted ? (
              <>
                <SearchFilter
                  onSearch={handleSearch}
                  onFilterByAuthor={handleFilterByAuthor}
                  onFilterByYear={handleFilterByYear}
                  onClearFilters={loadBooks}
                />

                <BookList
                  books={books}
                  onEdit={handleEdit}
                  onDelete={handleDeleteBook}
                  loading={loading}
                />
              </>
            ) : (
              <div>
                <h2 className="deleted-header">Deleted Books</h2>
                <div className="deleted-actions">
                  {deletedBooks.map((book) => (
                    <div key={book.id} className="deleted-book-card">
                      <div className="deleted-book-info">
                        <h3>{book.name}</h3>
                        <p><strong>Author:</strong> {book.author}</p>
                        <p><strong>Type:</strong> {book.type}</p>
                        <p><strong>Year:</strong> {book.publishYear}</p>
                      </div>
                      <div className="deleted-book-actions">
                        <button 
                          onClick={() => handleRestoreBook(book.id)}
                          className="btn btn-restore"
                        >
                          Restore
                        </button>
                        <button 
                          onClick={() => {
                            if (window.confirm(`Permanently delete "${book.name}"? This cannot be undone!`)) {
                              handlePermanentDelete(book.id);
                            }
                          }}
                          className="btn btn-delete"
                        >
                          Delete Forever
                        </button>
                      </div>
                    </div>
                  ))}
                  {deletedBooks.length === 0 && !loading && (
                    <div className="no-deleted">No deleted books</div>
                  )}
                  {loading && <div className="loading">Loading deleted books...</div>}
                </div>
              </div>
            )}
          </>
        ) : (
          <BookForm
            book={editingBook}
            onSubmit={editingBook ? handleUpdateBook : handleAddBook}
            onCancel={handleCancel}
          />
        )}
      </main>
      </div>
    </div>
  )
}

export default App
