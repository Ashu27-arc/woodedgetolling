import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const CATEGORIES = [
    'All Product Category',
    'Cutter Heads & Blades',
    'Pneumatic & Hydraulic',
    'Electrical & Switchgear',
    'Rollers & Bearings',
    'Heating Elements & Sensors',
    'Lubricants & Adhesives',
];

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState('All Product Category');
    const [categoryOpen, setCategoryOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();
        if (trimmed) {
            navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
        } else {
            navigate('/shop');
        }
    };

    return (
        <header
            className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-300 ${
                isScrolled ? 'shadow-md' : ''
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2 flex flex-wrap items-center justify-between gap-4">
                {/* Brand Logo */}
                <Link to="/" className="flex items-center select-none">
                    <img
                        src={logo}
                        alt="Wood Edge Tooling"
                        className="h-10 w-auto object-contain"
                    />
                </Link>

                {/* Mobile Dark/Light, Search & Hamburger Buttons */}
                <div className="flex items-center gap-2 ml-auto md:hidden">
                    <button
                        type="button"
                        onClick={() => setDarkMode((prev) => !prev)}
                        aria-label="Toggle dark mode"
                        className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:border-[#0046a6] hover:text-[#0046a6] transition-colors cursor-pointer"
                        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    >
                        {darkMode ? (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="5" />
                                <path strokeLinecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                            </svg>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => setMobileSearchOpen(true)}
                        aria-label="Search products"
                        className="p-2 rounded-md text-gray-700 hover:text-[#0b4da2] hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="7" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 20l-3.5-3.5" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Open menu"
                        className="p-2 rounded-md text-gray-700 hover:text-[#0b4da2] hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {/* Center Nav Links (Desktop) */}
                <nav className="hidden md:flex items-center gap-6 sm:gap-8 text-[14px] font-medium text-gray-800">
                    <Link to="/" className="hover:text-[#0b4da2] transition-colors">
                        Home
                    </Link>
                    <Link to="/about" className="hover:text-[#0b4da2] transition-colors">
                        About Us
                    </Link>
                    <Link to="/shop" className="hover:text-[#0b4da2] transition-colors">
                        Shop
                    </Link>
                    <Link to="/service" className="hover:text-[#0b4da2] transition-colors">
                        Our Service
                    </Link>
                    <Link to="/contact" className="hover:text-[#0b4da2] transition-colors">
                        Contact Us
                    </Link>
                </nav>

                {/* Right Search & Phone */}
                <div className="flex flex-wrap items-center gap-4">
                    <form
                        onSubmit={handleSearch}
                        className="hidden md:flex w-64 lg:w-72 items-center border border-gray-200 rounded-full px-4 py-1.5 bg-white focus-within:border-[#0046a6] transition-colors"
                    >
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search here..."
                            className="flex-1 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none py-1"
                        />
                        <span className="h-5 w-px bg-gray-200 mx-3" />
                        <button
                            type="submit"
                            className="text-sm text-gray-700 hover:text-[#0046a6] font-medium px-2 py-1 cursor-pointer"
                        >
                            search
                        </button>
                    </form>

                    {/* Phone & Hours (Desktop only) */}
                    <div className="hidden md:flex items-start gap-2 shrink-0">
                        <svg
                            className="w-5 h-5 text-[#74b049] mt-0.5"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                        </svg>
                        <div className="leading-tight">
                            <a
                                href="tel:9312328996"
                                className="text-[15px] font-bold text-gray-900 hover:text-[#0046a6] transition-colors"
                            >
                                9312328996
                            </a>
                            <p className="text-[11px] text-gray-500 mt-0.5">
                                Mon - Sat: 9:30AM - 6:00PM;
                            </p>
                        </div>
                    </div>

                    {/* Dark / Light Mode Toggle (Desktop only) */}
                    <button
                        type="button"
                        onClick={() => setDarkMode((prev) => !prev)}
                        aria-label="Toggle dark mode"
                        className="hidden md:flex w-9 h-9 rounded-full border border-gray-200 items-center justify-center text-gray-700 hover:border-[#0046a6] hover:text-[#0046a6] transition-colors cursor-pointer"
                        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    >
                        {darkMode ? (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="5" />
                                <path strokeLinecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                            </svg>
                        ) : (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Category Bar (Home page only, hidden on mobile, smoothly collapses when scrolled) */}
            {location.pathname === '/' && (
                <div
                    className={`hidden md:flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-row items-center justify-between gap-4 transition-all duration-300 ease-in-out ${
                        isScrolled
                            ? 'max-h-0 opacity-0 py-0 overflow-hidden pointer-events-none'
                            : 'max-h-24 opacity-100 py-3'
                    }`}
                >
                    <div className="relative w-full md:w-64">
                        <button
                            type="button"
                            onClick={() => setCategoryOpen((prev) => !prev)}
                            className="w-full bg-[#0046a6] hover:bg-[#003b8e] text-white text-sm font-medium px-4 py-2.5 rounded-md flex items-center justify-between transition-colors cursor-pointer"
                        >
                            <span className="flex items-center gap-3">
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                                <span className="truncate">{selectedCategory}</span>
                            </span>
                            <svg
                                className={`w-4 h-4 transition-transform ${categoryOpen ? 'rotate-180' : ''}`}
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>

                        {categoryOpen && (
                            <ul className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-30 py-1 text-sm">
                                {CATEGORIES.map((cat) => (
                                    <li key={cat}>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedCategory(cat);
                                                setCategoryOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 hover:bg-blue-50 hover:text-[#0046a6] transition-colors cursor-pointer ${selectedCategory === cat
                                                ? 'bg-blue-50 text-[#0046a6] font-medium'
                                                : 'text-gray-700'
                                                }`}
                                        >
                                            {cat}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}

            {/* Mobile Left Slide-In Drawer */}
            <div
                className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
                    mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            >
                {/* Backdrop */}
                <div
                    onClick={() => setMobileMenuOpen(false)}
                    className="fixed inset-0 bg-black/40"
                />

                {/* Slide-In Panel */}
                <aside
                    className={`fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50 flex flex-col p-5 transform transition-transform duration-300 ease-in-out ${
                        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                        <span className="text-base font-semibold text-gray-800">Main Panel</span>
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(false)}
                            aria-label="Close menu"
                            className="p-1.5 rounded-md border border-gray-300 text-gray-600 hover:text-[#0b4da2] hover:border-[#0b4da2] hover:bg-gray-100 cursor-pointer transition-colors"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <nav className="flex flex-col divide-y divide-gray-200 mt-5 text-[15px] font-medium text-gray-800">
                        <Link
                            to="/"
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-3 px-3 hover:bg-blue-50 hover:text-[#0b4da2] transition-colors"
                        >
                            Home
                        </Link>
                        <Link
                            to="/about"
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-3 px-3 hover:bg-blue-50 hover:text-[#0b4da2] transition-colors"
                        >
                            About Us
                        </Link>
                        <Link
                            to="/shop"
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-3 px-3 hover:bg-blue-50 hover:text-[#0b4da2] transition-colors"
                        >
                            Shop
                        </Link>
                        <Link
                            to="/service"
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-3 px-3 hover:bg-blue-50 hover:text-[#0b4da2] transition-colors"
                        >
                            Our Service
                        </Link>
                        <Link
                            to="/contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-3 px-3 border-b border-gray-200 hover:bg-blue-50 hover:text-[#0b4da2] transition-colors"
                        >
                            Contact Us
                        </Link>
                    </nav>
                </aside>
            </div>

            {/* Mobile Search Popup Modal */}
            <div
                className={`fixed inset-0 z-50 md:hidden flex items-center justify-center px-4 transition-opacity duration-300 ease-in-out ${
                    mobileSearchOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            >
                <div
                    onClick={() => setMobileSearchOpen(false)}
                    className="fixed inset-0 bg-black/50"
                />
                <div
                    className={`relative z-10 w-full max-w-md bg-white rounded-xl shadow-xl p-5 transform transition-all duration-300 ease-in-out ${
                        mobileSearchOpen ? 'scale-100 translate-y-0' : 'scale-95 -translate-y-4'
                    }`}
                >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold text-gray-800">Search Products</h3>
                            <button
                                type="button"
                                onClick={() => setMobileSearchOpen(false)}
                                aria-label="Close search"
                                className="p-1 rounded-md text-gray-500 hover:text-[#0b4da2] hover:bg-gray-100 cursor-pointer"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form
                            onSubmit={(e) => {
                                handleSearch(e);
                                setMobileSearchOpen(false);
                            }}
                            className="flex items-center bg-gray-100 rounded-full px-4 py-1.5"
                        >
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search here..."
                                className="flex-1 text-sm text-gray-700 placeholder-gray-400 bg-transparent border-0 outline-none py-1"
                            />
                            <button
                                type="submit"
                                className="text-sm text-[#0046a6] font-medium px-2 py-1 cursor-pointer"
                            >
                                search
                            </button>
                        </form>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                                All Categories
                            </label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => {
                                    setSelectedCategory(e.target.value);
                                    setMobileSearchOpen(false);
                                    navigate('/shop');
                                }}
                                className="w-full bg-[#0046a6] text-white text-sm font-medium px-4 py-2.5 rounded-md outline-none cursor-pointer"
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat} className="bg-white text-gray-800">
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
        </header>
    );
}
