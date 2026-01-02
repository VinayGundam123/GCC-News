import type { NewsArticle } from '../types/types';
import NewsCard from './NewsCard';

interface NewsGridProps {
    articles: NewsArticle[];
}

const NewsGrid = ({ articles }: NewsGridProps) => {
    return (
        <section className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article, index) => (
                    <NewsCard key={article.id} article={article} index={index} />
                ))}
            </div>
        </section>
    );
};

export default NewsGrid;
