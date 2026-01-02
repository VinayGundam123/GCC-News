import type { NewsArticle } from '../types/types';

interface NewsCardProps {
    article: NewsArticle;
    index: number;
}

const NewsCard = ({ article, index }: NewsCardProps) => {
    const getCategoryClass = (category: string) => {
        const map: Record<string, string> = {
            'Business': 'badge-business',
            'Technology': 'badge-technology',
            'Sports': 'badge-sports',
            'Entertainment': 'badge-entertainment',
            'Politics': 'badge-politics',
            'World': 'badge-world'
        };
        return map[category] || 'badge';
    };

    return (
        <article className={`card card-hover slide-up stagger-${Math.min(index + 1, 6)}`}>
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
                <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 to-transparent"></div>
                <span className={`badge ${getCategoryClass(article.category)} absolute top-4 left-4`}>
                    {article.category}
                </span>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:text-accent-blue transition-colors cursor-pointer">
                    {article.title}
                </h3>

                <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                </p>

                {/* Metadata */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold">
                            {article.author.name.charAt(0)}
                        </div>
                        <div>
                            <p className="text-xs font-medium text-text-primary">{article.author.name}</p>
                            <p className="text-xs text-text-muted">{article.date}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1 text-text-muted text-xs">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                        <span>{article.readTime} min</span>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default NewsCard;
