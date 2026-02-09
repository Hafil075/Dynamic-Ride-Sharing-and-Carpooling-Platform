import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const OfferRide = () => {
    const { user } = useAuth();

    return (
        <DashboardLayout userRole={user?.role || "driver"}>
            <div className="min-h-screen bg-background p-6">
                <header className="mb-8">
                    <h1 className="text-3xl font-display font-bold text-main">Offer a Ride</h1>
                    <p className="text-muted">Share your journey and earn money</p>
                </header>

                <div className="bg-surface p-10 rounded-3xl shadow-sm text-center border border-muted/10">
                    <p className="text-xl text-muted font-bold">yet to implement{" ;)"}</p>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default OfferRide;
