import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const QUICK_LINKS = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Shop', to: '/shop' },
    { label: 'Services', to: '/service' },
    { label: 'Contact Us', to: '/contact' },
];

const CATEGORIES = [
    'Glue Pots',
    'Heating Elements',
    'Scraper Units',
    'Buffing Units',
    'Premilling Units',
    'Cutter & Blades',
];

function Footer() {
    return (
        <footer className="relative bg-[#082444] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-white/15 pb-8">
                    {/* Column 1: Brand */}
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:pr-6">
                        <img
                            src={logo}
                            alt="Wood Edge Tooling Pvt. Ltd."
                            className="h-12 w-auto object-contain invert hue-rotate-180 mix-blend-screen mb-2"
                        />
                        {/* <h3 className="text-sm font-bold tracking-wide uppercase text-white leading-snug">
                            WOOD EDGE TOOLING
                            <span className="block">PVT. LTD.</span>
                        </h3> */}
                        <p className="text-xs text-gray-300 mt-1">
                            Your Valued Service Partner
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="lg:px-8">
                        <h4 className="text-sm font-bold text-white mb-3">Quick Links</h4>
                        <ul className="space-y-1.5 text-sm text-gray-200">
                            {QUICK_LINKS.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.to}
                                        className="hover:text-[#f59e0b] transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Our Categories */}
                    <div className="lg:px-8">
                        <h4 className="text-sm font-bold text-white mb-3">Our Categories</h4>
                        <ul className="space-y-1.5 text-sm text-gray-200">
                            {CATEGORIES.map((cat) => (
                                <li key={cat}>
                                    <Link
                                        to={`/shop?category=${encodeURIComponent(cat)}`}
                                        className="hover:text-[#f59e0b] transition-colors"
                                    >
                                        {cat}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Us */}
                    <div className="lg:px-8">
                        <h4 className="text-sm font-bold text-white mb-3">Contact Us</h4>
                        <ul className="space-y-2.5 text-sm text-gray-200">
                            <li className="flex items-start gap-2.5">
                                <svg
                                    className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                                </svg>
                                <span>Ground Floor, Breja Sadan, near jkm tyre gali, near JKM Tyre, Badarpur, New Delhi, Delhi 110044</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <svg
                                    className="w-4 h-4 text-[#f59e0b] shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                                </svg>
                                <a href="tel:+919876543210" className="hover:text-[#f59e0b] transition-colors">
                                    +91 9312328996
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <svg
                                    className="w-4 h-4 text-[#f59e0b] shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                                <a
                                    href="mailto:sales@woodedgetooling.com"
                                    className="hover:text-[#f59e0b] transition-colors break-all"
                                >
                                    spares@woodedgetooling.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 5: Follow Us */}
                    <div className="lg:pl-8">
                        <h4 className="text-sm font-bold text-white mb-3">Follow Us</h4>
                        <div className="flex items-center gap-2.5">
                            {/* LinkedIn */}
                            <a
                                href="#linkedin"
                                aria-label="LinkedIn"
                                className="w-8 h-8 rounded-md bg-[#0a66c2] hover:opacity-90 flex items-center justify-center text-white transition-opacity"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                </svg>
                            </a>

                            {/* YouTube */}
                            <a
                                href="#youtube"
                                aria-label="YouTube"
                                className="w-8 h-8 rounded-md bg-[#ff0000] hover:opacity-90 flex items-center justify-center text-white transition-opacity"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>

                            {/* Instagram */}
                            <a
                                href="#instagram"
                                aria-label="Instagram"
                                className="w-8 h-8 rounded-md bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 flex items-center justify-center text-white transition-opacity"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                </svg>
                            </a>

                            {/* Facebook */}
                            <a
                                href="#facebook"
                                aria-label="Facebook"
                                className="w-8 h-8 rounded-md bg-[#1877f2] hover:opacity-90 flex items-center justify-center text-white transition-opacity"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright Bar */}
                <div className="border-t border-white/20 pt-5 text-center">
                    <p className="text-xs text-gray-300">
                        © 2026 Wood Edge Tooling Pvt. Ltd. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
