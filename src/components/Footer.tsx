import React, { useState } from 'react';

export default function Footer() {
    const [email, setEmail] = useState('');

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        setEmail('');
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative bg-[#f8f8f8] text-gray-600 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">
                    {/* Left Column: Got Questions & Signup */}
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            {/* Headset Icon */}
                            <svg
                                className="w-10 h-10 text-gray-400 shrink-0 mt-1"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                            >
                                <path d="M4 13v-1a8 8 0 0116 0v1" strokeLinecap="round" />
                                <rect x="2" y="12" width="3" height="6" rx="1.5" />
                                <rect x="19" y="12" width="3" height="6" rx="1.5" />
                                <path d="M19 18v1a3 3 0 01-3 3h-3" strokeLinecap="round" />
                            </svg>
                            <div>
                                <p className="text-base text-gray-700 font-medium">Got Questions ?</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <svg
                                        className="w-4 h-4 text-gray-500"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M2 6a2 2 0 012-2h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm2 0l8 5 8-5H4zm16 12V8.2l-8 5-8-5V18h16z" />
                                    </svg>
                                    <a
                                        href="tel:9312328996"
                                        className="text-2xl font-serif text-gray-600 hover:text-[#0046a6] transition-colors"
                                    >
                                        9312328996
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-base font-bold text-gray-800 mb-3">Signup</h4>
                            <form
                                onSubmit={handleSignup}
                                className="flex items-center max-w-sm bg-white border border-gray-200 rounded-full overflow-hidden"
                            >
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email here..."
                                    required
                                    className="flex-1 px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
                                />
                                <button
                                    type="submit"
                                    className="bg-[#0046a6] hover:bg-[#003b8e] text-white text-sm font-semibold px-6 py-2.5 rounded-r-full transition-colors cursor-pointer"
                                >
                                    SIGN UP
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Middle Column: Useful Links */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-4">Useful Links</h4>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-gray-600">
                            <a href="#about" className="hover:text-[#0046a6] transition-colors">
                                About Us
                            </a>
                            <a href="#who-we-are" className="hover:text-[#0046a6] transition-colors">
                                Who We Are
                            </a>
                            <a href="#shop" className="hover:text-[#0046a6] transition-colors">
                                About Our Shop
                            </a>
                            <a href="#services" className="hover:text-[#0046a6] transition-colors">
                                Our Services
                            </a>
                            <a href="#delivery" className="hover:text-[#0046a6] transition-colors">
                                Delivery infomation
                            </a>
                            <a href="#contact" className="hover:text-[#0046a6] transition-colors">
                                Contacts Us
                            </a>
                            <a href="#privacy" className="hover:text-[#0046a6] transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#testimonials" className="hover:text-[#0046a6] transition-colors">
                                Testimonials
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Content Us */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-4">Content Us</h4>
                        <ul className="space-y-2.5 text-sm text-gray-600">
                            <li className="flex items-start gap-2.5">
                                <svg
                                    className="w-4 h-4 text-gray-500 shrink-0 mt-0.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" />
                                    <circle cx="12" cy="10" r="2.5" />
                                </svg>
                                <span>
                                    Ground Floor, Breja Sadan, near jkm tyre gali, near JKM Tyre, Badarpur, New Delhi, Delhi 110044
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <svg
                                    className="w-4 h-4 text-gray-500 shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <rect x="6" y="2" width="12" height="20" rx="2" />
                                    <circle cx="12" cy="18" r="1" fill="currentColor" />
                                </svg>
                                <a href="tel:9312328996" className="hover:text-[#0046a6] transition-colors">
                                    Phone: 9312328996
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <svg
                                    className="w-4 h-4 text-gray-500 shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <path d="M3 7l9 6 9-6" />
                                </svg>
                                <a
                                    href="mailto:spares@woodedgetooling.com"
                                    className="hover:text-[#0046a6] transition-colors"
                                >
                                    Email: spares@woodedgetooling.com
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <svg
                                    className="w-4 h-4 text-gray-500 shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3 2" strokeLinecap="round" />
                                </svg>
                                <span>Hours: 7 Days a week from 09:30 am</span>
                            </li>
                        </ul>

                        {/* Social Icons */}
                        <div className="flex items-center gap-4 mt-4 text-gray-600">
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
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright Bar (no payment cards) */}
                <div className="border-t border-gray-200 pt-5 flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Copyright &copy; wood edge tooling 2025. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Scroll to Top Button */}
            <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="absolute right-6 bottom-6 w-9 h-9 rounded-full border border-gray-700 text-gray-700 bg-white hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
            >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                </svg>
            </button>
        </footer>
    );
}
