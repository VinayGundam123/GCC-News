import type { NewsArticle } from '../types/types';

export const mockNews: NewsArticle[] = [
    {
        id: 1,
        title: "India's GCC Sector Set to Cross $60 Billion Mark by 2025",
        excerpt: "Global Capability Centers in India are experiencing unprecedented growth, with projections showing the sector will employ over 2 million professionals by next year.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop",
        category: "Business",
        author: { name: "Priya Sharma" },
        date: "2025-12-26",
        readTime: 5,
        isFeatured: true,
        isTrending: true
    },
    {
        id: 2,
        title: "Microsoft Expands GCC Operations in Hyderabad with AI Focus",
        excerpt: "Tech giant announces new 10,000-seat capability center dedicated to artificial intelligence and machine learning research and development.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Rajesh Kumar" },
        date: "2025-12-25",
        readTime: 7,
        isFeatured: true,
        isTrending: true
    },
    {
        id: 3,
        title: "Poland Emerges as European Hub for Global Capability Centers",
        excerpt: "Eastern European nation attracts major corporations with skilled workforce and competitive costs, hosting over 500 GCCs by end of 2024.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop",
        category: "World",
        author: { name: "Anna Kowalska" },
        date: "2025-12-25",
        readTime: 6,
        isFeatured: true
    },
    {
        id: 4,
        title: "Top 10 Cities for GCC Expansion in 2025 Revealed",
        excerpt: "Bangalore, Manila, and Krakow top the list as most attractive destinations for setting up Global Capability Centers this year.",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=800&fit=crop",
        category: "Business",
        author: { name: "David Chen" },
        date: "2025-12-24",
        readTime: 4,
        isTrending: true
    },
    {
        id: 5,
        title: "Goldman Sachs GCC in Bengaluru Achieves 100% Green Energy",
        excerpt: "Financial services giant's capability center becomes first in India to run entirely on renewable energy sources.",
        image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Amit Patel" },
        date: "2025-12-24",
        readTime: 5,
        isTrending: true
    },
    {
        id: 6,
        title: "GCC Talent War: Companies Offer 30% Salary Hikes",
        excerpt: "Intense competition for skilled professionals drives unprecedented compensation increases across Global Capability Centers.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
        category: "Business",
        author: { name: "Meera Nair" },
        date: "2025-12-23",
        readTime: 8,
        isTrending: true
    },
    {
        id: 7,
        title: "Philippines GCC Sector Records 45% Growth in 2024",
        excerpt: "Manila and Cebu see surge in capability center establishments, driven by strong English proficiency and IT talent pool.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
        category: "World",
        author: { name: "Maria Santos" },
        date: "2025-12-23",
        readTime: 4
    },
    {
        id: 8,
        title: "How GCCs are Redefining Work Culture in Corporate India",
        excerpt: "Global Capability Centers introduce flexible work models, employee wellness programs, and innovation labs transforming traditional office environments.",
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=800&fit=crop",
        category: "Business",
        author: { name: "Sneha Reddy" },
        date: "2025-12-22",
        readTime: 5
    },
    {
        id: 9,
        title: "Amazon's Chennai GCC Focuses on Generative AI Development",
        excerpt: "E-commerce giant establishes specialized team of 3,000 engineers dedicated to building next-generation AI products and services.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Karthik Iyer" },
        date: "2025-12-22",
        readTime: 6
    },
    {
        id: 10,
        title: "Mexico City Attracts US Companies for Nearshore GCC Setup",
        excerpt: "Proximity to United States and favorable time zones make Mexico emerging destination for Global Capability Centers.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
        category: "World",
        author: { name: "Carlos Rodriguez" },
        date: "2025-12-21",
        readTime: 7
    },
    {
        id: 11,
        title: "GCC Leaders Focus on Upskilling Workforce for Cloud & AI",
        excerpt: "Major capability centers invest heavily in training programs as demand for cloud computing and artificial intelligence skills skyrockets.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Vikram Singh" },
        date: "2025-12-21",
        readTime: 6
    },
    {
        id: 12,
        title: "JP Morgan's Mumbai GCC Leads Blockchain Innovation",
        excerpt: "Banking giant's India capability center pioneers distributed ledger technology solutions for global financial operations.",
        image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Arjun Malhotra" },
        date: "2025-12-20",
        readTime: 5
    },
    {
        id: 13,
        title: "Costa Rica Becomes Latin America's GCC Hotspot",
        excerpt: "Central American nation's political stability and educated workforce attract global corporations establishing capability centers.",
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=800&fit=crop",
        category: "World",
        author: { name: "Isabella Gomez" },
        date: "2025-12-20",
        readTime: 4
    },
    {
        id: 14,
        title: "GCC Cybersecurity Spending to Hit $5 Billion in 2025",
        excerpt: "Global Capability Centers ramp up investment in security infrastructure as cyber threats become more sophisticated.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Sarah Johnson" },
        date: "2025-12-19",
        readTime: 5
    },
    {
        id: 15,
        title: "Dell Technologies Opens Innovation Lab at Bangalore GCC",
        excerpt: "New facility focuses on edge computing, IoT solutions, and sustainable technology development for global markets.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Rahul Krishnan" },
        date: "2025-12-19",
        readTime: 3
    },
    {
        id: 16,
        title: "Vietnam Positions Itself as APAC's Next GCC Destination",
        excerpt: "Ho Chi Minh City and Hanoi offer competitive advantages with young workforce and government incentives for foreign investment.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop",
        category: "World",
        author: { name: "Nguyen Thi Mai" },
        date: "2025-12-18",
        readTime: 6
    },
    {
        id: 17,
        title: "How GCCs are Driving Innovation in Financial Services",
        excerpt: "Capability centers move beyond back-office operations to become strategic innovation hubs for banking and fintech.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
        category: "Business",
        author: { name: "Emily Watson" },
        date: "2025-12-18",
        readTime: 4
    },
    {
        id: 18,
        title: "SAP's Pune GCC Achieves Carbon Neutrality Milestone",
        excerpt: "Enterprise software company's India capability center sets new sustainability standards for technology sector operations.",
        image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=1200&h=800&fit=crop",
        category: "Technology",
        author: { name: "Deepak Joshi" },
        date: "2025-12-17",
        readTime: 5
    }
];
