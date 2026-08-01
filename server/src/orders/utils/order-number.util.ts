import { randomUUID } from 'node:crypto';

export function generateOrderNumber(): string {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, '0');

  const day = String(today.getDate()).padStart(2, '0');

  const suffix = randomUUID()
    .replace(/-/g, '')
    .substring(0, 8)
    .toUpperCase();

  return `ORD-${year}${month}${day}-${suffix}`;
}