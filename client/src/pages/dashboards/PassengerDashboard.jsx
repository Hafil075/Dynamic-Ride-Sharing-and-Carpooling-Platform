import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { MapPin, Search, Car, Clock, Star, TrendingUp, Calendar } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import DashboardLayout from '../../components/layout/DashboardLayout';

const PassengerDashboard = () => {
    const { user } = useAuth();

    return (
        <DashboardLayout userRole="PASSENGER">
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-display font-bold text-main">
                        Hello, {user?.firstName || 'Passenger'}! 👋
                    </h1>
                    <p className="text-muted font-medium">Where do you want to go today?</p>
                </div>

                {/* Quick Search Card */}
                <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-[2rem] shadow-xl text-white">
                    <h2 className="text-2xl font-bold mb-6">Find Your Ride</h2>
                    <form className="flex flex-col md:flex-row gap-4 items-end">
                        <div className="flex-1 w-full">
                            <label className="text-white/80 text-sm font-medium mb-2 block">From</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                <input
                                    type="text"
                                    placeholder="Current Location"
                                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-main placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-white/30"
                                />
                            </div>
                        </div>
                        <div className="flex-1 w-full">
                            <label className="text-white/80 text-sm font-medium mb-2 block">To</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                <input
                                    type="text"
                                    placeholder="Destination"
                                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-main placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-white/30"
                                />
                            </div>
                        </div>
                        <div className="w-full md:w-auto">
                            <button className="w-full md:w-auto bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-white/90 transition-colors flex items-center justify-center gap-2 shadow-lg">
                                <Search className="w-5 h-5" />
                                Search Rides
                            </button>
                        </div>
                    </form>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard
                        icon={Car}
                        color="bg-primary/10 text-primary"
                        label="Total Rides"
                        value="0"
                    />
                    <StatCard
                        icon={TrendingUp}
                        color="bg-green-50 text-green-600"
                        label="Money Saved"
                        value="₹0.00"
                    />
                    <StatCard
                        icon={Star}
                        color="bg-amber-50 text-amber-500"
                        label="Your Rating"
                        value="N/A"
                    />
                </div>

                {/* Upcoming Rides */}
                <div>
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-xl font-bold text-main">Upcoming Rides</h2>
                        <Button variant="ghost" size="sm" className="font-bold">View All</Button>
                    </div>
                    <div className="bg-surface rounded-2xl shadow-sm border border-muted/10 p-8 text-center">
                        <div className="w-16 h-16 bg-muted/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Clock className="w-8 h-8 text-muted" />
                        </div>
                        <h3 className="font-bold text-main mb-2">No Upcoming Rides</h3>
                        <p className="text-muted text-sm mb-4">You haven't booked any rides yet.</p>
                        <Button variant="secondary" size="sm">Find a Ride</Button>
                    </div>
                </div>

                {/* Recent Trips */}
                <div>
                    <h2 className="text-xl font-bold text-main mb-5">Recent Trips</h2>
                    <div className="bg-surface rounded-2xl shadow-sm border border-muted/10 p-8 text-center">
                        <div className="w-16 h-16 bg-muted/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Car className="w-8 h-8 text-muted" />
                        </div>
                        <h3 className="font-bold text-main mb-2">No Trip History</h3>
                        <p className="text-muted text-sm">Your completed trips will appear here.</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

// Helper Component
const StatCard = ({ icon: Icon, color, label, value }) => (
    <div className="bg-surface p-6 rounded-2xl shadow-sm border border-muted/10 flex items-center gap-5">
        <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center`}>
            <Icon className="w-7 h-7" />
        </div>
        <div>
            <p className="text-sm font-semibold text-muted mb-1">{label}</p>
            <h3 className="text-3xl font-display font-bold text-main">{value}</h3>
        </div>
    </div>
);

export default PassengerDashboard;
