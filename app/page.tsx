import { getArticles } from '@/lib/api';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';

export default async function HomePage() {
  const articles = await getArticles();

  if (!articles || articles.length === 0) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center text-gray-400">
          No articles found.
        </main>
        <Footer />
      </>
    );
  }

  const [featured, ...rest] = articles;
  const secondary = rest.slice(0, 2);
  const blogArticles = rest.slice(2);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection featured={featured} secondary={secondary} />
        <BlogSection articles={blogArticles} startIndex={3} />
      </main>
      <Footer />
    </>
  );
}
