import type { Category } from '../types/types';

interface CategoryTabsProps {
    categories: Category[];
    activeCategory: Category;
    onCategoryChange: (category: Category) => void;
}

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) => {
    return (
        <section className="py-8 border-b border-white/5">
            <div className="container">
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => onCategoryChange(category)}
                            className={`px-6 py-3 rounded-lg font-semibold text-sm whitespace-nowrap transition-all ${activeCategory === category
                                ? 'gradient-primary text-white shadow-glow'
                                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-glass hover:text-text-primary'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryTabs;
