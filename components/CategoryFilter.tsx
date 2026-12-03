'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { API_ENDPOINTS } from '@/utils/constants/api';


const CategoryFilter = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get('category') ?? '';

  useEffect(() => {
    const getCategories = async () => {
      const response = await fetch(API_ENDPOINTS.PRODUCT_CATEGORIES);

      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }

      const data: string[] = await response.json();
      setCategories(data);
    };

    getCategories().catch(console.error);
  }, []); // to call the api once 

  const updateCategory = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (category) {
      params.set('category', category);
    } else {
      params.delete('category');
    }

    // As we need to start from the first page whenever the filter changes
    params.set('skip', '0');

    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-3">
      <select
        value={selectedCategory}
        onChange={(e) => updateCategory(e.target.value)}
      >
        <option value="">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

    </div>
  );
};

export default CategoryFilter;