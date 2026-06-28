'use client';

import { useState } from 'react';
import { Article } from '@/lib/types';
import { getCategory, ARTICLE_CATEGORIES } from '@/lib/utils';
import BlogCard from './BlogCard';

const ALL_FILTERS = ['All', ...ARTICLE_CATEGORIES];

interface BlogSectionProps {
  articles: Article[];
  startIndex: number;
}

export default function BlogSection({ articles, startIndex }: BlogSectionProps) {
  const [selected, setSelected] = useState('All');

  const withCategories = articles.map((article, i) => ({
    article,
    category: getCategory(startIndex + i),
  }));

  const filtered =
    selected === 'All'
      ? withCategories
      : withCategories.filter(({ category }) => category === selected);

  return (
    <section className="max-w-7xl mx-auto px-8 pb-16">
      {/* Section header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Blog</h2>
        <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
          Discover the latest fashion insights, styling tips, and trend inspiration to help you dress
          with confidence for every season, occasion, and lifestyle.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <button className="flex-shrink-0 w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-900 transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>
        {ALL_FILTERS.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              selected === cat
                ? 'border-gray-900 text-gray-900 bg-white'
                : 'border-gray-200 text-gray-600 hover:border-gray-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog grid */}
      {filtered.length === 0 ? (
        <p className="text-gray-400 text-sm py-12 text-center">No articles in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {filtered.map(({ article, category }) => (
            <BlogCard key={article.id} article={article} category={category.toUpperCase()} />
          ))}
        </div>
      )}
    </section>
  );
}
