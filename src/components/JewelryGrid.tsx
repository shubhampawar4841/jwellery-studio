'use client';

import { JewelryItem } from '@/types/jewelry';
import Image from 'next/image';
import { useState } from 'react';

interface JewelryGridProps {
  items: JewelryItem[];
  onSelect: (item: JewelryItem) => void;
  selectedId?: string;
}

export default function JewelryGrid({ items, onSelect, selectedId }: JewelryGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => onSelect(item)}
          className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
            selectedId === item.id
              ? 'border-blue-500 ring-2 ring-blue-300'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="aspect-square relative bg-gray-100">
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="p-2 bg-white">
            <p className="text-xs font-medium text-gray-800 truncate">{item.name}</p>
            {item.newPrice && (
              <p className="text-xs text-blue-600 font-semibold">{item.newPrice}</p>
            )}
          </div>
          {selectedId === item.id && (
            <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
              ✓
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

