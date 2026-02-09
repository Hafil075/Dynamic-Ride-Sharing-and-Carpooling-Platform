import React from 'react';
import Card from '../common/Card';
import { Shield, Coins, Leaf, Users } from 'lucide-react';

const features = [
    {
        icon: Coins,
        title: 'Easy on the Wallet',
        description: 'Split costs and save up to 75% on every trip compared to solo driving or cabs.',
        color: 'bg-primary/10 text-primary',
        delay: 0
    },
    {
        icon: Shield,
        title: 'Verified & Safe',
        description: 'Every member is verified. Check reviews and ratings before you book.',
        color: 'bg-accent/10 text-accent',
        delay: 100
    },
    {
        icon: Leaf,
        title: 'Eco-Friendly Stats',
        description: 'Track your CO2 savings. We are helping the planet one ride at a time.',
        color: 'bg-green-100 text-green-600',
        delay: 200
    },
    {
        icon: Users,
        title: 'Vibrant Community',
        description: 'Meet interesting people. Turn boring commutes into fun conversations.',
        color: 'bg-secondary/10 text-secondary',
        delay: 300
    }
];

const Features = () => {
    return (
        <section className="py-24 bg-background relative">
            <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-primary/5 to-background pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-main mb-6">
                        Why We Are Different
                    </h2>
                    <p className="text-xl text-muted leading-relaxed">
                        Designed for students and commuters who value connection, savings, and the planet.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <Card
                                key={index}
                                hover
                                className="border-2 border-muted/10 text-center hover:border-primary/20 hover:shadow-primary/10 !rounded-3xl"
                            >
                                <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mx-auto mb-6 shadow-sm transform rotate-3 transition-transform group-hover:rotate-6`}>
                                    <Icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-main mb-3">{feature.title}</h3>
                                <p className="text-muted leading-relaxed">
                                    {feature.description}
                                </p>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Features;
