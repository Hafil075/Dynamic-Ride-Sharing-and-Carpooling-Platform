import React from 'react';
import { Link } from 'react-router-dom';
import SearchWidget from './SearchWidget';
import Button from '../common/Button';
import { motion } from 'framer-motion';
import { Shield, Leaf, Users, Star, MapPin, Car } from 'lucide-react'; // Added MapPin and Car to imports

import navDriverImg from '../../assets/nav_driver.png';
import commuterJoyImg from '../../assets/commuter_joy.png';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-background">

            {/* Background Blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-primary/10 rounded-full blur-3xl opacity-50 animate-blob" />
                <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-secondary/10 rounded-full blur-3xl opacity-50 animate-blob animation-delay-2000" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">

                {/* Left Content (Text + Search) */}
                <div className="lg:col-span-6 space-y-10 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center lg:text-left"
                    >

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-main leading-[1.1] mb-6">
                            Share the Ride, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                Split the Bill.
                            </span>
                        </h1>
                        <p className="text-xl text-muted leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                            Join the most energetic community of travelers. Save money, reduce CO₂, and make new friends on every journey.
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                            <Link to="/find-ride">
                                <Button size="lg" className="shadow-primary/30">
                                    Find a Ride
                                </Button>
                            </Link>
                            <Button
                                variant="ghost"
                                size="lg"
                                className="bg-surface/50 backdrop-blur-sm border border-surface/20"
                                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                How it Works
                            </Button>
                        </div>
                    </motion.div>

                    {/* <motion.div
                        id="search-widget"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <SearchWidget />
                    </motion.div> */}
                </div>

                {/* Right Content (Collage) */}
                <div className="lg:col-span-6 relative h-[600px] hidden lg:block">

                    {/* Main Collage Images */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-full w-full"
                    >
                        {/* Image 1: Driver using App */}
                        <div className="absolute top-10 right-10 w-64 h-80 rounded-3xl overflow-hidden shadow-2xl rotate-3 border-4 border-surface z-10 transition-transform hover:rotate-0 hover:z-20 hover:scale-105 duration-300">
                            <img src={navDriverImg} className="w-full h-full object-cover" alt="Happy travelers" />
                        </div>

                        {/* Image 2: Passengers */}
                        <div className="absolute top-40 left-10 w-72 h-64 rounded-3xl overflow-hidden shadow-2xl -rotate-6 border-4 border-surface z-0 transition-transform hover:rotate-0 hover:z-20 hover:scale-105 duration-300">
                            <img src={commuterJoyImg} className="w-full h-full object-cover" alt="Car interior" />
                        </div>

                        {/* Image 3: Navigation/Map Mockup */}
                        <div className="absolute bottom-20 right-20 w-56 h-56 rounded-3xl overflow-hidden shadow-2xl rotate-6 border-4 border-surface z-10 bg-surface flex items-center justify-center transition-transform hover:rotate-0 hover:z-20 hover:scale-105 duration-300">
                            <div className="text-center p-4">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <MapPin className="w-8 h-8 text-primary" />
                                </div>
                                <div className="font-bold text-main">Live Tracking</div>
                                <div className="text-sm text-muted">Real-time updates</div>
                            </div>
                        </div>

                        {/* Floating Badges */}

                        {/* Badge 1: Active Rides */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-20 left-0 bg-surface p-3 rounded-2xl shadow-xl flex items-center gap-3 z-30 border border-muted/10"
                        >
                            <div className="p-2 bg-primary/10 rounded-xl text-primary">
                                <Car className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="font-bold text-main">50+</div>
                                <div className="text-xs text-muted font-medium">Active Rides</div>
                            </div>
                        </motion.div>

                        {/* Badge 2: Eco Savings */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-40 -left-4 bg-surface p-3 rounded-2xl shadow-xl flex items-center gap-3 z-30 border border-muted/10"
                        >
                            <div className="p-2 bg-success/10 rounded-xl text-success">
                                <Leaf className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="font-bold text-main">2.5kg</div>
                                <div className="text-xs text-muted font-medium">CO₂ Saved Today</div>
                            </div>
                        </motion.div>

                        {/* Badge 3: User Rating */}
                        <motion.div
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute top-60 -right-6 bg-surface p-3 rounded-2xl shadow-xl flex items-center gap-3 z-30 border border-muted/10"
                        >
                            <div className="p-2 bg-warning/10 rounded-xl text-warning">
                                <Star className="w-6 h-6 fill-current" />
                            </div>
                            <div>
                                <div className="font-bold text-main">4.9/5</div>
                                <div className="text-xs text-muted font-medium">User Rating</div>
                            </div>
                        </motion.div>

                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
