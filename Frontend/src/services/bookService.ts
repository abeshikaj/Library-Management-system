import axios from 'axios';
import type { Book } from '../types/Book';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bookService = {
  // Get all books
  getAllBooks: async (): Promise<Book[]> => {
    const response = await api.get<Book[]>('/books');
    return response.data;
  },

  // Get deleted books
  getDeletedBooks: async (): Promise<Book[]> => {
    const response = await api.get<Book[]>('/books/deleted');
    return response.data;
  },

  // Get book by ID
  getBookById: async (id: number): Promise<Book> => {
    const response = await api.get<Book>(`/books/${id}`);
    return response.data;
  },

  // Search books
  searchBooks: async (searchTerm: string): Promise<Book[]> => {
    const response = await api.get<Book[]>(`/books/search?searchTerm=${encodeURIComponent(searchTerm)}`);
    return response.data;
  },

  // Filter books by author
  filterByAuthor: async (author: string): Promise<Book[]> => {
    const response = await api.get<Book[]>(`/books/author/${encodeURIComponent(author)}`);
    return response.data;
  },

  // Filter books by year
  filterByYear: async (year: number): Promise<Book[]> => {
    const response = await api.get<Book[]>(`/books/year/${year}`);
    return response.data;
  },

  // Create new book
  createBook: async (book: Omit<Book, 'id'>): Promise<Book> => {
    const response = await api.post<Book>('/books', book);
    return response.data;
  },

  // Update book
  updateBook: async (id: number, book: Omit<Book, 'id'>): Promise<void> => {
    await api.put(`/books/${id}`, book);
  },

  // Delete book (soft delete)
  deleteBook: async (id: number): Promise<void> => {
    await api.delete(`/books/${id}`);
  },

  // Restore deleted book
  restoreBook: async (id: number): Promise<void> => {
    await api.post(`/books/restore/${id}`);
  },

  // Permanently delete book
  permanentlyDeleteBook: async (id: number): Promise<void> => {
    await api.delete(`/books/permanent/${id}`);
  },
};
