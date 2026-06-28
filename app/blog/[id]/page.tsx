import { getArticleBySlug, getArticles } from '@/lib/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { getCategory } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // The [id] folder captures the slug value from the URL
  const { id: slug } = await params;

  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const allArticles = await getArticles();
  const related = allArticles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Back link */}
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to Blog
          </Link>
        </div>

        {/* Cover image */}
        <div className="max-w-5xl mx-auto px-4 sm:px-8 mt-5">
          <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden h-52 sm:h-80 lg:h-[480px]">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
        </div>

        {/* Article content */}
        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
          {/* Category badge */}
          <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-gray-100 text-gray-600 px-3 py-1 rounded mb-4 sm:mb-5">
            {getCategory(0)}
          </span>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-5 sm:mb-6">
            {article.title}
          </h1>

          {/* Author row */}
          <div className="flex items-center gap-3 mb-7 pb-7 sm:mb-8 sm:pb-8 border-b border-gray-100">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
              <Image
                src={article.avatar}
                alt={article.author}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{article.author}</p>
              <p className="text-xs text-gray-400">{formatDate(article.createdAt)}</p>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-5">
            <p className="text-gray-700 text-base leading-relaxed">{article.description}</p>
            <p className="text-gray-600 text-base leading-relaxed">{article.description}</p>
            <p className="text-gray-600 text-base leading-relaxed">{article.description}</p>
          </div>
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-8 pb-14 sm:pb-16">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5 sm:mb-6">More Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel, i) => (
                <BlogCard
                  key={rel.id}
                  article={rel}
                  category={getCategory(i).toUpperCase()}
                />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
