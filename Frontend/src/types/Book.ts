export interface Book {
  id: number;
  name: string;
  type: string;
  author: string;
  publishYear: number;
  description: string;
}

export interface BookFormData {
  name: string;
  type: string;
  author: string;
  publishYear: string;
  description: string;
}

export interface ValidationErrors {
  name?: string;
  type?: string;
  author?: string;
  publishYear?: string;
  description?: string;
}
