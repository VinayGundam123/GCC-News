import type { NewsArticle } from '../types/types';

interface HeroProps {
    article: NewsArticle;
}

const Hero = ({ article }: HeroProps) => {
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
        <section className="relative h-[600px] overflow-hidden slide-up">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${article.image})` }}
            >
                <div className="absolute inset-0 gradient-overlay"></div>
            </div>

            {/* Content */}
            <div className="container relative h-full flex items-end pb-16">
                <div className="max-w-3xl">
                    <span className={`badge ${getCategoryClass(article.category)} mb-4 inline-block`}>
                        {article.category}
                    </span>

                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        {article.title}
                    </h1>

                    <p className="text-xl text-text-secondary mb-8 line-clamp-2">
                        {article.excerpt}
                    </p>

                    <div className="flex items-center gap-6 mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                                <span className="text-sm font-bold">{article.author.name.charAt(0)}</span>
                            </div>
                            <div>
                                <p className="font-medium text-text-primary">{article.author.name}</p>
                                <p className="text-sm text-text-muted">{article.date} · {article.readTime} min read</p>
                            </div>
                        </div>
                    </div>

                    <button className="btn btn-primary">
                        Read Full Story
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
