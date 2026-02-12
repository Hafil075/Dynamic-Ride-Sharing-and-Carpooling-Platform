import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Car, Search, User, LogOut, Users, UserCheck, AlertCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getAdminUsers } from '../../services/api';

const NavItem = ({ to, icon: Icon, children, active }) => {
    if (active !== undefined) {
        return (
            <Link
                to={to}
                className={`
            flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-200 font-bold
            ${active
                        ? 'bg-primary/10 text-primary shadow-sm'
                        : 'text-muted hover:bg-background hover:text-primary'}
      `}
            >
                <Icon className="w-5 h-5" />
                <span>{children}</span>
            </Link>
        );
    }

    return (
        <NavLink
            to={to}
            className={({ isActive }) => `
            flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-200 font-bold
            ${isActive
                    ? 'bg-primary/10 text-primary shadow-sm'
                    : 'text-muted hover:bg-background hover:text-primary'}
      `}
        >
            <Icon className="w-5 h-5" />
            <span>{children}</span>
        </NavLink>
    );
};

const Sidebar = ({ userRole = 'passenger', isOpen, onClose }) => {
    const { logout } = useAuth();
    const location = useLocation();
    const role = userRole?.toUpperCase();

    const searchParams = new URLSearchParams(location.search);
    const currentTab = searchParams.get('tab') || 'pending';
    const [stats, setStats] = useState({
        pending: 0,
        approved: 0,
        blocked: 0,
        total: 0
    });

    useEffect(() => {
        if (role === 'ADMIN') {
            const fetchStats = async () => {
                try {
                    const data = await getAdminUsers();
                    const pending = data.filter(u => !u.approved && !u.rejected && !u.blocked).length;
                    const approved = data.filter(u => u.approved && !u.blocked).length;
                    const blocked = data.filter(u => u.blocked).length;
                    setStats({
                        pending,
                        approved,
                        blocked,
                        total: data.length
                    });
                } catch (error) {
                    console.error("Failed to fetch sidebar stats", error);
                }
            };
            fetchStats();
        }
    }, [role]);

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Sidebar */}
            <aside className={`
                w-72 bg-surface border-r border-muted/10 flex flex-col h-screen fixed left-0 top-0 z-50 shadow-xl shadow-muted/10 transition-transform duration-300 ease-in-out
                lg:translate-x-0 pt-0 lg:pt-0
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-6 flex items-center gap-3 border-b border-muted/10">
                    <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="bg-primary p-2 rounded-xl">
                            <Car className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xl font-display font-bold text-main">RideShare</span>
                    </Link>
                    <button onClick={onClose} className="ml-auto p-2 hover:bg-muted/10 rounded-lg lg:hidden">
                        <LogOut className="w-5 h-5 rotate-180" />
                    </button>
                </div>

                <div className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">

                    <div className="px-2">
                        <p className="text-xs font-bold text-muted uppercase tracking-wider mb-4 px-4">Main Menu</p>
                        <div className="space-y-2">
                            {/* Dashboard - shown for all roles */}
                            <NavItem to="/dashboard" icon={LayoutDashboard}>Dashboard</NavItem>

                            {/* Find a Ride - only for PASSENGER */}
                            {role === 'PASSENGER' && (
                                <NavItem to="/find-ride" icon={Search}>Find a Ride</NavItem>
                            )}

                            {/* Offer a Ride - only for DRIVER */}
                            {role === 'DRIVER' && (
                                <NavItem to="/offer-ride" icon={Car}>Offer a Ride</NavItem>
                            )}
                        </div>
                    </div>


                    {/* Admin Navigation */}
                    {role === 'ADMIN' && (
                        <div className="px-2">
                            <p className="text-xs font-bold text-muted uppercase tracking-wider mb-4 px-4">User Management</p>
                            <div className="space-y-2">
                                <NavItem
                                    to="/dashboard?tab=all"
                                    icon={Users}
                                    active={location.pathname === '/dashboard' && currentTab === 'all'}
                                >
                                    All Users
                                </NavItem>
                                <NavItem
                                    to="/dashboard?tab=pending"
                                    icon={UserCheck}
                                    active={location.pathname === '/dashboard' && currentTab === 'pending'}
                                >
                                    Pending Users
                                </NavItem>
                                <NavItem
                                    to="/dashboard?tab=approved"
                                    icon={ShieldCheck}
                                    active={location.pathname === '/dashboard' && currentTab === 'approved'}
                                >
                                    Approved Users
                                </NavItem>
                                <NavItem
                                    to="/dashboard?tab=blocked"
                                    icon={AlertCircle}
                                    active={location.pathname === '/dashboard' && currentTab === 'blocked'}
                                >
                                    Blocked Users
                                </NavItem>
                            </div>
                        </div>
                    )}


                    <div className="px-2">
                        <p className="text-xs font-bold text-muted uppercase tracking-wider mb-4 px-4">Account</p>
                        <div className="space-y-2">
                            <NavItem to="/profile" icon={User}>Profile</NavItem>
                        </div>
                    </div>

                </div>

                {/* Logout Button */}
                <div className="p-4 border-t border-muted/10">
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-colors font-bold"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
