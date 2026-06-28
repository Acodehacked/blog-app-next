import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/lib/types';

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

interface BlogCardProps {
  article: Article;
  category: string;
}

export default function BlogCard({ article, category }: BlogCardProps) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <div className="relative rounded-xl overflow-hidden mb-3" style={{ aspectRatio: '4/3' }}>
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        <span className="absolute top-3 left-3 bg-white/95 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded">
          {category}
        </span>
      </div>
      <div className="flex justify-between items-start gap-2">
        <h3 className="text-sm font-bold text-gray-900 leading-snug flex-1">
          {article.title}
        </h3>
        <span className="text-gray-400 mt-0.5 flex-shrink-0 group-hover:text-gray-700 transition-colors">↗</span>
      </div>
      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed line-clamp-2">{article.description}</p>
      <div className="flex items-center gap-2 mt-3">
        <div className="relative w-6 h-6 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
          <Image src={article.avatar} alt={article.author} fill className="object-cover" unoptimized />
        </div>
        <span className="text-xs font-medium text-gray-700 truncate">{article.author}</span>
        <span className="text-gray-300 flex-shrink-0">·</span>
        <span className="text-xs text-gray-400 flex-shrink-0">{formatDate(article.createdAt)}</span>
      </div>
    </Link>
  );
}
