import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import slider1 from '../assets/slider/slider.jpg';
import slider2 from '../assets/slider/slider-2.jpg';
import slider3 from '../assets/slider/slider-3.jpg';
import slider4 from '../assets/slider/slider-4.jpg';
import video1 from '../assets/videos/video.mp4';
import video2 from '../assets/videos/video-1.mp4';
import product1 from '../assets/product/54.jpg';
import product2 from '../assets/product/55.jpg';
import product3 from '../assets/product/56.jpg';
import product4 from '../assets/product/57.jpg';
import product5 from '../assets/product/58.jpg';
import product6 from '../assets/product/59.jpg';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const SLIDES = [
    {
        id: 1,
        image: slider1,
        alt: 'Precision Spare Parts for Edge Banding Machines',
    },
    {
        id: 2,
        image: slider2,
        alt: 'Wood Edge Tooling Slide 2',
    },
    {
        id: 3,
        image: slider3,
        alt: 'Wood Edge Tooling Slide 3',
    },
    {
        id: 4,
        image: slider4,
        alt: 'Wood Edge Tooling Slide 4',
    },
];

const CATEGORIES = [
    { id: 1, title: 'Glue Pots', image: product1 },
    { id: 2, title: 'Heating Elements', image: product2 },
    { id: 3, title: 'Scraper Units', image: product3 },
    { id: 4, title: 'Buffing Units', image: product4 },
    { id: 5, title: 'Premilling Units', image: product5 },
    { id: 6, title: 'Cutter & Blades', image: product6 },
];

const FEATURED_PRODUCTS = [
    { id: 1, title: 'Glue Pot Assembly - 1.5 L', image: product1 },
    { id: 2, title: 'Cartridge Heating Element (Ø12 × 200mm)', image: product2 },
    { id: 3, title: 'Premilling Unit - Complete', image: product3 },
    { id: 4, title: 'Scraper Unit (Top & Bottom)', image: product4 },
    { id: 5, title: 'Buffing Wheel Assembly', image: product5 },
    { id: 6, title: 'Diamond Premilling Cutter', image: product6 },
];

