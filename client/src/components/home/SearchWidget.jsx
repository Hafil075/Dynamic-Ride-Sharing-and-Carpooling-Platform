import React from 'react';
import { MapPin, Calendar, Users, Search, Car } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Input from '../common/Input';
import { motion } from 'framer-motion';

const SearchWidget = () => {


    return (
        <Card className="w-full max-w-xl mx-auto !p-0 overflow-hidden shadow-2xl shadow-muted/10 border-0 !rounded-3xl bg-surface/90 backdrop-blur-sm">
            {/* Tabs */}
            {/* Header */}
            <div className="flex p-4 bg-background/50 border-b border-muted/10">
                <div className="flex items-center gap-2 text-primary font-bold text-lg">
                    <Search className="w-5 h-5" />
                    Find a Ride
                </div>
            </div>

            {/* Form Content */}
            <div className="p-6 md:p-8 space-y-6">
                <div className="space-y-4">
                    <Input
                        icon={MapPin}
                        placeholder="Leaving from..."
                        label="From"
                        containerClassName="group"
                        className="!rounded-2xl !bg-background border-0 focus:ring-2 focus:ring-primary/20"
                    />

                    <Input
                        icon={MapPin}
                        placeholder="Going to..."
                        label="To"
                        className="!rounded-2xl !bg-background border-0 focus:ring-2 focus:ring-primary/20"
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            type="date"
                            icon={Calendar}
                            label="Date"
                            className="!rounded-2xl !bg-background border-0 focus:ring-2 focus:ring-primary/20 text-muted"
                        />
                        <Input
                            type="number"
                            icon={Users}
                            placeholder="1"
                            label="Seats"
                            min="1"
                            max="4"
                            className="!rounded-2xl !bg-background border-0 focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                </div>

                <motion.div
                    className="pt-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Button
                        className="w-full text-lg shadow-xl shadow-primary/30 !py-4"
                        size="lg"
                        variant="primary"
                    >
                        Search Rides
                    </Button>
                </motion.div>
            </div>
        </Card>
    );
};

export default SearchWidget;
