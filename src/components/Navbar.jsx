import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const NAV_LINKS = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Shop', to: '/shop' },
    { label: 'Services', to: '/service' },
    // { label: 'Categories', to: '/shop?view=categories' },
    { label: 'Contact Us', to: '/contact' },
];

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();
        if (trimmed) {
            navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
        } else {
            navigate('/shop');
        }
    };

    const isActiveLink = (to) => {
        if (to === '/') return location.pathname === '/';
        if (to.includes('?')) return location.pathname + location.search === to;
        return location.pathname === to && !location.search;
    };

    return (
        <header
            className={`sticky top-0 z-40 w-full bg-white border-b border-gray-200 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : 'shadow-sm'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                {/* Brand Logo */}
                <Link to="/" className="flex items-center shrink-0 select-none">
                    <img
                        src={logo}
                        alt="Wood Edge Tooling Pvt. Ltd."
                        className="h-12 w-auto object-contain"
                    />
                </Link>

                {/* Desktop Navigation Links */}
                <nav className="hidden lg:flex items-center gap-6 text-[14px] font-semibold">
                    {NAV_LINKS.map((item) => {
                        const active = isActiveLink(item.to);
                        return (
                            <Link
                                key={item.label}
                                to={item.to}
                                className={`py-1.5 border-b-2 transition-colors ${active
                                    ? 'text-[#0b4da2] border-[#0b4da2]'
                                    : 'text-gray-900 border-transparent hover:text-[#0b4da2]'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Search & Call Now */}
                <div className="hidden md:flex items-center gap-3 shrink-0">
                    <form
                        onSubmit={handleSearch}
                        className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white focus-within:border-[#0b4da2] transition-colors"
                    >
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search products..."
                            className="w-44 lg:w-52 px-3 py-1.5 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
                        />
                        <button
                            type="submit"
                            aria-label="Search products"
                            className="bg-[#0b4da2] hover:bg-[#083c80] text-white px-3 py-2 flex items-center justify-center transition-colors cursor-pointer"
                        >
                            <svg
                                className="w-4 h-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                            >
                                <circle cx="11" cy="11" r="7" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20 20l-3.5-3.5" />
                            </svg>
                        </button>
                    </form>

                    <a
                        href="tel:9312328996"
                        className="bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-2 transition-colors shadow-sm"
                    >
                        <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                        </svg>
                        <span>Call Now</span>
                    </a>
                </div>

                {/* Mobile Search & Hamburger Buttons */}
                <div className="flex items-center gap-2 md:hidden ml-auto">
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
            </div>

            {/* Mobile Left Slide-In Drawer */}
            <div
                className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <div
                    onClick={() => setMobileMenuOpen(false)}
                    className="fixed inset-0 bg-black/40"
                />
                <aside
                    className={`fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50 flex flex-col p-5 transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                        }`}
                >
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                        <span className="text-base font-semibold text-gray-800">Menu</span>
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

                    <nav className="flex flex-col divide-y divide-gray-200 mt-4 text-[15px] font-medium text-gray-800">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.label}
                                to={item.to}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`py-3 px-3 transition-colors ${isActiveLink(item.to)
                                    ? 'text-[#0b4da2] bg-blue-50 font-semibold'
                                    : 'hover:bg-blue-50 hover:text-[#0b4da2]'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-auto pt-4 border-t border-gray-200">
                        <a
                            href="tel:9312328996"
                            className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-4 py-2.5 rounded-md flex items-center justify-center gap-2 transition-colors"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                            </svg>
                            <span>Call Now</span>
                        </a>
                    </div>
                </aside>
            </div>

            {/* Mobile Search Popup Modal */}
            <div
                className={`fixed inset-0 z-50 md:hidden flex items-center justify-center px-4 transition-opacity duration-300 ease-in-out ${mobileSearchOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <div
                    onClick={() => setMobileSearchOpen(false)}
                    className="fixed inset-0 bg-black/50"
                />
                <div
                    className={`relative z-10 w-full max-w-md bg-white rounded-xl shadow-xl p-5 transform transition-all duration-300 ease-in-out ${mobileSearchOpen ? 'scale-100 translate-y-0' : 'scale-95 -translate-y-4'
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
                        className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white"
                    >
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search products..."
                            className="flex-1 text-sm text-gray-700 placeholder-gray-400 bg-transparent px-3 py-2 outline-none"
                        />
                        <button
                            type="submit"
                            aria-label="Search"
                            className="bg-[#0b4da2] text-white px-3.5 py-2.5 flex items-center justify-center cursor-pointer"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <circle cx="11" cy="11" r="7" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20 20l-3.5-3.5" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