function Home() {
    const [slideIndex, setSlideIndex] = useState(0);
    const [productIndex, setProductIndex] = useState(0);

    const maxProductIndex = FEATURED_PRODUCTS.length - 4;

    useEffect(() => {
        const timer = setInterval(() => {
            setSlideIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const productTimer = setInterval(() => {
            setProductIndex((prev) => (prev >= maxProductIndex ? 0 : prev + 1));
        }, 3000);
        return () => clearInterval(productTimer);
    }, [maxProductIndex]);

    const handlePrev = () => {
        setSlideIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setSlideIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
            <Navbar />

            {/* Hero Banner Carousel */}
            <section className="relative w-full overflow-hidden bg-[#0a2342]">
                <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${slideIndex * 100}%)` }}
                >
                    {SLIDES.map((slide) => (
                        <div key={slide.id} className="relative w-full shrink-0 h-64 sm:h-80 md:h-[400px]">
                            <img
                                src={slide.image}
                                alt={slide.alt}
                                className="w-full h-full object-cover"
                            />
                            {/* Dark Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#071c36]/90 via-[#071c36]/60 to-transparent flex items-center">
                                <div className="max-w-7xl mx-auto w-full px-12 sm:px-16">
                                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight max-w-xl">
                                        Precision Spare Parts for{' '}
                                        <span className="block text-[#f59e0b]">
                                            Edge Banding Machines
                                        </span>
                                    </h1>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Left Arrow */}
                <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-gray-800 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Right Arrow */}
                <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-gray-800 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Pagination Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                    {SLIDES.map((slide, idx) => (
                        <button
                            key={slide.id}
                            type="button"
                            onClick={() => setSlideIndex(idx)}
                            aria-label={`Go to slide ${idx + 1}`}
                            className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                                slideIndex === idx ? 'bg-[#f97316]' : 'bg-white/80 hover:bg-white'
                            }`}
                        />
                    ))}
                </div>
            </section>

            {/* 4-Item Trust / Feature Strip */}
            <section className="bg-white border-b border-gray-200 shadow-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                        <div className="flex items-center justify-center gap-3 py-4 px-3">
                            <svg className="w-7 h-7 text-[#0b4da2] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <circle cx="12" cy="12" r="3" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
                            </svg>
                            <span className="text-sm font-semibold text-gray-800">OEM Quality Parts</span>
                        </div>

                        <div className="flex items-center justify-center gap-3 py-4 px-3">
                            <svg className="w-7 h-7 text-[#0b4da2] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                            </svg>
                            <span className="text-sm font-semibold text-gray-800">Longer Service Life</span>
                        </div>

                        <div className="flex items-center justify-center gap-3 py-4 px-3">
                            <svg className="w-7 h-7 text-[#0b4da2] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" />
                                <circle cx="5.5" cy="18.5" r="2.5" />
                                <circle cx="18.5" cy="18.5" r="2.5" />
                            </svg>
                            <span className="text-sm font-semibold text-gray-800">Pan India Delivery</span>
                        </div>

                        <div className="flex items-center justify-center gap-3 py-4 px-3">
                            <svg className="w-7 h-7 text-[#0b4da2] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0118 0v6" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
                            </svg>
                            <span className="text-sm font-semibold text-gray-800">Technical Support</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Shop by Category */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                        <span className="w-1.5 h-6 bg-[#f97316] rounded-sm" />
                        <h2 className="text-xl sm:text-2xl font-bold text-[#0f172a]">
                            Shop by Category
                        </h2>
                    </div>
                    <Link
                        to="/shop?view=categories"
                        className="text-sm font-semibold text-[#f97316] hover:text-[#ea580c] flex items-center gap-1 transition-colors"
                    >
                        <span>View All Categories</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {CATEGORIES.map((cat) => (
                        <Link
                            key={cat.id}
                            to={`/shop?category=${encodeURIComponent(cat.title)}`}
                            className="group bg-white border border-gray-200 rounded-lg p-4 shadow-xs hover:shadow-md hover:border-[#0b4da2]/40 transition-all duration-200 flex flex-col items-center text-center"
                        >
                            <div className="h-28 w-full flex items-center justify-center mb-3 overflow-hidden">
                                <img
                                    src={cat.image}
                                    alt={cat.title}
                                    className="max-h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#0b4da2] transition-colors">
                                {cat.title}
                            </h3>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                        <span className="w-1.5 h-6 bg-[#f97316] rounded-sm" />
                        <h2 className="text-xl sm:text-2xl font-bold text-[#0f172a]">
                            Featured Products
                        </h2>
                    </div>
                    <Link
                        to="/shop"
                        className="text-sm font-semibold text-[#f97316] hover:text-[#ea580c] flex items-center gap-1 transition-colors"
                    >
                        <span>View All Products</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="relative flex items-center">
                    {/* Left Arrow */}
                    <button
                        type="button"
                        onClick={() => setProductIndex((prev) => (prev <= 0 ? maxProductIndex : prev - 1))}
                        aria-label="Previous featured products"
                        className="hidden sm:flex absolute -left-4 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-gray-700 hover:text-[#0b4da2] cursor-pointer transition-colors"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Product Track */}
                    <div className="w-full overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${productIndex * 25}%)` }}
                        >
                            {FEATURED_PRODUCTS.map((product) => (
                                <div
                                    key={product.id}
                                    className="w-1/2 lg:w-1/4 shrink-0 px-2"
                                >
                                    <Link
                                        to={`/product/${product.id}`}
                                        className="group relative bg-white border border-gray-200 rounded-lg p-4 shadow-xs hover:shadow-md transition-all duration-200 h-full flex flex-col"
                                    >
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
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        type="button"
                        onClick={() => setProductIndex((prev) => (prev >= maxProductIndex ? 0 : prev + 1))}
                        aria-label="Next featured products"
                        className="hidden sm:flex absolute -right-4 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-gray-700 hover:text-[#0b4da2] cursor-pointer transition-colors"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </section>

            {/* Manual Curved Edge Banding Video Section */}
            <section className="w-full pb-16">
                <h2 className="text-center text-base sm:text-lg font-normal text-gray-600 mb-6">
                    Manual Curved Edge Banding
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-2">
                    {/* Left Video */}
                    <div className="w-full overflow-hidden rounded-xl bg-black">
                        <video
                            src={video1}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-auto object-contain"
                        />
                    </div>

                    {/* Right Video */}
                    <div className="w-full overflow-hidden rounded-xl bg-black">
                        <video
                            src={video2}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Home;
