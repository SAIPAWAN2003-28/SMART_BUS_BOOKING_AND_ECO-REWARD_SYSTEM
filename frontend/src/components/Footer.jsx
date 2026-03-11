import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-accent text-white pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-extrabold flex items-center">
                            <span className="text-primary mr-2">Bus</span>Track
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            India's leading bus booking platform, ensuring safe, comfortable, and sustainable travel for everyone.
                        </p>
                        <div className="flex space-x-4 pt-4">
                            {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                                <a key={social} href="#" className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition-colors">
                                    <span className="sr-only">{social}</span>
                                    <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Booking</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><Link to="/search" className="hover:text-primary transition-colors">Search Buses</Link></li>
                            <li><Link to="/offers" className="hover:text-primary transition-colors">Offers & Coupons</Link></li>
                            <li><Link to="/popular-routes" className="hover:text-primary transition-colors">Popular Routes</Link></li>
                            <li><Link to="/bus-operators" className="hover:text-primary transition-colors">Seat Selection</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Support</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><Link to="/report-issue" className="hover:text-primary transition-colors">Report an Issue</Link></li>
                            <li><Link to="/faq" className="hover:text-primary transition-colors">FAQs</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-start">
                                <svg className="w-5 h-5 text-primary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span>Engineering Block, University Campus, Delhi-110001</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <span>+91 1800-123-4567</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <span>support@bustrack.in</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
                    <p>© 2026 BusTrack Inc. Built for Engineering Final Year Project. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
