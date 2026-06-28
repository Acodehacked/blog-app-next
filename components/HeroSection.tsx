import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/lib/types';

const CATEGORIES = ['Fall Collection', 'Style', 'Casual Wear', 'Fashion', 'Office Attire'];
const HERO_TAGS = ['FALL COLLECTION', 'STYLE', 'SEASONAL MUST-HAVES'];

function getCategory(index: number) {
  return CATEGORIES[index % CATEGORIES.length].toUpperCase();
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

interface HeroSectionProps {
  featured: Article;
  secondary: Article[];
}

export default function HeroSection({ featured, secondary }: HeroSectionProps) {
  return (
    <div className="grid grid-cols-5 gap-3 px-8 py-6 max-w-7xl mx-auto w-full">
      {/* Left: Big featured card */}
      <Link
        href={`/blog/${featured.id}`}
        className="col-span-3 relative rounded-2xl overflow-hidden group"
        style={{ height: 420 }}
      >
        <Image
          src={featured.coverImage}
          alt={featured.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h1 className="text-2xl font-bold mb-5 leading-tight max-w-md">{featured.title}</h1>
          <div className="flex items-end justify-between flex-wrap gap-3">
            <div className="flex gap-6 text-xs">
              <div>
                <span className="block text-gray-400 uppercase tracking-widest text-[9px] mb-0.5">Written by</span>
                <span className="font-medium">{featured.author}</span>
              </div>
              <div>
                <span className="block text-gray-400 uppercase tracking-widest text-[9px] mb-0.5">Published on</span>
                <span className="font-medium">{formatDate(featured.createdAt)}</span>
              </div>
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {HERO_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] font-bold uppercase tracking-wider bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>

      {/* Right: Two stacked cards */}
      <div className="col-span-2 flex flex-col gap-3" style={{ height: 420 }}>
        {secondary.slice(0, 2).map((article, i) => (
          <Link
            href={`/blog/${article.id}`}
            key={article.id}
            className="relative rounded-2xl overflow-hidden group flex-1"
          >
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <span className="text-[9px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded mb-2 inline-block">
                {getCategory(i + 1)}
              </span>
              <h3 className="text-sm font-semibold leading-snug line-clamp-2">{article.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
