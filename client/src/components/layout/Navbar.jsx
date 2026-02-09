import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Car, User } from 'lucide-react';
import Button from '../common/Button';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isAuthPage = ['/login', '/register'].includes(location.pathname);

    if (isAuthPage) return null;

    return (
        <nav className="fixed w-full z-50 top-0 start-0 border-b border-muted/10 bg-surface/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-primary p-2 rounded-xl group-hover:opacity-90 transition-opacity">
                            <Car className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-display font-bold text-main tracking-tight">
                            Ride<span className="text-primary">Share</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/find-ride">Find a Ride</NavLink>
                        <NavLink to="/offer-ride">Offer a Ride</NavLink>
                        <Link
                            to="/"
                            className="text-sm font-medium text-muted hover:text-primary transition-colors cursor-pointer"
                            onClick={(e) => {
                                if (location.pathname === '/' || location.pathname === '') {
                                    e.preventDefault();
                                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                        >
                            How it Works
                        </Link>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link to="/login">
                            <Button variant="ghost">Log in</Button>
                        </Link>
                        <Link to="/register">
                            <Button>Sign up</Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-muted hover:text-primary transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-surface border-b border-muted/10 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
                            <MobileNavLink to="/find-ride" onClick={() => setIsOpen(false)}>Find a Ride</MobileNavLink>
                            <MobileNavLink to="/offer-ride" onClick={() => setIsOpen(false)}>Offer a Ride</MobileNavLink>
                            <MobileScrollLink to="/" onClick={() => setIsOpen(false)}>How it Works</MobileScrollLink>
                            <div className="pt-4 flex flex-col gap-3">
                                <Link to="/login" onClick={() => setIsOpen(false)}>
                                    <Button variant="outline" className="w-full justify-center">Log in</Button>
                                </Link>
                                <Link to="/register" onClick={() => setIsOpen(false)}>
                                    <Button className="w-full justify-center">Sign up</Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const NavLink = ({ to, children }) => (
    <Link
        to={to}
        className="text-sm font-medium text-muted hover:text-primary transition-colors"
    >
        {children}
    </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
    <Link
        to={to}
        onClick={onClick}
        className="block px-3 py-3 rounded-xl text-base font-medium text-muted hover:text-primary hover:bg-primary/5 transition-colors"
    >
        {children}
    </Link>
);

const MobileScrollLink = ({ to, children, onClick }) => {
    const location = useLocation();
    return (
        <Link
            to={to}
            onClick={(e) => {
                if (onClick) onClick();
                if (location.pathname === '/' || location.pathname === '') {
                    e.preventDefault();
                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                }
            }}
            className="block px-3 py-3 rounded-xl text-base font-medium text-muted hover:text-primary hover:bg-primary/5 transition-colors"
        >
            {children}
        </Link>
    );
};

export default Navbar;
