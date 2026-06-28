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
  const [search, setSearch] = useState('');

  const withCategories = articles.map((article, i) => ({
    article,
    category: getCategory(startIndex + i),
  }));

  const q = search.trim().toLowerCase();

  const filtered = withCategories.filter(({ article, category }) => {
    const matchesCategory = selected === 'All' || category === selected;
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.description.toLowerCase().includes(q) ||
      article.author.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-16">
      {/* Section header */}
      <div className="mb-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Blog</h2>
        <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
          Discover the latest fashion insights, styling tips, and trend inspiration to help you dress
          with confidence for every season, occasion, and lifestyle.
        </p>
      </div>

      {/* Search bar */}
      <div className="relative mb-4">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search articles by title, author…"
          className="w-full sm:w-80 pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-full outline-none focus:border-gray-900 transition-colors bg-white"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            aria-label="Clear search"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Category filter */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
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
        <div className="py-16 text-center">
          <p className="text-gray-400 text-sm">
            {q
              ? `No articles match "${search}".`
              : 'No articles in this category.'}
          </p>
          <button
            onClick={() => { setSearch(''); setSelected('All'); }}
            className="mt-3 text-xs text-gray-500 underline hover:text-gray-900"
          >
            Clear filters
          </button>
        </div>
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
