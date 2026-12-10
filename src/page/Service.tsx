import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import serviceImg from '../assets/service.png';

export default function Service() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans">
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Centered Page Heading */}
                <h1 className="text-center text-2xl sm:text-3xl font-normal text-gray-600 mb-12">
                    Service WoodEdgeTooling
                </h1>

                {/* 2-Column Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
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
                        <h2 className="text-2xl sm:text-3xl font-normal text-gray-700 leading-snug mb-4">
                            Top Maintenance Tips for Ensuring Longevity of Your Machinery
                        </h2>
                        <p className="text-sm text-gray-600 leading-relaxed">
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
                <div className="flex justify-center mt-14 mb-10">
                    <button
                        type="button"
                        className="bg-[#f6e6cf] hover:bg-[#efdab9] border border-[#e6cfa8] text-[#5c3d1e] text-sm font-semibold px-8 py-2.5 rounded shadow-sm transition-colors cursor-pointer"
                    >
                        Employee CRM
                    </button>
                </div>

                {/* Best Service Wood Edge Tooling */}
                <h2 className="text-center text-2xl sm:text-3xl font-normal text-gray-600 mb-12">
                    Best Service Wood Edge Tooling
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
                    <div>
                        <h3 className="text-2xl font-normal text-gray-700 mb-2">
                            Machine Repair Service
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Our expert team provides fast and reliable machine repair services to ensure minimal
                            downtime for your business.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-normal text-gray-700 mb-2">
                            New and Used Machine Sales and Purchase
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Buy or sell both new and refurbished machines with confidence. We offer expert
                            guidance and quality assurance for all your equipment needs.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-normal text-gray-700 mb-2">
                            Spare Parts
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            We offer high-quality spare parts to ensure optimal performance and longevity for
                            your equipment.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-normal text-gray-700 mb-2">
                            Market Research
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Gain valuable insights into market trends, customer behavior, and industry
                            developments with our expert market research services.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-normal text-gray-700 mb-2">
                            Refurbishing Machines and New/Old Machine Sales
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            We specialize in refurbishing old machines to restore peak performance and offer a
                            wide range of new and used machines for sale.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-normal text-gray-700 mb-2">
                            Project Planning
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Ensure the success of your projects with our expert project planning services. We
                            offer strategic guidance and tailored solutions for efficient execution.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
