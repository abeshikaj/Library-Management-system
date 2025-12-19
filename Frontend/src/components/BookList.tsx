import React from 'react';
import type { Book } from '../types/Book';
import './BookList.css';

interface BookListProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
  loading: boolean;
}

const BookList: React.FC<BookListProps> = ({ books, onEdit, onDelete, loading }) => {
  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  if (books.length === 0) {
    return <div className="no-books">No books found. Add your first book!</div>;
  }

  return (
    <div className="book-list">
      <table className="books-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type/Genre</th>
            <th>Author</th>
            <th>Year</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.name}</td>
              <td>{book.type}</td>
              <td>{book.author}</td>
              <td>{book.publishYear}</td>
              <td className="description-cell">
                {book.description || 'No description'}
              </td>
              <td className="actions-cell">
                <button 
                  className="btn-edit btn-icon"
                  onClick={() => onEdit(book)}
                  title="Edit book"
                >
                  ✎
                </button>
                <button 
                  className="btn-delete btn-icon"
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to delete "${book.name}"?`)) {
                      onDelete(book.id);
                    }
                  }}
                  title="Delete book"
                >
                  🗑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookList;
