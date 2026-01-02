export type Category = 'All' | 'Business' | 'Technology' | 'Sports' | 'Entertainment' | 'Politics' | 'World';

export interface Author {
    name: string;
    avatar?: string;
}

export interface NewsArticle {
    id: number;
    title: string;
    excerpt: string;
    content?: string;
    image: string;
    category: Category;
    author: Author;
    date: string;
    readTime: number; // in minutes
    isFeatured?: boolean;
    isTrending?: boolean;
}
