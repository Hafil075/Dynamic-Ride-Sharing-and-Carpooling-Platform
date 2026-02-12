import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { getAdminUsers, approveUser, blockUser, unblockUser, rejectUser, deleteUser } from '../services/api';
import {
    Users,
    UserCheck,
    X,
    Check,
    AlertCircle,
    Search,
    Filter,
    MoreVertical,
    LayoutDashboard,
    Calendar,
    ArrowUpRight
} from 'lucide-react';
import Button from '../components/common/Button';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell
} from 'recharts';

const StatCard = ({ icon: Icon, color, label, value, onClick, isActive }) => (
    <div
        onClick={onClick}
        className={`bg-surface p-6 rounded-2xl border transition-all cursor-pointer hover:shadow-lg group ${isActive
            ? 'border-primary ring-2 ring-primary/20 shadow-lg scale-[1.02]'
            : 'border-muted/10 hover:border-primary/50'
            }`}
    >
        <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl transition-colors ${isActive ? 'bg-primary text-white' : color}`}>
                <Icon className="w-6 h-6" />
            </div>
            {isActive && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
        </div>
        <div>
            <p className="text-sm font-medium text-muted group-hover:text-main transition-colors">{label}</p>
            <h3 className="text-3xl font-display font-bold text-main mt-1">{value}</h3>
        </div>
    </div>
);

const UserStatsChart = ({ data }) => {
    // Transform data for chart
    const chartData = [
        { name: 'Pending', value: data.pendingApprovals, color: '#ca8a04' }, // yellow-600
        { name: 'Approved', value: data.approvedUsers, color: '#16a34a' }, // green-600
        { name: 'Blocked', value: data.blockedUsers, color: '#dc2626' }, // red-600
    ];

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                    />
                    <Tooltip
                        cursor={{ fill: '#F3F4F6' }}
                        contentStyle={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: '12px',
                            border: '1px solid #E5E7EB',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={50}>
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get('tab') || 'overview';

    const setActiveTab = (tab) => {
        setSearchParams({ tab });
    };
    const [selectedUser, setSelectedUser] = useState(null);
    const [stats, setStats] = useState({
        totalUsers: 0,
        pendingApprovals: 0,
        approvedUsers: 0,
        blockedUsers: 0
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const data = await getAdminUsers();
            setUsers(data);

            // Calculate stats
            const pending = data.filter(u => !u.approved && !u.rejected && !u.blocked).length;
            const approved = data.filter(u => u.approved && !u.blocked).length;
            const blocked = data.filter(u => u.blocked).length;

            setStats({
                totalUsers: data.length,
                pendingApprovals: pending,
                approvedUsers: approved,
                blockedUsers: blocked
            });
        } catch (err) {
            setError("Failed to fetch users. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const [confirmation, setConfirmation] = useState(null); // { type: 'approve' | 'block' | 'unblock' | 'reject' | 'delete', user: userObject }

    const openConfirmation = (type, user) => {
        setConfirmation({ type, user });
    };

    const closeConfirmation = () => {
        setConfirmation(null);
    };

    const confirmAction = async () => {
        if (!confirmation) return;
        const { type, user } = confirmation;
        const userId = user.id;

        try {
            if (type === 'approve') {
                const response = await approveUser(userId);
                alert(response); // Keep alert for password display
            } else if (type === 'block') {
                await blockUser(userId);
            } else if (type === 'unblock') {
                await unblockUser(userId);
            } else if (type === 'reject') {
                await rejectUser(userId);
            } else if (type === 'delete') {
                await deleteUser(userId);
            }
            fetchData();
            closeConfirmation();
        } catch (err) {
            alert(`Failed to ${type} user: ` + (err.response?.data?.message || err.message));
        }
    };

    const getFilteredUsers = () => {
        if (activeTab === 'pending') return users.filter(u => !u.approved && !u.rejected && !u.blocked);
        if (activeTab === 'approved') return users.filter(u => u.approved && !u.blocked);
        if (activeTab === 'blocked') return users.filter(u => u.blocked);
        return users;
    };

    const filteredUsers = getFilteredUsers();

    // Get recently registered users (last 5)
    const recentUsers = [...users].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

    return (
        <DashboardLayout userRole="ADMIN">
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-main">
                            {activeTab === 'overview' ? 'Admin Dashboard' :
                                activeTab === 'all' ? 'All Users' :
                                    activeTab === 'pending' ? 'Pending Users' :
                                        activeTab === 'blocked' ? 'Blocked Users' : 'User Management'}
                        </h1>
                        <p className="text-muted font-medium">
                            {activeTab === 'overview' ? 'Manage users and applications.' : 'Manage user accounts and permissions.'}
                        </p>
                    </div>
                    {/* Only show tabs if we are in a list view, or maybe remove them entirely if sidebar is enough? 
                        The user wanted "new page", so maybe we don't need these tabs anymore if sidebar handles it.
                        But keeping them might be useful for quick switching within the list view.
                        Let's keep them but only show "View All", "Pending", "Blocked" when not in overview.
                    */}
                    {activeTab !== 'overview' && (
                        <div className="flex gap-2 bg-surface p-1 rounded-xl shadow-sm border border-muted/10">
                            {['pending', 'all', 'approved', 'blocked'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === tab
                                        ? 'bg-primary text-white shadow-md'
                                        : 'text-muted hover:text-main hover:bg-background'
                                        }`}
                                >
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {activeTab === 'overview' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Stats Column - now takes up 2 columns */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Stats Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <StatCard
                                    icon={UserCheck}
                                    color="bg-yellow-50 text-yellow-600"
                                    label="Pending"
                                    value={stats.pendingApprovals}
                                    onClick={() => setActiveTab('pending')}
                                    isActive={false}
                                />
                                <StatCard
                                    icon={LayoutDashboard}
                                    color="bg-green-50 text-green-600"
                                    label="Approved"
                                    value={stats.approvedUsers}
                                    onClick={() => setActiveTab('approved')}
                                    isActive={false}
                                />
                                <StatCard
                                    icon={AlertCircle}
                                    color="bg-red-50 text-red-600"
                                    label="Blocked"
                                    value={stats.blockedUsers}
                                    onClick={() => setActiveTab('blocked')}
                                    isActive={false}
                                />
                                <StatCard
                                    icon={Users}
                                    color="bg-primary/10 text-primary"
                                    label="Total Users"
                                    value={stats.totalUsers}
                                    onClick={() => setActiveTab('all')}
                                    isActive={false}
                                />
                            </div>

                            {/* Recent Users Section */}
                            <div className="bg-surface rounded-2xl shadow-sm border border-muted/10 overflow-hidden">
                                <div className="p-6 border-b border-muted/10 flex justify-between items-center">
                                    <h3 className="text-lg font-bold text-main flex items-center gap-2">
                                        <Calendar className="w-5 h-5 text-primary" />
                                        Recently Registered
                                    </h3>
                                    <button onClick={() => setActiveTab('all')} className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1">
                                        View All <ArrowUpRight className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="divide-y divide-muted/10">
                                    {recentUsers.map(user => (
                                        <div key={user.id} onClick={() => setSelectedUser(user)} className="p-4 flex items-center justify-between hover:bg-background/50 cursor-pointer transition-colors group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                    {user.firstName?.[0]}{user.lastName?.[0]}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-main text-sm">{user.firstName} {user.lastName}</h4>
                                                    <p className="text-xs text-muted">{user.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs text-muted font-medium">
                                                    {new Date(user.createdAt).toLocaleDateString()}
                                                </span>
                                                <span className={`w-2 h-2 rounded-full ${user.approved ? 'bg-green-500' : user.blocked ? 'bg-red-500' : 'bg-yellow-500'}`} />
                                            </div>
                                        </div>
                                    ))}
                                    {recentUsers.length === 0 && (
                                        <div className="p-8 text-center text-muted">No recently registered users.</div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Chart Column - takes up 1 column */}
                        <div className="bg-surface rounded-2xl shadow-sm border border-muted/10 p-6 flex flex-col">
                            <h3 className="text-lg font-bold text-main mb-6">User Distribution</h3>
                            <div className="flex-1 flex items-center justify-center min-h-[300px]">
                                <UserStatsChart data={stats} />
                            </div>
                            <div className="grid grid-cols-3 gap-2 mt-6 text-center text-xs font-bold text-muted">
                                <div className="flex flex-col gap-1">
                                    <span className="w-2 h-2 rounded-full bg-yellow-600 mx-auto" />
                                    Pending
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-600 mx-auto" />
                                    Approved
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="w-2 h-2 rounded-full bg-red-600 mx-auto" />
                                    Blocked
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Main Content Area - Users Table */
                    <div className="bg-surface rounded-2xl shadow-sm border border-muted/10 overflow-hidden">
                        <div className="p-6 border-b border-muted/10 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-main">
                                {activeTab === 'pending' && 'Pending Approvals'}
                                {activeTab === 'all' && 'All Users'}
                                {activeTab === 'approved' && 'Approved Users'}
                                {activeTab === 'blocked' && 'Blocked Users'}
                            </h2>
                            {activeTab === 'pending' && filteredUsers.length > 0 && (
                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                                    {filteredUsers.length} Pending
                                </span>
                            )}
                        </div>

                        {error && (
                            <div className="m-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2">
                                <AlertCircle className="w-5 h-5" />
                                {error}
                            </div>
                        )}

                        {loading ? (
                            <div className="flex items-center justify-center h-64">
                                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-background/50 border-b border-muted/10">
                                        <tr>
                                            <th className="p-4 font-bold text-muted text-sm">Name</th>
                                            <th className="p-4 font-bold text-muted text-sm">Role</th>
                                            <th className="p-4 font-bold text-muted text-sm">Email</th>
                                            <th className="p-4 font-bold text-muted text-sm">Status</th>
                                            <th className="p-4 font-bold text-muted text-sm text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-muted/10">
                                        {filteredUsers.map(user => (
                                            <tr key={user.id} onClick={() => setSelectedUser(user)} className="hover:bg-background/50 transition-colors cursor-pointer group">
                                                <td className="p-4 font-semibold text-main">
                                                    {user.firstName} {user.lastName}
                                                </td>
                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${user.role?.includes('DRIVER')
                                                        ? 'bg-accent/10 text-accent'
                                                        : user.role?.includes('ADMIN')
                                                            ? 'bg-purple-100 text-purple-700'
                                                            : 'bg-primary/10 text-primary'
                                                        }`}>
                                                        {user.role?.replace('ROLE_', '')}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-muted text-sm">{user.email}</td>
                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${user.blocked
                                                        ? 'bg-red-100 text-red-700'
                                                        : user.approved
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-yellow-100 text-yellow-700'
                                                        }`}>
                                                        {user.blocked ? <AlertCircle className="w-3 h-3" /> : user.approved ? <Check className="w-3 h-3" /> : null}
                                                        {user.blocked ? 'Blocked' : user.approved ? 'Approved' : 'Pending'}
                                                    </span>
                                                </td>
                                                {activeTab === 'pending' && (
                                                    <td className="p-4 text-right flex justify-end gap-2">
                                                        <Button
                                                            onClick={(e) => { e.stopPropagation(); openConfirmation('approve', user); }}
                                                            size="sm"
                                                            className="!rounded-lg shadow-green-500/20 bg-green-500 hover:bg-green-600 border-transparent text-white"
                                                            icon={Check}
                                                        >
                                                            Approve
                                                        </Button>
                                                        <Button
                                                            onClick={(e) => { e.stopPropagation(); openConfirmation('reject', user); }}
                                                            size="sm"
                                                            className="!rounded-lg shadow-red-500/20 bg-red-500 hover:bg-red-600 border-transparent text-white"
                                                            icon={X}
                                                        >
                                                            Reject
                                                        </Button>
                                                    </td>
                                                )}
                                                {activeTab !== 'pending' && (
                                                    <td className="p-4 text-right flex justify-end gap-2">
                                                        {user.blocked ? (
                                                            <Button
                                                                onClick={(e) => { e.stopPropagation(); openConfirmation('unblock', user); }}
                                                                size="sm"
                                                                className="!rounded-lg shadow-yellow-500/20 bg-yellow-500 hover:bg-yellow-600 border-transparent text-white"
                                                                icon={UserCheck}
                                                            >
                                                                Unblock
                                                            </Button>
                                                        ) : (
                                                            <Button
                                                                onClick={(e) => { e.stopPropagation(); openConfirmation('block', user); }}
                                                                size="sm"
                                                                className="!rounded-lg shadow-orange-500/20 bg-orange-500 hover:bg-orange-600 border-transparent text-white"
                                                                icon={AlertCircle}
                                                            >
                                                                Block
                                                            </Button>
                                                        )}
                                                        <Button
                                                            onClick={(e) => { e.stopPropagation(); openConfirmation('delete', user); }}
                                                            size="sm"
                                                            className="!rounded-lg shadow-red-500/20 bg-red-500 hover:bg-red-600 border-transparent text-white"
                                                            icon={X}
                                                        >
                                                            Delete
                                                        </Button>
                                                    </td>
                                                )}
                                            </tr>
                                        ))}
                                        {filteredUsers.length === 0 && (
                                            <tr>
                                                <td colSpan={activeTab === 'pending' ? 5 : 4} className="p-12 text-center text-muted">
                                                    <div className="flex flex-col items-center justify-center gap-3">
                                                        <div className="w-12 h-12 bg-muted/10 rounded-full flex items-center justify-center">
                                                            <Users className="w-6 h-6 text-muted" />
                                                        </div>
                                                        <p>
                                                            {activeTab === 'pending'
                                                                ? 'No pending users to approve.'
                                                                : 'No users found.'}
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Confirmation Modal */}
            {confirmation && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-surface w-full max-w-sm rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
                        <div className="flex items-center gap-3 text-lg font-bold text-main">
                            <div className={`p-2 rounded-full ${confirmation.type === 'delete' || confirmation.type === 'reject' || confirmation.type === 'block' ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'}`}>
                                <AlertCircle className="w-6 h-6" />
                            </div>
                            Confirm {confirmation.type.charAt(0).toUpperCase() + confirmation.type.slice(1)}
                        </div>
                        <p className="text-muted">
                            Are you sure you want to <strong>{confirmation.type}</strong> user <strong>{confirmation.user.firstName} {confirmation.user.lastName}</strong>?
                            {confirmation.type === 'delete' && <span className="block mt-2 text-red-500 text-sm font-bold">This action cannot be undone.</span>}
                        </p>
                        <div className="flex justify-end gap-3 pt-2">
                            <Button onClick={closeConfirmation} variant="outline" size="sm">Cancel</Button>
                            <Button
                                onClick={confirmAction}
                                size="sm"
                                className={`${confirmation.type === 'delete' || confirmation.type === 'reject' || confirmation.type === 'block'
                                    ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20'
                                    : 'bg-primary hover:bg-primary/90 shadow-primary/20'
                                    } text-white border-transparent`}
                            >
                                Confirm
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* User Details Modal */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-surface w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="p-6 border-b border-muted/10 flex justify-between items-center bg-background/50">
                            <h3 className="text-xl font-display font-bold text-main">User Details</h3>
                            <button
                                onClick={() => setSelectedUser(null)}
                                className="p-2 hover:bg-muted/10 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-muted" />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-2xl">
                                    {selectedUser.firstName?.[0]}{selectedUser.lastName?.[0]}
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-main">{selectedUser.firstName} {selectedUser.lastName}</h4>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 mt-1 ${selectedUser.role?.includes('DRIVER')
                                        ? 'bg-accent/10 text-accent'
                                        : 'bg-primary/10 text-primary'
                                        }`}>
                                        {selectedUser.role?.replace('ROLE_', '')}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <h5 className="font-bold text-muted uppercase text-xs tracking-wider">Contact Info</h5>
                                    <div className="space-y-2">
                                        <p className="text-sm text-muted">Email</p>
                                        <p className="font-medium text-main">{selectedUser.email}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-muted">Phone</p>
                                        <p className="font-medium text-main">{selectedUser.contactNumber}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-muted">Address</p>
                                        <p className="font-medium text-main">{selectedUser.address || 'N/A'}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h5 className="font-bold text-muted uppercase text-xs tracking-wider">Status & Metadata</h5>
                                    <div className="space-y-2">
                                        <p className="text-sm text-muted">Account Status</p>
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${selectedUser.blocked
                                            ? 'bg-red-100 text-red-700'
                                            : selectedUser.approved
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {selectedUser.blocked ? 'Blocked' : selectedUser.approved ? 'Approved' : 'Pending'}
                                        </span>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-muted">User ID</p>
                                        <p className="font-mono text-sm bg-muted/10 p-1 rounded w-fit">{selectedUser.id}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-muted">Created At</p>
                                        <p className="font-medium text-main text-sm">{selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleString() : 'N/A'}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-muted">Last Modified</p>
                                        <p className="font-medium text-main text-sm">{selectedUser.lastModifiedAt ? new Date(selectedUser.lastModifiedAt).toLocaleString() : 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            {selectedUser.education && (
                                <div className="space-y-4 pt-4 border-t border-muted/10">
                                    <h5 className="font-bold text-muted uppercase text-xs tracking-wider">Education Details</h5>
                                    <div className="grid grid-cols-3 gap-4 bg-background/50 p-4 rounded-xl">
                                        <div>
                                            <p className="text-xs text-muted">10th Marks</p>
                                            <p className="font-medium text-main">{selectedUser.education.tenthMarks}%</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted">12th Marks</p>
                                            <p className="font-medium text-main">{selectedUser.education.twelfthMarks}%</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted">UG Marks</p>
                                            <p className="font-medium text-main">{selectedUser.education.ugMarks}%</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {selectedUser.role === 'DRIVER' && selectedUser.vehicle && (
                                <div className="space-y-4 pt-4 border-t border-muted/10">
                                    <h5 className="font-bold text-muted uppercase text-xs tracking-wider">Vehicle Details</h5>
                                    <div className="grid grid-cols-2 gap-4 bg-background/50 p-4 rounded-xl">
                                        <div>
                                            <p className="text-xs text-muted">Car</p>
                                            <p className="font-medium text-main">{selectedUser.vehicle.carMake} {selectedUser.vehicle.carName}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted">Number</p>
                                            <p className="font-medium text-main">{selectedUser.vehicle.vehicleNumber}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted">RC Number</p>
                                            <p className="font-medium text-main">{selectedUser.vehicle.rcNumber}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="p-6 border-t border-muted/10 bg-background/50 flex justify-end">
                            <Button onClick={() => setSelectedUser(null)} variant="outline">Close</Button>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};

export default AdminDashboard;
