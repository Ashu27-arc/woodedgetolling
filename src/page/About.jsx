import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import about from '../assets/woodabout.jpg';
import bannerBg from '../assets/slider/slider.jpg';

function About() {
    return (
        <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
            <Navbar />

            {/* Top Page Banner */}
            <section className="relative w-full h-32 sm:h-40 bg-[#071c36] overflow-hidden">
                <img
                    src={bannerBg}
                    alt="About Us"
                    className="w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071c36]/95 via-[#071c36]/80 to-transparent flex items-center">
                    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">
                            About Us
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
                    <span className="text-gray-800 font-medium">About Us</span>
                </nav>
            </div>

            {/* Main Content */}
            <section className="w-full py-6 pb-14 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Left Image */}
                        <div className="w-full overflow-hidden rounded-lg shadow-sm border border-gray-200 bg-white">
                            <img
                                src={about}
                                alt="WoodEdgeTooling Services"
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* Right Text & Button */}
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] mb-4">
                                About WoodEdgeTooling
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                                At WoodEdgeTooling, we are passionate about crafting the finest woodworking tools for
                                artisans and professionals. Our commitment to quality, precision, and innovation ensures
                                that each tool meets the highest standards. Whether you&apos;re a seasoned craftsman or just
                                starting, our tools are designed to empower your creativity. Join us on a journey of
                                craftsmanship and discover why WoodEdgeTooling is trusted by professionals worldwide.
                            </p>

                            <a
                                href="tel:9312328996"
                                className="inline-flex items-center gap-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors shadow-sm"
                            >
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                                </svg>
                                Call Now
                            </a>
                        </div>
                    </div>

                    {/* 3-Card Feature Strip */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                        <div className="bg-white border border-gray-200 rounded-lg py-7 px-6 shadow-xs flex flex-col items-center justify-center text-center">
                            <svg
                                className="w-11 h-11 text-[#f97316] mb-3"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12l4 6-10 12L2 9l4-6z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20M12 21L8.5 9 10 3M12 21l3.5-12L14 3" />
                            </svg>
                            <h3 className="text-base font-bold text-[#0f172a]">Quality Parts</h3>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-lg py-7 px-6 shadow-xs flex flex-col items-center justify-center text-center">
                            <svg
                                className="w-11 h-11 text-[#f97316] mb-3"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                            </svg>
                            <h3 className="text-base font-bold text-[#0f172a]">Expert Team</h3>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-lg py-7 px-6 shadow-xs flex flex-col items-center justify-center text-center">
                            <svg
                                className="w-11 h-11 text-[#f97316] mb-3"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7l3 3-3 3M8 17l-3-3 3-3" />
                            </svg>
                            <h3 className="text-base font-bold text-[#0f172a]">Customer Focus</h3>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default About;
