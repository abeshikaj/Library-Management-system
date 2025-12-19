import React, { useState, useEffect } from 'react';
import type { Book, BookFormData, ValidationErrors } from '../types/Book';
import { validateBook } from '../utils/validation';
import './BookForm.css';

interface BookFormProps {
  book?: Book;
  onSubmit: (book: Omit<Book, 'id'>) => Promise<void>;
  onCancel: () => void;
}

const BookForm: React.FC<BookFormProps> = ({ book, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<BookFormData>({
    name: '',
    type: '',
    author: '',
    publishYear: '',
    description: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [showOtherType, setShowOtherType] = useState(false);

  const bookTypes = [
    'Fiction',
    'Non-Fiction',
    'Science Fiction',
    'Fantasy',
    'Mystery',
    'Thriller',
    'Romance',
    'Biography',
    'History',
    'Self-Help',
    'Poetry',
    'Drama',
    'Other'
  ];

  useEffect(() => {
    if (book) {
      const isOtherType = !bookTypes.slice(0, -1).includes(book.type);
      setShowOtherType(isOtherType);
      setFormData({
        name: book.name,
        type: isOtherType ? 'Other' : book.type,
        author: book.author,
        publishYear: book.publishYear.toString(),
        description: book.description,
      });
    }
  }, [book]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'type') {
      if (value === 'Other') {
        setShowOtherType(true);
        setFormData(prev => ({ ...prev, [name]: '' }));
      } else {
        setShowOtherType(false);
        setFormData(prev => ({ ...prev, [name]: value }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof ValidationErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    setSubmitError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    
    // Validate form
    const validationErrors = validateBook(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const bookData: Omit<Book, 'id'> = {
        name: formData.name.trim(),
        type: formData.type.trim(),
        author: formData.author.trim(),
        publishYear: parseInt(formData.publishYear, 10),
        description: formData.description.trim(),
      };

      await onSubmit(bookData);
      
      // Reset form on success
      setFormData({
        name: '',
        type: '',
        author: '',
        publishYear: '',
        description: '',
      });
      setShowOtherType(false);
      setErrors({});
    } catch (error: any) {
      console.error('Error submitting form:', error);
      setSubmitError(
        error.response?.data?.message || 
        error.message || 
        'An error occurred while saving the book. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="book-form-container">
      <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
      <form onSubmit={handleSubmit} className="book-form">
        {submitError && (
          <div className="error-message global-error">
            {submitError}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="name">Book Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter book name"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="type">Type/Genre *</label>
          <select
            id="type"
            name="type"
            value={showOtherType ? 'Other' : formData.type}
            onChange={handleChange}
            className={errors.type ? 'error' : ''}
          >
            <option value="">-- Select Type --</option>
            {bookTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.type && <span className="error-message">{errors.type}</span>}
        </div>

        {showOtherType && (
          <div className="form-group">
            <label htmlFor="customType">Enter Custom Type *</label>
            <input
              type="text"
              id="customType"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={errors.type ? 'error' : ''}
              placeholder="Enter custom book type"
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="author">Author *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            className={errors.author ? 'error' : ''}
            placeholder="Enter author name"
          />
          {errors.author && <span className="error-message">{errors.author}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="publishYear">Publish Year *</label>
          <input
            type="number"
            id="publishYear"
            name="publishYear"
            value={formData.publishYear}
            onChange={handleChange}
            className={errors.publishYear ? 'error' : ''}
            placeholder="e.g., 2024"
            min="1000"
            max={new Date().getFullYear()}
          />
          {errors.publishYear && <span className="error-message">{errors.publishYear}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={errors.description ? 'error' : ''}
            placeholder="Enter book description (optional)"
            rows={4}
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : (book ? 'Update Book' : 'Add Book')}
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookForm;
