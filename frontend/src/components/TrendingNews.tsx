import type { NewsArticle } from '../types/types';

interface TrendingNewsProps {
    articles: NewsArticle[];
}

const TrendingNews = ({ articles }: TrendingNewsProps) => {
    return (
        <aside className="lg:col-span-1">
            <div className="glass-strong rounded-2xl p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                    <h2 className="text-sm">Trending Now</h2>
                </div>

                <div className="space-y-4">
                    {articles.slice(0, 5).map((article, index) => (
                        <div
                            key={article.id}
                            className="group cursor-pointer transition-all hover:translate-x-2"
                        >
                            <div className="flex gap-4">
                                {/* Rank Number */}
                                <div className="flex-shrink-0">
                                    <span className="text-3xl font-bold gradient-text">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-sm font-semibold line-clamp-2 mb-2 group-hover:text-accent-blue transition-colors">
                                        {article.title}
                                    </h3>
                                    <div className="flex items-center gap-3 text-xs text-text-muted">
                                        <span>{article.author.name}</span>
                                        <span>•</span>
                                        <span>{article.readTime} min</span>
                                    </div>
                                </div>

                                {/* Thumbnail */}
                                <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                </div>
                            </div>

                            {index < 4 && (
                                <div className="h-px bg-white/5 mt-4"></div>
                            )}
                        </div>
                    ))}
                </div>

                {/* See All Button */}
                <button className="btn btn-secondary w-full mt-6">
                    View All Trending
                </button>
            </div>
        </aside>
    );
};

export default TrendingNews;
