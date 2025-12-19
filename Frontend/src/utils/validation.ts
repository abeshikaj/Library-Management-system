import type { BookFormData, ValidationErrors } from '../types/Book';

export const validateBook = (formData: BookFormData): ValidationErrors => {
  const errors: ValidationErrors = {};
  const currentYear = new Date().getFullYear();

  // Name validation
  if (!formData.name.trim()) {
    errors.name = 'Book name is required';
  } else if (formData.name.trim().length < 2) {
    errors.name = 'Book name must be at least 2 characters';
  } else if (formData.name.trim().length > 200) {
    errors.name = 'Book name must not exceed 200 characters';
  }

  // Type validation
  if (!formData.type.trim()) {
    errors.type = 'Book type is required';
  } else if (formData.type.trim().length < 2) {
    errors.type = 'Book type must be at least 2 characters';
  } else if (formData.type.trim().length > 100) {
    errors.type = 'Book type must not exceed 100 characters';
  }

  // Author validation
  if (!formData.author.trim()) {
    errors.author = 'Author name is required';
  } else if (formData.author.trim().length < 2) {
    errors.author = 'Author name must be at least 2 characters';
  } else if (formData.author.trim().length > 200) {
    errors.author = 'Author name must not exceed 200 characters';
  }

  // Publish Year validation
  if (!formData.publishYear) {
    errors.publishYear = 'Publish year is required';
  } else {
    const year = parseInt(formData.publishYear, 10);
    if (isNaN(year)) {
      errors.publishYear = 'Publish year must be a valid number';
    } else if (year < 1000) {
      errors.publishYear = 'Publish year must be at least 1000';
    } else if (year > currentYear) {
      errors.publishYear = `Publish year cannot be greater than ${currentYear}`;
    }
  }

  // Description validation (optional but if provided, must meet criteria)
  if (formData.description && formData.description.trim().length > 1000) {
    errors.description = 'Description must not exceed 1000 characters';
  }

  return errors;
};
