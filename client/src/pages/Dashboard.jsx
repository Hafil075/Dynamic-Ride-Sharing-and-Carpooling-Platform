import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { Car, Clock, MapPin, Calendar, Star, TrendingUp, DollarSign, User } from 'lucide-react';

const Dashboard = () => {
    const [userRole, setUserRole] = useState('passenger'); // 'passenger' or 'driver'

    return (
        <DashboardLayout userRole={userRole}>

            {/* Role Toggle for Demo */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-main">
                        Hello, Alex! 👋
                    </h1>
                    <p className="text-muted font-medium">Here is your daily activity summary.</p>
                </div>
                <div className="bg-surface p-1.5 rounded-2xl shadow-sm border border-muted/20 flex">
                    <button
                        onClick={() => setUserRole('passenger')}
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${userRole === 'passenger'
                            ? 'bg-primary/10 text-primary shadow-sm'
                            : 'text-muted hover:text-main'
                            }`}
                    >
                        Passenger
                    </button>
                    <button
                        onClick={() => setUserRole('driver')}
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${userRole === 'driver'
                            ? 'bg-accent/10 text-accent shadow-sm'
                            : 'text-muted hover:text-main'
                            }`}
                    >
                        Driver
                    </button>
                </div>
            </div>

            {userRole === 'passenger' ? (
                <PassengerDashboard />
            ) : (
                <DriverDashboard />
            )}

        </DashboardLayout>
    );
};

// --------------------- PASSENGER VIEW ---------------------
const PassengerDashboard = () => (
    <div className="space-y-8">

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
                icon={Car}
                color="bg-primary/10 text-primary"
                label="Total Rides"
                value="24"
            />
            <StatCard
                icon={TrendingUp}
                color="bg-green-50 text-green-600"
                label="Money Saved"
                value="₹120.50"
            />
            <StatCard
                icon={Star}
                color="bg-amber-50 text-amber-500"
                label="Avg Rating"
                value="4.9"
            />
        </div>

        {/* Upcoming Rides */}
        <div>
            <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-bold text-main">Upcoming Rides</h2>
                <Button variant="ghost" size="sm" className="font-bold">View All</Button>
            </div>
            <div className="grid gap-4">
                <RideCard
                    status="upcoming"
                    from="Adyar Depot"
                    to="Chennai Airport"
                    date="Today, 2:30 PM"
                    driver="Sarah M."
                    price="₹25.00"
                />
            </div>
        </div>

        {/* Recent Activity */}
        <div>
            <h2 className="text-xl font-bold text-main mb-5">Recent Trips</h2>
            <div className="grid gap-4">
                <RideCard
                    status="completed"
                    from="Guindy"
                    to="T. Nagar"
                    date="Yesterday"
                    driver="Mike T."
                    price="₹32.00"
                />
                <RideCard
                    status="completed"
                    from="Velachery"
                    to="Guindy"
                    date="Oct 24, 2026"
                    driver="James L."
                    price="₹18.50"
                />
            </div>
        </div>
    </div>
);

// --------------------- DRIVER VIEW ---------------------
const DriverDashboard = () => (
    <div className="space-y-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
                icon={Car}
                color="bg-purple-50 text-purple-600"
                label="Rides Offered"
                value="12"
            />
            <StatCard
                icon={DollarSign}
                color="bg-green-50 text-green-600"
                label="Total Earnings"
                value="₹450.00"
            />
            <StatCard
                icon={Star}
                color="bg-amber-50 text-amber-500"
                label="Driver Rating"
                value="5.0"
            />
        </div>

        <div className="flex gap-4">
            <Button variant="secondary" className="flex-1 py-10 flex flex-col items-center justify-center gap-4 border-2 border-dashed border-accent/20 bg-accent/5 text-accent hover:bg-accent/10 shadow-none !rounded-3xl">
                <div className="w-14 h-14 bg-surface rounded-full flex items-center justify-center shadow-sm">
                    <Car className="w-7 h-7 text-accent" />
                </div>
                <span className="text-lg font-bold">Post a New Ride</span>
            </Button>
        </div>

        <div>
            <h2 className="text-xl font-bold text-main mb-4">Scheduled Drives</h2>
            <div className="grid gap-4">
                <RideCard
                    status="scheduled"
                    from="Anna Nagar"
                    to="Mahabalipuram"
                    date="Tomorrow, 9:00 AM"
                    passengers="3/4 booked"
                    price="₹15.00/seat"
                    isDriver
                />
            </div>
        </div>

    </div>
);

// --------------------- HELPER COMPONENTS ---------------------

const StatCard = ({ icon: Icon, color, label, value }) => (
    <Card className="flex items-center gap-5 !p-6 border-0 shadow-xl shadow-muted/10 !rounded-3xl">
        <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center`}>
            <Icon className="w-7 h-7" />
        </div>
        <div>
            <p className="text-sm font-semibold text-muted mb-1">{label}</p>
            <h3 className="text-3xl font-display font-bold text-main">{value}</h3>
        </div>
    </Card>
);

const RideCard = ({ status, from, to, date, driver, price, passengers, isDriver }) => (
    <Card hover className="flex flex-col md:flex-row items-center gap-6 !p-6 cursor-pointer border-0 shadow-lg shadow-muted/10 !rounded-3xl hover:shadow-xl hover:shadow-primary/10">

        {/* Route Info */}
        <div className="flex-1 w-full relative pl-8 border-l-2 border-dashed border-muted/20 space-y-5">
            <div className="relative">
                <div className="absolute -left-[37px] top-1 w-4 h-4 bg-primary rounded-full ring-4 ring-white shadow-sm" />
                <h4 className="font-bold text-lg text-main">{from}</h4>
            </div>
            <div className="relative">
                <div className="absolute -left-[37px] top-1 w-4 h-4 bg-secondary rounded-full ring-4 ring-white shadow-sm" />
                <h4 className="font-bold text-lg text-main">{to}</h4>
            </div>
        </div>

        {/* Meta Info */}
        <div className="flex flex-col gap-2 w-full md:w-auto text-sm text-muted min-w-[150px] font-medium">
            <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted" />
                <span>{date}</span>
            </div>
            {!isDriver && (
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center text-[10px] text-primary font-bold">
                        {driver.charAt(0)}
                    </div>
                    <span>{driver}</span>
                </div>
            )}
            {isDriver && (
                <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted" />
                    <span>{passengers}</span>
                </div>
            )}
        </div>

        {/* Status & Price */}
        <div className="flex flex-row md:flex-col items-center md:items-end gap-3 w-full md:w-auto justify-between">
            <Badge variant={status === 'upcoming' || status === 'scheduled' ? 'primary' : 'neutral'} className="!px-3 !py-1 text-xs uppercase tracking-wider">
                {status === 'upcoming' ? 'Confirmed' : status === 'scheduled' ? 'Scheduled' : 'Completed'}
            </Badge>
            <div className="text-2xl font-bold text-main">{price}</div>
        </div>

    </Card>
);

export default Dashboard;
