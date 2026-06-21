import { useMemo } from 'react';
import { getProductById } from '../data/products';
import type { Product } from '../types';

export const useProduct = (id: string): Product | null => {
  return useMemo(() => getProductById(id) ?? null, [id]);
};