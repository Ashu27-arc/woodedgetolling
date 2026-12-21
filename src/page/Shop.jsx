import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import bannerBg from '../assets/slider/slider.jpg';
import product1 from '../assets/product/54.jpg';
import product2 from '../assets/product/55.jpg';
import product3 from '../assets/product/56.jpg';
import product4 from '../assets/product/57.jpg';
import product5 from '../assets/product/58.jpg';
import product6 from '../assets/product/59.jpg';

const CATEGORY_FILTERS = [
    { name: 'Glue Pots', count: 12 },
    { name: 'Heating Elements', count: 18 },
    { name: 'Scraper Units', count: 14 },
    { name: 'Buffing Units', count: 10 },
    { name: 'Premilling Units', count: 8 },
    { name: 'Cutter & Blades', count: 16 },
];

export const PRODUCTS = [
    {
        id: 1,
        category: 'Glue Pots',
        title: 'Glue Pot Assembly - 1.5 L',
        image: product1,
    },
    {
        id: 2,
        category: 'Heating Elements',
        title: 'Cartridge Heating (Ø12 × 200mm)',
        image: product2,
    },
    {
        id: 3,
        category: 'Premilling Units',
        title: 'Premilling Unit - Complete',
        image: product3,
    },
    {
        id: 4,
        category: 'Scraper Units',
        title: 'Scraper Unit (Top & Bottom)',
        image: product4,
    },
    {
        id: 5,
        category: 'Buffing Units',
        title: 'Buffing Wheel - Cotton (Ø150mm)',
        image: product5,
    },
    {
        id: 6,
        category: 'Cutter & Blades',
        title: 'Cutter Blade (Ø100mm)',
        image: product6,
    },
];

function Shop() {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search')?.trim().toLowerCase() || '';
    const categoryParam = searchParams.get('category') || '';

    const [selectedCategories, setSelectedCategories] = useState([]);
    const [sortBy, setSortBy] = useState('latest');
    const [wishlist, setWishlist] = useState({});

    useEffect(() => {
        if (categoryParam) {
            setSelectedCategories([categoryParam]);
        }
    }, [categoryParam]);

    const toggleCategory = (catName) => {
        setSelectedCategories((prev) =>
            prev.includes(catName)
                ? prev.filter((c) => c !== catName)
                : [...prev, catName]
        );
    };

    const toggleWishlist = (id) => {
        setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const filteredProducts = PRODUCTS.filter((product) => {
        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);
        const matchesSearch =
            !searchQuery ||
            product.title.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    }).sort((a, b) => {
        if (sortBy === 'az') return a.title.localeCompare(b.title);
        if (sortBy === 'za') return b.title.localeCompare(a.title);
        return a.id - b.id;
    });

    const totalDisplayCount =
        selectedCategories.length === 0 && !searchQuery ? 78 : filteredProducts.length;

    return (
        <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
            <Navbar />

            {/* Top Page Banner */}
            <section className="relative w-full h-32 sm:h-40 bg-[#071c36] overflow-hidden">
                <img
                    src={bannerBg}
                    alt="Products"
                    className="w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071c36]/95 via-[#071c36]/80 to-transparent flex items-center">
                    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">
                            Products
                        </h1>
                    </div>
                </div>
            </section>

            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <Link to="/" className="hover:text-[#0b4da2] transition-colors">
                        Home
                    </Link>
                    <span>&rsaquo;</span>
                    <span className="text-gray-800 font-medium">Products</span>
                </nav>
            </div>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    {/* Left Sidebar: Filter Products */}
                    <aside className="w-full md:w-64 shrink-0 bg-white border border-gray-200 rounded-lg p-5 shadow-xs">
                        <h2 className="text-base font-bold text-[#0f172a] pb-3 border-b border-gray-200">
                            Filter Products
                        </h2>

                        <div className="pt-4">
                            <h3 className="text-sm font-semibold text-gray-700 mb-3">
                                Category
                            </h3>
                            <ul className="space-y-2.5">
                                {CATEGORY_FILTERS.map((cat) => {
                                    const checked = selectedCategories.includes(cat.name);
                                    return (
                                        <li key={cat.name}>
                                            <label className="flex items-center justify-between text-sm text-gray-700 cursor-pointer hover:text-[#0b4da2] transition-colors">
                                                <span className="flex items-center gap-2.5">
                                                    <input
                                                        type="checkbox"
                                                        checked={checked}
                                                        onChange={() => toggleCategory(cat.name)}
                                                        className="w-4 h-4 rounded border-gray-300 text-[#0b4da2] focus:ring-[#0b4da2] cursor-pointer"
                                                    />
                                                    <span>{cat.name}</span>
                                                </span>
                                                <span className="text-xs text-gray-400">
                                                    ({cat.count})
                                                </span>
                                            </label>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </aside>

                    {/* Right Product Grid */}
                    <div className="flex-1 w-full">
                        {/* Header Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                            <h2 className="text-lg font-bold text-[#0f172a]">
                                All Products{' '}
                                <span className="text-gray-500 font-semibold">
                                    ({totalDisplayCount})
                                </span>
                            </h2>

                            <div className="flex items-center gap-2">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    aria-label="Sort products"
                                    className="bg-white border border-gray-300 rounded-md px-3 py-1.5 text-sm text-gray-700 outline-none focus:border-[#0b4da2] cursor-pointer"
                                >
                                    <option value="latest">Sort by: Latest</option>
                                    <option value="az">Sort by: Name (A-Z)</option>
                                    <option value="za">Sort by: Name (Z-A)</option>
                                </select>
                            </div>
                        </div>

                        {/* Product Cards Grid */}
                        {filteredProducts.length === 0 ? (
                            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center text-gray-500">
                                No products found matching your selection.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {filteredProducts.map((product) => (
                                    <Link
                                        key={product.id}
                                        to={`/product/${product.id}`}
                                        className="group relative bg-white border border-gray-200 rounded-lg p-4 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col"
                                    >
                                        {/* Wishlist Heart */}
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleWishlist(product.id);
                                            }}
                                            aria-label="Add to wishlist"
                                            className="absolute top-3 right-3 z-10 p-1 rounded-full text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                viewBox="0 0 24 24"
                                                fill={wishlist[product.id] ? 'currentColor' : 'none'}
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                                                />
                                            </svg>
                                        </button>

                                        <div className="h-44 w-full flex items-center justify-center mb-3 overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="max-h-40 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </div>

                                        <h3 className="text-sm font-bold text-gray-900 text-center mt-auto group-hover:text-[#0b4da2] transition-colors">
                                            {product.title}
                                        </h3>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Shop;
