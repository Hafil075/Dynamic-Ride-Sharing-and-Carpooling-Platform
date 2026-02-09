import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Heart, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-main text-muted py-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-primary p-2 rounded-xl">
                                <Car className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-display font-bold text-white tracking-tight">
                                Ride<span className="text-secondary">Share</span>
                            </span>
                        </Link>
                        <p className="text-muted leading-relaxed">
                            Connecting commuters for a greener, more affordable, and social travel experience.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link to="/press" className="hover:text-primary transition-colors">Press</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li><Link to="/find-ride" className="hover:text-primary transition-colors">Find a Ride</Link></li>
                            <li><Link to="/offer-ride" className="hover:text-primary transition-colors">Offer a Ride</Link></li>
                            <li><Link to="/safety" className="hover:text-primary transition-colors">Safety</Link></li>
                            <li><Link to="/help" className="hover:text-primary transition-colors">Help Center</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                </div>

                <div className="pt-8 border-t border-muted/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
                    <p>© 2026 RideShare Inc. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart className="w-4 h-4 text-danger fill-current" /> for the community by Hafil{"<3"}.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
