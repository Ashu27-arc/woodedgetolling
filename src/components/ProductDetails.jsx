import { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import bannerBg from '../assets/slider/slider.jpg';
import { PRODUCTS } from '../page/Shop';

const SPECS_ROWS = [
    { label: 'Capacity', value: '1.5 Liters' },
    { label: 'Voltage', value: '220 / 230 V' },
    { label: 'Power', value: '1200 W' },
    { label: 'Material', value: 'Stainless Steel' },
    { label: 'Application', value: 'Edge Banding Machine' },
];

function ProductDetails() {
    const { id } = useParams();
    const location = useLocation();
    const stateProduct = location.state?.product;
    const product = stateProduct || PRODUCTS.find((p) => String(p.id) === id) || PRODUCTS[0];

    const title = product.title;
    const mainImage = product.image;

    const thumbnails = [
        mainImage,
        ...PRODUCTS.filter((p) => p.image !== mainImage).slice(0, 2).map((p) => p.image),
    ];

    const [activeImage, setActiveImage] = useState(mainImage);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        setActiveImage(mainImage);
    }, [mainImage]);

    return (
        <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
            <Navbar />

            {/* Top Page Banner */}
            <section className="relative w-full h-32 sm:h-40 bg-[#071c36] overflow-hidden">
                <img
                    src={bannerBg}
                    alt="Product Details"
                    className="w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071c36]/95 via-[#071c36]/80 to-transparent flex items-center">
                    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">
                            Product Details
                        </h1>
                    </div>
                </div>
            </section>

            {/* Breadcrumb */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <Link to="/" className="hover:text-[#0b4da2] transition-colors">
                        Home
                    </Link>
                    <span>&rsaquo;</span>
                    <Link to="/shop" className="hover:text-[#0b4da2] transition-colors">
                        Products
                    </Link>
                    <span>&rsaquo;</span>
                    <span className="text-gray-800 font-medium">{title}</span>
                </nav>
            </div>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
                {/* 2-Column Product Section */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    {/* Left: Thumbnail Strip + Main Image */}
                    <div className="md:col-span-6 flex gap-3 sm:gap-4">
                        {/* Vertical Thumbnails */}
                        <div className="flex flex-col gap-3 shrink-0">
                            {thumbnails.map((thumb, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setActiveImage(thumb)}
                                    className={`w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg border p-1.5 flex items-center justify-center cursor-pointer transition-all ${
                                        activeImage === thumb
                                            ? 'border-[#0b4da2] ring-1 ring-[#0b4da2]'
                                            : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <img
                                        src={thumb}
                                        alt={`${title} thumbnail ${idx + 1}`}
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Main Image Card */}
                        <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 shadow-xs flex items-center justify-center min-h-[300px] sm:min-h-[340px]">
                            <img
                                src={activeImage}
                                alt={title}
                                className="max-h-64 sm:max-h-72 w-auto object-contain"
                            />
                        </div>
                    </div>

                    {/* Right: Product Info & Specs Table */}
                    <div className="md:col-span-6">
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
                            {title}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1 mb-5">
                            Code: <span className="font-medium text-gray-700">WE-GP-1500</span>
                        </p>

                        {/* Specs Table */}
                        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-5">
                            <table className="w-full text-sm">
                                <tbody className="divide-y divide-gray-200">
                                    {SPECS_ROWS.map((row, idx) => (
                                        <tr
                                            key={row.label}
                                            className={idx % 2 === 0 ? 'bg-[#f8fafc]' : 'bg-white'}
                                        >
                                            <td className="py-2.5 px-4 font-medium text-gray-600 w-2/5">
                                                {row.label}
                                            </td>
                                            <td className="py-2.5 px-4 font-semibold text-gray-900">
                                                {row.value}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Call Now Button */}
                        <a
                            href="tel:+919876543210"
                            className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold py-3 rounded-md shadow-sm flex items-center justify-center gap-2 transition-colors"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                            </svg>
                            <span>Call Now</span>
                        </a>
                    </div>
                </div>

                {/* Bottom Tabs: Description / Specifications / Compatibility */}
                <div className="mt-10">
                    <div className="flex border-b border-gray-200">
                        {[
                            { id: 'description', label: 'Description' },
                            { id: 'specifications', label: 'Specifications' },
                            { id: 'compatibility', label: 'Compatibility' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-5 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                                    activeTab === tab.id
                                        ? 'border-[#0b4da2] text-[#0f172a] bg-white rounded-t-md'
                                        : 'border-transparent text-gray-500 hover:text-gray-800'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white border border-t-0 border-gray-200 rounded-b-xl p-6 text-sm text-gray-600 leading-relaxed shadow-xs">
                        {activeTab === 'description' && (
                            <p>
                                High-performance {title.toLowerCase()} suitable for edge banding machines.
                                Ensures uniform heating, stable glue flow and longer service life.
                            </p>
                        )}
                        {activeTab === 'specifications' && (
                            <ul className="list-disc pl-5 space-y-1.5">
                                {SPECS_ROWS.map((row) => (
                                    <li key={row.label}>
                                        <span className="font-semibold text-gray-800">{row.label}:</span>{' '}
                                        {row.value}
                                    </li>
                                ))}
                            </ul>
                        )}
                        {activeTab === 'compatibility' && (
                            <p>
                                Compatible with standard industrial automatic and semi-automatic edge banding
                                machines. Contact our technical support team for exact model matching.
                            </p>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default ProductDetails;
