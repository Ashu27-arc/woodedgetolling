import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import serviceImg from '../assets/service.png';
import bannerBg from '../assets/slider/slider.jpg';

function Service() {
    return (
        <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
            <Navbar />

            {/* Top Page Banner */}
            <section className="relative w-full h-32 sm:h-40 bg-[#071c36] overflow-hidden">
                <img
                    src={bannerBg}
                    alt="Support"
                    className="w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071c36]/95 via-[#071c36]/80 to-transparent flex items-center">
                    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">
                            Service
                        </h1>
                    </div>
                </div>
            </section>

            {/* Breadcrumb */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <Link to="/" className="hover:text-[#0b4da2] transition-colors">
                        Home
                    </Link>
                    <span>&rsaquo;</span>
                    <span className="text-gray-800 font-medium">Service</span>
                </nav>
            </div>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
                {/* 2-Column Content */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    {/* Left Illustration */}
                    <div className="flex justify-center">
                        <img
                            src={serviceImg}
                            alt="Machinery Maintenance Illustration"
                            className="w-full max-w-md h-auto object-contain"
                        />
                    </div>

                    {/* Right Text */}
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] leading-snug mb-4">
                            Top Maintenance Tips for Ensuring Longevity of Your Machinery
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            Proper maintenance of industrial tools ensures their longevity and optimal performance.
                            Regular cleaning, lubrication, and timely inspections can prevent wear and tear, while
                            prompt repairs address minor issues before they escalate. Ensure tools are stored in
                            appropriate conditions and follow manufacturer guidelines for usage and care. By adopting
                            preventive measures and staying consistent with maintenance schedules, businesses can
                            reduce downtime, enhance safety, and save on replacement costs. Investing in
                            professional services for complex repairs can further extend the lifespan of your
                            machinery.
                        </p>
                    </div>
                </div>

                {/* Employee CRM Button */}
                <div className="flex justify-center mt-10 mb-10">
                    <button
                        type="button"
                        className="bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-8 py-2.5 rounded-md shadow-sm transition-colors cursor-pointer"
                    >
                        Employee CRM
                    </button>
                </div>

                {/* Best Service Wood Edge Tooling */}
                <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#0f172a] mb-8">
                    Best Service Wood Edge Tooling
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#f1f5f9] border border-gray-200 rounded-xl p-6 shadow-xs">
                        <h3 className="text-lg font-bold text-[#0f172a] mb-2">
                            Preventive Maintenance
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Regular inspection and servicing of edge banding machinery to minimize unexpected
                            downtime and extend component life.
                        </p>
                    </div>

                    <div className="bg-[#f1f5f9] border border-gray-200 rounded-xl p-6 shadow-xs">
                        <h3 className="text-lg font-bold text-[#0f172a] mb-2">
                            Genuine Spare Parts
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            High-precision OEM quality spare parts including glue pots, heating elements,
                            scraper units, and cutter blades.
                        </p>
                    </div>

                    <div className="bg-[#f1f5f9] border border-gray-200 rounded-xl p-6 shadow-xs">
                        <h3 className="text-lg font-bold text-[#0f172a] mb-2">
                            Expert Technical Support
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Dedicated technical assistance for installation, calibration, and troubleshooting
                            your woodworking equipment.
                        </p>
                    </div>

                    <div className="bg-[#f1f5f9] border border-gray-200 rounded-xl p-6 shadow-xs">
                        <h3 className="text-lg font-bold text-[#0f172a] mb-2">
                            Pan India Service
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Fast dispatch and reliable support across India so your production line keeps
                            running smoothly.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Service;
