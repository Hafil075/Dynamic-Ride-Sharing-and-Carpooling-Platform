import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, User, Car } from 'lucide-react';
import { getPendingApplications, approveDriver, rejectDriver } from '../../services/api';
import Button from '../../components/common/Button';
import DashboardLayout from '../../components/layout/DashboardLayout';

const AdminDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchApplications = async () => {
        try {
            const data = await getPendingApplications();
            setApplications(data);
        } catch (error) {
            console.error("Failed to fetch applications", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleApprove = async (id) => {
        try {
            await approveDriver(id);
            fetchApplications();
        } catch (error) {
            alert('Failed to approve application');
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm('Are you sure you want to reject this application?')) return;
        try {
            await rejectDriver(id);
            fetchApplications();
        } catch (error) {
            alert('Failed to reject application');
        }
    };

    return (
        <DashboardLayout userRole="admin">
            <div className="min-h-screen bg-background p-8">
                <header className="mb-10">
                    <h1 className="text-3xl font-display font-bold text-main">Admin Dashboard</h1>
                    <p className="text-muted">Manage users and driver applications</p>
                </header>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-xl font-bold text-main mb-4">Pending Driver Applications</h2>

                        {loading ? (
                            <p>Loading...</p>
                        ) : applications.length === 0 ? (
                            <div className="bg-surface p-8 rounded-2xl shadow-sm text-center text-muted">
                                No pending applications.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                                {applications.map((app) => (
                                    <div key={app.applicationId} className="bg-surface p-6 rounded-2xl shadow-sm border border-border">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-lg font-bold text-main flex items-center gap-2">
                                                    <User className="w-5 h-5 text-primary" />
                                                    {app.name}
                                                </h3>
                                                <p className="text-muted text-sm">{app.email}</p>
                                                <p className="text-muted text-sm">{app.phoneNumber}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                                                    {app.status}
                                                </span>
                                                <p className="text-xs text-muted mt-1">ID: {app.applicationId}</p>
                                            </div>
                                        </div>

                                        <div className="bg-background p-4 rounded-xl mb-6">
                                            <h4 className="font-bold text-sm text-muted mb-2 flex items-center gap-2">
                                                <Car className="w-4 h-4" /> Vehicle Details
                                            </h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <p><span className="text-muted">Make:</span> {app.vehicle?.carMake}</p>
                                                <p><span className="text-muted">Model:</span> {app.vehicle?.carName}</p>
                                                <p><span className="text-muted">Plate:</span> {app.vehicle?.vehicleNumber}</p>
                                                <p><span className="text-muted">RC No:</span> {app.vehicle?.rcNumber}</p>
                                                <p className="col-span-2"><span className="text-muted">PAN:</span> {app.panNumber}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <Button
                                                onClick={() => handleApprove(app.applicationId)}
                                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                                icon={CheckCircle}
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                onClick={() => handleReject(app.applicationId)}
                                                className="flex-1 bg-red-100 text-red-600 hover:bg-red-200" // Styled variant logic needed in Button or custom class
                                                variant="ghost" // Assuming ghost is outlined/minimal
                                                icon={XCircle}
                                            >
                                                Reject
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
