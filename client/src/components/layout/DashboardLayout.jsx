import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ChangePasswordModal from '../profile/ChangePasswordModal';

const DashboardLayout = ({ children, userRole }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user } = useAuth();
    const [showForceChangePassword, setShowForceChangePassword] = useState(false);

    useEffect(() => {
        if (user && (user.firstLogin || user.isFirstLogin)) {
            setShowForceChangePassword(true);
        } else {
            setShowForceChangePassword(false);
        }
    }, [user]);

    return (
        <div className="min-h-screen bg-background">
            {/* Force Change Password Modal */}
            <ChangePasswordModal
                isOpen={showForceChangePassword}
                onClose={() => { }} // Can't close without changing
                isForced={true}
            />

            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-20 bg-surface/80 backdrop-blur-md border-b border-muted/10 px-4 py-3 flex items-center justify-between">
                <h1 className="text-lg font-display font-bold text-main">RideShare</h1>
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="p-2 -mr-2 text-muted hover:text-primary transition-colors"
                >
                    <Menu className="w-6 h-6" />
                </button>
            </header>

            <Sidebar
                userRole={userRole}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <main className="lg:pl-72 pt-6 lg:pt-8 min-h-screen">
                <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto pb-12">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
