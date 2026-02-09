import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import HowItWorks from '../components/home/HowItWorks';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';

const Landing = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main>
                <Hero />
                <Features />
                <HowItWorks />
                {/* Call to Action Section */}
                <section className="py-24 bg-primary text-center px-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                    <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                            Ready to start your journey?
                        </h2>
                        <p className="text-xl text-white/90">
                            Join thousands of users who are already saving money and making new friends.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link to="/register">
                                <button className="px-8 py-4 bg-surface text-primary rounded-xl font-bold text-lg hover:bg-yellow-50 transition-colors shadow-xl">
                                    Sign Up Now
                                </button>
                            </Link>
                            <button
                                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-8 py-4 bg-black/20 text-white rounded-xl font-bold text-lg hover:bg-black/30 transition-colors border border-white/20"
                            >
                                Learn More
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Landing;
