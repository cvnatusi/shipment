import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const generateResi = () => {
  const prefix = 'JP';
  const randomDigits = Math.floor(1000000000 + Math.random() * 9000000000).toString();
  return `${prefix}${randomDigits}`;
};

export const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateString));
};
