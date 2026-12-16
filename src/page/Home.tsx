import { useState, useEffect } from 'react';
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
        alt: 'Wood Edge Tooling Slide 1',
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

export default function Home() {
    const [slideIndex, setSlideIndex] = useState(0);
    const [productIndex, setProductIndex] = useState(0);

    const BEST_PRODUCTS = [
        { id: 1, title: 'BS GLUE POT HEATER', category: 'Glue Pot', image: product1, featured: false },
        { id: 2, title: 'BS GLUE POT HEATER', category: 'Glue Pot', image: product2, featured: false },
        { id: 3, title: 'BS GLUE POT HEATER', category: 'Glue Pot', image: product3, featured: false },
        { id: 4, title: 'BS GLUE POT HEATER', category: 'Glue Pot', image: product4, featured: false },
        { id: 5, title: 'BS GLUE POT HEATER', category: 'Glue Pot', image: product5, featured: false },
        { id: 6, title: 'BS GLUE POT HEATER', category: 'Glue Pot', image: product6, featured: false },
    ];

    const maxProductIndex = BEST_PRODUCTS.length - 4;

    useEffect(() => {
        const timer = setInterval(() => {
            setSlideIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
        }, 3500);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const productTimer = setInterval(() => {
            if (window.innerWidth >= 768) {
                setProductIndex((prev) => (prev >= maxProductIndex ? 0 : prev + 1));
            }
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
        <div className="min-h-screen bg-white text-gray-800 font-sans">
            <Navbar />

            {/* Hero Product Showcase Carousel */}
            <section className="relative w-full py-4">
                {/* Left Arrow */}
                <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-[#74b049] text-[#74b049] flex items-center justify-center transition-colors cursor-pointer"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Slider Image Track */}
                <div className="w-full overflow-hidden">
                    <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${slideIndex * 100}%)` }}
                    >
                        {SLIDES.map((slide) => (
                            <div key={slide.id} className="w-full shrink-0">
                                <img
                                    src={slide.image}
                                    alt={slide.alt}
                                    className="w-full h-auto max-h-[450px] object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Arrow */}
                <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-[#74b049] text-[#74b049] flex items-center justify-center transition-colors cursor-pointer"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </section>

            {/* Bottom Brand Heading */}
            <section className="relative max-w-5xl mx-auto px-4 pt-6 pb-8 text-center overflow-hidden animate-fade-in-up">
                <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-x-2 top-1/2 -translate-y-1/2 text-[43px] sm:text-9xl font-bold text-gray-100 tracking-wide whitespace-nowrap"
                >
                    100% Trustable
                </span>
                <h1 className="relative text-3xl sm:text-5xl md:text-8xl font-serif italic text-[#74b049] tracking-wide whitespace-nowrap">
                    Wood Edge Tooling
                </h1>
            </section>

            {/* 3-Step Trust / Feature Strip */}
            <section className="max-w-7xl mx-auto px-4 pb-10 animate-fade-in-up">
                <div className="border border-gray-200 bg-white grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                    {/* Step 1 */}
                    <div className="flex flex-col items-center justify-center py-10 px-6 text-center transition-transform duration-300 hover:-translate-y-1">
                        <div className="flex items-center gap-4 mb-3">
                            <span className="w-10 h-10 rounded-full bg-[#0046a6] text-white text-base font-bold flex items-center justify-center">
                                1
                            </span>
                            <svg className="w-12 h-12 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20 7h-3V4a1 1 0 00-1-1H8a1 1 0 00-1 1v3H4a1 1 0 00-1 1v11a2 2 0 002 2h14a2 2 0 002-2V8a1 1 0 00-1-1zM9 5h6v2H9V5zm6 10h-2v2h-2v-2H9v-2h2v-2h2v2h2v2z" />
                            </svg>
                        </div>
                        <p className="text-base font-bold tracking-wide text-gray-800 uppercase">
                            FULL STAMPED PRODUCT
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center justify-center py-10 px-6 text-center transition-transform duration-300 hover:-translate-y-1">
                        <div className="flex items-center gap-4 mb-3">
                            <span className="w-10 h-10 rounded-full bg-[#0046a6] text-white text-base font-bold flex items-center justify-center">
                                2
                            </span>
                            <svg className="w-12 h-12 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <rect x="3" y="4" width="18" height="17" rx="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                                <path d="M9 15l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <p className="text-base font-bold tracking-wide text-gray-800 uppercase">
                            PLACE AND DELIVERY ON TIME
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center justify-center py-10 px-6 text-center transition-transform duration-300 hover:-translate-y-1">
                        <div className="flex items-center gap-4 mb-3">
                            <span className="w-10 h-10 rounded-full bg-[#0046a6] text-white text-base font-bold flex items-center justify-center">
                                3
                            </span>
                            <svg className="w-14 h-12 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3 4h12v11H3V4zm13 4h3.5l2.5 3.5V15h-6V8zM6.5 19a2 2 0 110-4 2 2 0 010 4zm11 0a2 2 0 110-4 2 2 0 010 4z" />
                            </svg>
                        </div>
                        <p className="text-base font-bold tracking-wide text-gray-800 uppercase">
                            SHIPPING IN THE INDIA
                        </p>
                    </div>
                </div>
            </section>

            {/* Best Products Section */}
            <section className="max-w-7xl mx-auto px-4 pb-16">
                <div className="text-center mb-4">
                    <p className="text-md font-serif italic text-gray-500">
                        All the best item for Your Machine
                    </p>
                    <h2 className="text-3xl font-bold text-gray-900 mt-0.5">Best Products</h2>
                </div>

                <p className="text-md text-gray-600 mb-3 pl-2 sm:pl-8">Glue Pot</p>

                <div className="relative flex items-center">
                    {/* Left Arrow */}
                    <button
                        type="button"
                        onClick={() => setProductIndex((prev) => (prev <= 0 ? maxProductIndex : prev - 1))}
                        aria-label="Previous products"
                        className="hidden sm:flex w-8 h-8 items-center justify-center text-[#74b049] shrink-0 cursor-pointer"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Auto-Sliding Product Row */}
                    <div className="flex-1 overflow-hidden">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${productIndex * 25}%)` }}
                        >
                            {BEST_PRODUCTS.map((product) => (
                                <div
                                    key={product.id}
                                    className="w-1/2 lg:w-1/4 shrink-0 px-1.5 sm:px-2"
                                >
                                    <div
                                        className={`group bg-white p-2 sm:p-3 transition-all duration-300 hover:-translate-y-1 ${product.featured
                                            ? 'border border-gray-200 shadow-sm'
                                            : 'border border-transparent hover:border-gray-200 hover:shadow-md'
                                            }`}
                                    >
                                        <div className="relative h-80 sm:h-72 bg-white flex items-center justify-center overflow-hidden">
                                            {/* Product Image */}
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="w-full max-h-76 sm:max-h-64 object-contain transition-transform duration-300 group-hover:scale-105"
                                            />

                                            {/* Zoom Icon */}
                                            <span
                                                className={`absolute bottom-2 right-2 text-gray-600 transition-opacity ${product.featured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                                    }`}
                                            >
                                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                    <circle cx="11" cy="11" r="7" />
                                                    <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
                                                </svg>
                                            </span>
                                        </div>

                                        <div className="text-center pt-4 pb-2">
                                            <p className="text-xs text-gray-500">{product.category}</p>
                                            <h3 className="text-sm font-semibold text-gray-800 uppercase mt-1">
                                                {product.title}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        type="button"
                        onClick={() => setProductIndex((prev) => (prev >= maxProductIndex ? 0 : prev + 1))}
                        aria-label="Next products"
                        className="hidden sm:flex w-8 h-8 items-center justify-center text-[#74b049] shrink-0 cursor-pointer"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
                <p className="text-md text-gray-600 mb-3 pl-2 sm:pl-8">Corner Rounding Unit</p>
                <p className="text-md text-gray-600 mb-3 pl-2 sm:pl-8">Edge Scraper Unit</p>
                <p className="text-md text-gray-600 mb-3 pl-2 sm:pl-8">Glue Scraper Unit</p>
                <p className="text-md text-gray-600 mb-3 pl-2 sm:pl-8">Buffing Unit</p>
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
