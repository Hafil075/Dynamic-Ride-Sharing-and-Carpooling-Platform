import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { Filter, Star, Clock, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FindRide = () => {
    const { user } = useAuth();
    return (
        <DashboardLayout userRole={user?.role || "passenger"}>
            <div className="flex flex-col lg:flex-row gap-8">

                {/* Filters Sidebar */}
                <aside className="w-full lg:w-80 space-y-6">
                    <Card className="sticky top-28 !p-6 !rounded-3xl border-0 shadow-lg shadow-muted/10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-lg flex items-center gap-2 text-main">
                                <Filter className="w-5 h-5 text-primary" /> Filters
                            </h3>
                            <button className="text-sm text-primary font-bold hover:underline">Reset</button>
                        </div>

                        <div className="space-y-6">
                            {/* Sort By */}
                            <div>
                                <label className="text-sm font-bold text-main mb-2 block">Sort by</label>
                                <select className="w-full p-3 bg-background border-0 rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-main">
                                    <option>Earliest departure</option>
                                    <option>Lowest price</option>
                                    <option>Shortest duration</option>
                                </select>
                            </div>

                            {/* Price Range */}
                            <div>
                                <label className="text-sm font-bold text-main mb-2 block">Price Range</label>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium text-muted">₹0</span>
                                    <input type="range" className="w-full accent-primary h-2 bg-muted/10 rounded-lg appearance-none cursor-pointer" />
                                    <span className="text-sm font-medium text-muted">₹100</span>
                                </div>
                            </div>

                            {/* Amenities */}
                            <div>
                                <label className="text-sm font-bold text-main mb-3 block">Amenities</label>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="neutral" className="cursor-pointer hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-colors py-1 px-3">AC</Badge>
                                    <Badge variant="neutral" className="cursor-pointer hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-colors py-1 px-3">Music</Badge>
                                    <Badge variant="neutral" className="cursor-pointer hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-colors py-1 px-3">Pets</Badge>
                                    <Badge variant="neutral" className="cursor-pointer hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-colors py-1 px-3">Smoking</Badge>
                                </div>
                            </div>

                        </div>
                    </Card>
                </aside>

                {/* Results List */}
                <div className="flex-1 space-y-6">

                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-display font-bold text-main">
                            T. Nagar <span className="text-muted/30 mx-2">→</span> OMR IT Corridor
                        </h2>
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">3 rides available</span>
                    </div>

                    <div className="space-y-5">
                        {/* Ride Card 1 */}
                        <DetailedRideCard
                            driverName="Sarah Mitchell"
                            driverRating="4.9"
                            driverImage="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
                            startTime="09:00 AM"
                            startLoc="T. Nagar"
                            endTime="10:30 AM"
                            endLoc="SIPCOT, Siruseri"
                            price="₹25.00"
                            seats={3}
                        />

                        {/* Ride Card 2 */}
                        <DetailedRideCard
                            driverName="David Chen"
                            driverRating="4.7"
                            driverImage="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
                            startTime="01:00 PM"
                            startLoc="Velachery"
                            endTime="02:15 PM"
                            endLoc="Tidl Park"
                            price="₹22.00"
                            seats={1}
                        />

                        {/* Ride Card 3 */}
                        <DetailedRideCard
                            driverName="Marcus Johnson"
                            driverRating="5.0"
                            driverImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
                            startTime="05:30 PM"
                            startLoc="Anna Nagar"
                            endTime="06:45 PM"
                            endLoc="Tambaram"
                            price="₹28.00"
                            seats={4}
                        />
                    </div>

                </div>

            </div>
        </DashboardLayout>
    );
};

const DetailedRideCard = ({ driverName, driverImage, startTime, startLoc, endTime, endLoc, price, seats }) => (
    <Card hover className="flex flex-col md:flex-row gap-6 group cursor-pointer transition-all border-0 shadow-lg shadow-muted/10 !rounded-3xl hover:shadow-xl hover:shadow-primary/10">

        {/* Time & Route */}
        <div className="flex-1 space-y-6 relative pl-8 before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-0.5 before:bg-muted/20 before:border-l before:border-dashed">
            <div className="relative">
                <div className="absolute -left-[29px] top-1.5 w-3 h-3 bg-white border-2 border-primary rounded-full" />
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                    <span className="font-bold text-xl text-main w-24">{startTime}</span>
                    <span className="text-muted font-medium">{startLoc}</span>
                </div>
            </div>
            <div className="relative">
                <div className="absolute -left-[29px] top-1.5 w-3 h-3 bg-primary border-2 border-primary rounded-full" />
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                    <span className="font-bold text-xl text-main w-24">{endTime}</span>
                    <span className="text-muted font-medium">{endLoc}</span>
                </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center gap-1.5 bg-muted/10 text-muted px-3 py-1.5 rounded-lg text-xs font-bold">
                    <Clock className="w-3.5 h-3.5" /> 1h 30m
                </div>
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${seats < 2 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                    <User className="w-3.5 h-3.5" /> {seats} seats left
                </div>
            </div>
        </div>

        {/* Driver & Price */}
        <div className="flex md:flex-col items-center justify-between border-t md:border-t-0 md:border-l border-muted/10 pt-5 md:pt-0 md:pl-8 w-full md:w-56 gap-5">

            <div className="flex items-center gap-3 w-full">
                <div className="relative">
                    <img src={driverImage} alt={driverName} className="w-12 h-12 rounded-2xl object-cover shadow-sm" />
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                    </div>
                </div>
                <div className="text-left">
                    <div className="font-bold text-sm text-main">{driverName}</div>
                    <div className="text-xs text-muted font-medium">Verified Driver</div>
                </div>
            </div>

            <div className="text-right md:text-center w-full">
                <div className="text-3xl font-bold text-primary">{price}</div>
            </div>

            <Button size="sm" className="w-full !rounded-xl shadow-primary/20">Book Seat</Button>

        </div>

    </Card>
);

export default FindRide;
