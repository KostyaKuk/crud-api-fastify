import { randomUUID } from "node:crypto";

export const products = [
  {
    id: randomUUID(),
    name: 'Tender night',
    price: 9.99,
    description: 'Book about tender is night',
    category: 'books',
    inStock: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: 'The Great Gatsby',
    price: 12.99,
    description: 'A novel by F. Scott Fitzgerald',
    category: 'books',
    inStock: true,
    createdAt: new Date().toISOString(),
  },
];