import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import about from '../assets/woodabout.jpg';

export default function About() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans">
            <Navbar />
            <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    {/* Heading */}
                    <h1 className="text-3xl sm:text-4xl font-normal text-gray-600 mb-10">
                        About WoodEdgeTooling
                    </h1>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        {/* Left Image */}
                        <div className="w-full overflow-hidden">
                            <img
                                src={about}
                                alt="WoodEdgeTooling Services"
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* Right Text & Button */}
                        <div>
                            <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                At WoodEdgeTooling, we are passionate about crafting the finest woodworking tools for
                                artisans and professionals. Our commitment to quality, precision, and innovation ensures
                                that each tool meets the highest standards. Whether you&apos;re a seasoned craftsman or just
                                starting, our tools are designed to empower your creativity. Join us on a journey of
                                craftsmanship and discover why WoodEdgeTooling is trusted by professionals worldwide.
                                Join us on a journey of craftsmanship and discover why WoodEdgeTooling is trusted by
                                professionals worldwide.
                            </p>

                            <a
                                href="tel:9312328996"
                                className="inline-flex items-center gap-1.5 bg-[#5cb85c] hover:bg-[#4cae4c] text-white text-xs font-medium px-4 py-2 rounded transition-colors"
                            >
                                <svg
                                    className="w-3.5 h-3.5"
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
                </div>
            </section>
            <Footer />
        </div>
    );
}
