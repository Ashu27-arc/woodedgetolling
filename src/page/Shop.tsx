import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import product1 from '../assets/product/54.jpg';
import product2 from '../assets/product/55.jpg';
import product3 from '../assets/product/56.jpg';
import product4 from '../assets/product/57.jpg';
import product5 from '../assets/product/58.jpg';
import product6 from '../assets/product/59.jpg';

export const PRODUCTS = [
    {
        id: 1,
        category: 'Glue Pot',
        title: 'BS GLUE POT HEATER',
        subtitle: 'Free Pickup Today',
        image: product1,
    },
    {
        id: 2,
        category: 'Glue Pot',
        title: 'BS GLUE POT HEATER',
        subtitle: 'Free Pickup Today',
        image: product2,
    },
    {
        id: 3,
        category: 'Glue Pot',
        title: 'BS GLUE POT HEATER',
        subtitle: 'Free Pickup Today',
        image: product3,
    },
    {
        id: 4,
        category: 'Glue Pot',
        title: 'BS GLUE POT HEATER',
        subtitle: 'Free Pickup Today',
        image: product4,
    },
    {
        id: 5,
        category: 'Glue Pot',
        title: 'BS GLUE POT HEATER',
        subtitle: 'Free Pickup Today',
        image: product5,
    },
    {
        id: 6,
        category: 'Glue Pot',
        title: 'Glup pot coupling',
        subtitle: 'Free Pickup Today',
        image: product6,
    },
];

export default function Shop() {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search')?.trim().toLowerCase() || '';
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 3;

    const filteredProducts = searchQuery
        ? PRODUCTS.filter(
              (p) =>
                  p.title.toLowerCase().includes(searchQuery) ||
                  p.category.toLowerCase().includes(searchQuery) ||
                  p.subtitle.toLowerCase().includes(searchQuery)
          )
        : PRODUCTS;

    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {searchQuery && (
                    <div className="mb-6 flex items-center justify-between text-sm text-gray-600">
                        <p>
                            Showing results for <strong className="text-gray-900">&quot;{searchParams.get('search')}&quot;</strong> ({filteredProducts.length})
                        </p>
                        <Link to="/shop" className="text-[#0046a6] hover:underline">
                            Clear search
                        </Link>
                    </div>
                )}

                {filteredProducts.length === 0 ? (
                    <div className="text-center py-16 text-gray-500">
                        <p className="text-base">No products found.</p>
                        <Link to="/shop" className="inline-block mt-3 text-sm text-[#0046a6] hover:underline">
                            View all products
                        </Link>
                    </div>
                ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            state={{ product }}
                            className="block bg-white p-4 border border-transparent hover:border-gray-200 hover:shadow-sm transition-all"
                        >
                            {/* Image Area */}
                            <div className="relative h-64 bg-white flex items-center justify-center overflow-hidden">
                                {/* Top-Left Watermark */}
                                {/* <div className="absolute top-2 left-2 flex flex-col items-center pointer-events-none">
                                    <span className="text-[7px] font-extrabold text-[#0b4da2] tracking-wide leading-none">
                                        WOOD EDGE TOOLING
                                    </span>
                                    <span className="text-[5px] text-gray-400">
                                        Your Valued Service Partner
                                    </span>
                                </div> */}

                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="max-h-56 w-auto object-contain"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="text-center pt-4 pb-2">
                                <p className="text-xs text-gray-400">{product.category}</p>
                                <h3 className="text-sm font-medium text-gray-800 mt-1">
                                    {product.title}
                                </h3>
                                <p className="text-xs text-gray-500 mt-2">{product.subtitle}</p>
                            </div>
                        </Link>
                    ))}
                </div>
                )}

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-12">
                    <button
                        type="button"
                        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1.5 text-sm border border-gray-200 rounded text-gray-600 hover:border-[#0046a6] hover:text-[#0046a6] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                    >
                        Prev
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            type="button"
                            onClick={() => setCurrentPage(page)}
                            className={`w-9 h-9 text-sm rounded border transition-colors cursor-pointer ${currentPage === page
                                ? 'bg-[#0046a6] text-white border-[#0046a6] font-medium'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-[#0046a6] hover:text-[#0046a6]'
                                }`}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        type="button"
                        onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1.5 text-sm border border-gray-200 rounded text-gray-600 hover:border-[#0046a6] hover:text-[#0046a6] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                    >
                        Next
                    </button>
                </div>
            </main>

            <Footer />
        </div>
    );
}
