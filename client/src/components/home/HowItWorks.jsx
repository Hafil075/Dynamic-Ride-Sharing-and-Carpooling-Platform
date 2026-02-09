import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Car } from 'lucide-react';
import Button from '../common/Button';

const steps = [
    {
        icon: Search,
        title: 'Find your ride',
        description: 'Enter your destination and date. Browse verified profiles.',
        color: 'bg-primary'
    },
    {
        icon: Calendar,
        title: 'Book instantly',
        description: 'Secure your seat with one click. No hidden fees.',
        color: 'bg-secondary'
    },
    {
        icon: Car,
        title: 'Travel together',
        description: 'Meet your driver, enjoy the shared journey, and split the cost.',
        color: 'bg-accent'
    }
];

import commuterJoyImg from '../../assets/commuter_joy.png';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const HowItWorks = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleGetStarted = () => {
        if (user) {
            const widget = document.getElementById('search-widget');
            if (widget) {
                widget.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                navigate('/find-ride');
            }
        } else {
            navigate('/register');
        }
    };

    return (
        <section id="how-it-works" className="py-24 bg-background/50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    <div className="lg:w-1/2 space-y-8">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-main leading-tight">
                            Simple. Fast. <br /><span className="text-primary">Smart.</span>
                        </h2>
                        <p className="text-xl text-muted">
                            No complicated booking processes. Just a seamless experience from search to destination.
                        </p>

                        <div className="space-y-8 pt-8">
                            {steps.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <div key={index} className="flex gap-6 relative group">
                                        {index !== steps.length - 1 && (
                                            <div className="absolute left-[28px] top-16 bottom-[-32px] w-0.5 bg-muted/20 group-hover:bg-primary/30 transition-colors" />
                                        )}
                                        <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center shrink-0 z-10 shadow-lg rotate-3 group-hover:rotate-0 transition-all duration-300`}>
                                            <Icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-main mb-1 font-display">{step.title}</h3>
                                            <p className="text-muted">{step.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="pt-6">
                            <Button size="lg" className="rounded-full" onClick={handleGetStarted}>
                                Get Started Now
                            </Button>
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full" />
                        <div className="relative bg-surface rounded-[3rem] p-4 shadow-2xl border-4 border-surface rotate-1">
                            <img
                                src={commuterJoyImg}
                                alt="Friends traveling"
                                className="rounded-[2.5rem] w-full"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
