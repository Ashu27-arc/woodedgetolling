import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans">
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Page Heading */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl font-normal text-gray-700">
                        Contact Us
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        Have a question about machinery spare parts or services? Reach out to us.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Left: Contact Information */}
                    <div className="lg:col-span-2 bg-[#f8f9fa] border border-gray-200 rounded-lg p-8 flex flex-col justify-between">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800 mb-6">
                                Get in Touch
                            </h2>

                            <div className="space-y-6 text-sm text-gray-600">
                                <div className="flex items-start gap-3.5">
                                    <span className="w-9 h-9 rounded-full bg-[#0046a6] text-white flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                            <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" />
                                            <circle cx="12" cy="10" r="2.5" />
                                        </svg>
                                    </span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Address</p>
                                        <p className="mt-1 leading-relaxed">
                                            Ground Floor, Breja Sadan, near jkm tyre gali, near JKM Tyre, Badarpur, New Delhi, Delhi 110044
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="w-9 h-9 rounded-full bg-[#74b049] text-white flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                                        </svg>
                                    </span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Phone</p>
                                        <a href="tel:9312328996" className="mt-1 block hover:text-[#0046a6] transition-colors">
                                            +91 9312328996
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="w-9 h-9 rounded-full bg-[#0046a6] text-white flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                            <rect x="3" y="5" width="18" height="14" rx="2" />
                                            <path d="M3 7l9 6 9-6" />
                                        </svg>
                                    </span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Email</p>
                                        <a href="mailto:spares@woodedgetooling.com" className="mt-1 block hover:text-[#0046a6] transition-colors">
                                            spares@woodedgetooling.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="w-9 h-9 rounded-full bg-[#74b049] text-white flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                            <circle cx="12" cy="12" r="9" />
                                            <path d="M12 7v5l3 2" strokeLinecap="round" />
                                        </svg>
                                    </span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Working Hours</p>
                                        <p className="mt-1">Mon - Sat: 9:30AM - 6:00PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="lg:col-span-3 bg-white border border-gray-200 rounded-lg p-8">
                        <h2 className="text-xl font-semibold text-gray-800 mb-6">
                            Send Us a Message
                        </h2>

                        {submitted && (
                            <div className="mb-6 p-4 rounded border border-[#74b049] bg-[#f4faef] text-sm text-[#4a7c28]">
                                Thank you for contacting Wood Edge Tooling. We will get back to you shortly.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your name"
                                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#0046a6] transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your email"
                                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#0046a6] transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#0046a6] transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="Product or service inquiry"
                                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#0046a6] transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                    Message *
                                </label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Write your message here..."
                                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#0046a6] transition-colors resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="bg-[#0046a6] hover:bg-[#003b8e] text-white text-sm font-medium px-7 py-2.5 rounded transition-colors cursor-pointer"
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
