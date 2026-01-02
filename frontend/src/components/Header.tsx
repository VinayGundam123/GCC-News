import { useState } from 'react';
import logo from '../assets/logo.png';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="glass sticky top-0 z-50 slide-down p-4">
            <div className="container">
                <div className="flex items-center justify-between">
                    {/* logo */}
                    <div className="flex items-center gap-3">
                        <img src={logo} alt="logo" className="w-16 h-10 object-contain" />
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <a href="#" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Home</a>
                        <a href="#" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Categories</a>
                        <a href="#" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">About</a>
                        <a href="#" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Contact</a>
                    </nav>

                    {/* Search & Actions still not yet fully functional do it*/}
                    <div className="hidden md:flex items-center gap-4">
                        <div className="relative">
                            <input
                                type="search"
                                placeholder="Search news..."
                                className="w-64 px-4 py-2 pl-10 bg-bg-tertiary border border-white/10 rounded-lg text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-blue transition-colors"
                            />
                            <svg className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
