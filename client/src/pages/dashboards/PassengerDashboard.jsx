import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { MapPin, Search } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const PassengerDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-background p-6">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-display font-bold text-main">Find a Ride</h1>
                    <p className="text-muted">Where do you want to go today, {user?.name}?</p>
                </div>
            </header>

            <div className="bg-surface p-8 rounded-[2rem] shadow-xl max-w-4xl mx-auto">
                <form className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <Input
                            label="From"
                            placeholder="Current Location"
                            icon={MapPin}
                            className="!bg-background"
                        />
                    </div>
                    <div className="flex-1 w-full">
                        <Input
                            label="To"
                            placeholder="Destination"
                            icon={MapPin}
                            className="!bg-background"
                        />
                    </div>
                    <div className="w-full md:w-auto">
                        <Button className="w-full md:w-auto h-[52px]" icon={Search}>
                            Search
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PassengerDashboard;
