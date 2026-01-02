import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryTabs from './components/CategoryTabs';
import NewsGrid from './components/NewsGrid';
import TrendingNews from './components/TrendingNews';
import Footer from './components/Footer';
import { mockNews } from './data/mockData';
import type { Category } from './types/types';
import './index.css';

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Business', 'Technology', 'Sports', 'Entertainment', 'Politics', 'World'];

  // Get featured article for hero
  const featuredArticle = mockNews.find(article => article.isFeatured) || mockNews[0];

  // Filter news by category
  const filteredNews = activeCategory === 'All'
    ? mockNews.filter(article => !article.isFeatured)
    : mockNews.filter(article => article.category === activeCategory && !article.isFeatured);

  // Get trending articles
  const trendingArticles = mockNews.filter(article => article.isTrending);

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <Hero article={featuredArticle} />
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <NewsGrid articles={filteredNews} />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <TrendingNews articles={trendingArticles} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
