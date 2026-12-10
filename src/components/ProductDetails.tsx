import { Link, useLocation, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import detailsHeroBg from '../assets/details-hero_bg.jpg';
import { PRODUCTS } from '../page/Shop';

export default function ProductDetails() {
    const { id } = useParams();
    const location = useLocation();
    const stateProduct = (location.state as { product?: { id?: number; title: string; category: string; image: string } } | null)?.product;
    const product = stateProduct || PRODUCTS.find((p) => String(p.id) === id) || PRODUCTS[0];

    const title = product.title;
    const category = product.category;
    const image = product.image;

    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans">
            <Navbar />

            {/* Top Banner */}
            <div
                className="w-full bg-[#0ca8f6] bg-contain bg-no-repeat bg-center py-16 sm:py-20 px-4 text-center"
                style={{ backgroundImage: `url(${detailsHeroBg})` }}
            >
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-wide uppercase">
                    {title}
                </h1>
            </div>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
                {/* Breadcrumb */}
                <nav className="text-xs text-gray-500 mb-8 flex items-center gap-2">
                    <Link to="/" className="hover:text-[#0046a6] transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link to="/shop" className="hover:text-[#0046a6] transition-colors">
                        {category}
                    </Link>
                    <span>/</span>
                    <span className="text-gray-800 font-medium">{title}</span>
                </nav>

                {/* 3-Column Product Details */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left: Product Image */}
                    <div className="lg:col-span-5 relative bg-white p-4 flex items-center justify-center">
                        {/* <div className="absolute top-2 left-4 flex flex-col items-center pointer-events-none">
                            <span className="text-[10px] font-extrabold text-[#0b4da2] tracking-wide leading-none">
                                WOOD EDGE TOOLING
                            </span>
                            <span className="text-[7px] text-gray-400">
                                Your Valued Service Partner
                            </span>
                        </div> */}
                        <img
                            src={image}
                            alt={title}
                            className="w-full max-w-sm h-auto object-contain"
                        />
                    </div>

                    {/* Middle: Product Info */}
                    <div className="lg:col-span-4 space-y-4">
                        <h2 className="text-lg font-medium text-gray-800 uppercase">
                            {title}
                        </h2>

                        {/* Reviews & Brand */}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                            <div className="flex items-center text-amber-400">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg
                                        key={star}
                                        className="w-3.5 h-3.5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    >
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                ))}
                            </div>
                            <span>(04 Reviews)</span>
                            <span>Q&amp;A</span>
                            <span>By: Glue Pot</span>
                        </div>

                        {/* SKU & Stock */}
                        <div className="flex items-center justify-between text-xs text-gray-600 pt-1">
                            <span>Sku: 32</span>
                            <span>Stock: 30</span>
                        </div>

                        <p className="text-xs text-gray-500 pt-1">BS GLUE POT HEATER</p>

                        <div className="border-t border-gray-200 pt-4">
                            <p className="text-xs font-medium text-[#74b049] uppercase">
                                3-DAY SHIPPING
                            </p>
                            <p className="text-xs text-gray-500 uppercase mt-0.5">
                                FREE PICKUP TODAY
                            </p>
                        </div>
                    </div>

                    {/* Right: Price & Contact Now Box (No payment cards) */}
                    <div className="lg:col-span-3 bg-[#f7f7f7] p-6">
                        <div className="border-b border-gray-200 pb-4 mb-5">
                            <p className="text-xs text-gray-600 uppercase">TOTAL PRICE:</p>
                        </div>

                        <a
                            href="tel:9312328996"
                            className="w-full bg-[#5cb85c] hover:bg-[#4cae4c] text-white text-xs font-medium py-2.5 px-4 rounded flex items-center justify-center transition-colors"
                        >
                            Contact Now
                        </a>

                        {/* Social / Share Icons */}
                        <div className="flex items-center justify-center gap-4 mt-5 text-gray-400">
                            <a href="#twitter" aria-label="Twitter" className="hover:text-[#0046a6] transition-colors">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22 5.92a8.2 8.2 0 01-2.36.65 4.12 4.12 0 001.8-2.27 8.22 8.22 0 01-2.6 1 4.1 4.1 0 00-7 3.74 11.65 11.65 0 01-8.46-4.29 4.1 4.1 0 001.27 5.47 4.07 4.07 0 01-1.86-.51v.05a4.1 4.1 0 003.29 4.02 4.1 4.1 0 01-1.85.07 4.1 4.1 0 003.83 2.85A8.23 8.23 0 012 18.41a11.62 11.62 0 006.29 1.84c7.55 0 11.68-6.25 11.68-11.67l-.01-.53A8.35 8.35 0 0022 5.92z" />
                                </svg>
                            </a>
                            <a href="#facebook" aria-label="Facebook" className="hover:text-[#0046a6] transition-colors">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                                </svg>
                            </a>
                            <a href="#pinterest" aria-label="Pinterest" className="hover:text-[#0046a6] transition-colors">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2a10 10 0 00-3.64 19.31c-.05-.8-.1-2.03.02-2.9.11-.78.72-4.96.72-4.96s-.18-.37-.18-.92c0-.86.5-1.5 1.12-1.5.53 0 .78.4.78.87 0 .53-.34 1.33-.51 2.07-.15.62.31 1.12.92 1.12 1.1 0 1.95-1.16 1.95-2.84 0-1.48-1.07-2.52-2.6-2.52-1.77 0-2.81 1.33-2.81 2.7 0 .53.21 1.11.46 1.42.05.06.06.12.04.18l-.17.7c-.03.11-.09.14-.21.08-.78-.36-1.27-1.5-1.27-2.42 0-1.97 1.43-3.78 4.13-3.78 2.17 0 3.85 1.54 3.85 3.61 0 2.15-1.36 3.89-3.24 3.89-.63 0-1.23-.33-1.43-.72l-.39 1.49c-.14.55-.52 1.23-.78 1.65A10 10 0 1012 2z" />
                                </svg>
                            </a>
                            <a href="#share" aria-label="Share" className="hover:text-[#0046a6] transition-colors">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <circle cx="18" cy="5" r="3" />
                                    <circle cx="6" cy="12" r="3" />
                                    <circle cx="18" cy="19" r="3" />
                                    <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
                                </svg>
                            </a>
                            <a href="#instagram" aria-label="Instagram" className="hover:text-[#0046a6] transition-colors">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <rect x="2" y="2" width="20" height="20" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
