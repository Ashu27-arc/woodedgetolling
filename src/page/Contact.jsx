import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import bannerBg from '../assets/slider/slider.jpg';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
            <Navbar />

            {/* Top Page Banner */}
            <section className="relative w-full h-32 sm:h-40 bg-[#071c36] overflow-hidden">
                <img
                    src={bannerBg}
                    alt="Contact Us"
                    className="w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#071c36]/95 via-[#071c36]/80 to-transparent flex items-center">
                    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">
                            Contact Us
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
                    <span className="text-gray-800 font-medium">Contact</span>
                </nav>
            </div>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                    {/* Left Contact Info Card */}
                    <div className="md:col-span-5 bg-[#f1f5f9] border border-gray-200 rounded-xl p-6 sm:p-8 flex flex-col justify-center space-y-6">
                        {/* Our Location */}
                        <div className="flex items-start gap-4">
                            <svg
                                className="w-6 h-6 text-[#f97316] shrink-0 mt-0.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 21s-7-5.686-7-11a7 7 0 1114 0c0 5.314-7 11-7 11z"
                                />
                                <circle cx="12" cy="10" r="2.5" />
                            </svg>
                            <div>
                                <h2 className="text-sm font-bold text-[#0f172a]">Our Location</h2>
                                <p className="text-sm text-gray-600 mt-0.5">
                                    Ground Floor, Breja Sadan, near jkm tyre gali, near JKM Tyre, Badarpur, New Delhi, Delhi 110044
                                </p>
                            </div>
                        </div>

                        {/* Call Us */}
                        <div className="flex items-start gap-4">
                            <svg
                                className="w-6 h-6 text-[#f97316] shrink-0 mt-0.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                                />
                            </svg>
                            <div>
                                <h2 className="text-sm font-bold text-[#0f172a]">Call Us</h2>
                                <a
                                    href="tel:+919876543210"
                                    className="text-sm text-gray-600 hover:text-[#0b4da2] transition-colors mt-0.5 block"
                                >
                                    +91 9312328996
                                </a>
                            </div>
                        </div>

                        {/* Email Us */}
                        <div className="flex items-start gap-4">
                            <svg
                                className="w-6 h-6 text-[#f97316] shrink-0 mt-0.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M22 6l-10 7L2 6" />
                            </svg>
                            <div>
                                <h2 className="text-sm font-bold text-[#0f172a]">Email Us</h2>
                                <a
                                    href="mailto:sales@woodedgetooling.com"
                                    className="text-sm text-gray-600 hover:text-[#0b4da2] transition-colors mt-0.5 block break-all"
                                >
                                    spares@woodedgetooling.com
                                </a>
                            </div>
                        </div>

                        {/* Working Hours */}
                        <div className="flex items-start gap-4">
                            <svg
                                className="w-6 h-6 text-[#f97316] shrink-0 mt-0.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                            </svg>
                            <div>
                                <h2 className="text-sm font-bold text-[#0f172a]">Working Hours</h2>
                                <p className="text-sm text-gray-600 mt-0.5">
                                    7 Days a week from 09:30 am
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Form Card */}
                    <div className="md:col-span-7 bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-xs">
                        <h2 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-5">
                            Send Us a Message
                        </h2>

                        {submitted && (
                            <div className="mb-4 rounded-md bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
                                Thank you! Your message has been sent. We will get back to you shortly.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your Name *"
                                    className="w-full bg-[#f8fafc] border border-gray-200 rounded-md px-4 py-2.5 text-sm text-gray-800 placeholder-gray-500 outline-none focus:border-[#0b4da2] transition-colors"
                                />
                            </div>

                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your Email *"
                                    className="w-full bg-[#f8fafc] border border-gray-200 rounded-md px-4 py-2.5 text-sm text-gray-800 placeholder-gray-500 outline-none focus:border-[#0b4da2] transition-colors"
                                />
                            </div>

                            <div>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your Message *"
                                    className="w-full bg-[#f8fafc] border border-gray-200 rounded-md px-4 py-2.5 text-sm text-gray-800 placeholder-gray-500 outline-none focus:border-[#0b4da2] transition-colors resize-y"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold py-3 rounded-md shadow-sm transition-colors cursor-pointer"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Contact;
