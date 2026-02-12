import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { User, Mail, MapPin, Star, Shield, CheckCircle, LogOut, Car, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ChangePasswordModal from '../components/profile/ChangePasswordModal';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-8 m-4 border-2 border-red-500 rounded-xl bg-red-50 text-red-900">
                    <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
                    <pre className="font-mono text-sm overflow-auto p-4 bg-white rounded border border-red-200">
                        {this.state.error && this.state.error.toString()}
                    </pre>
                </div>
            );
        }

        return this.props.children;
    }
}

const Profile = () => {
    const { user, logout, updateProfile } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({});

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleEditClick = () => {
        setFormData({
            name: `${user.firstName} ${user.lastName}`,
            phoneNumber: user.contactNumber || '',
            address: user.address || ''
        });
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setFormData({});
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            await updateProfile(formData);
            setIsEditing(false);
        } catch (error) {
            console.error(error);
            // Optionally set error state here
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (!user) return <div>Loading...</div>;

    const userRole = user.role ? user.role.toLowerCase() : 'passenger';

    return (
        <ErrorBoundary>
            <DashboardLayout userRole={userRole}>
                <div className="max-w-5xl mx-auto space-y-8">

                    {/* Change Password Modal */}
                    <ChangePasswordModal
                        isOpen={isChangePasswordOpen}
                        onClose={() => setIsChangePasswordOpen(false)}
                    />

                    {/* Profile Header */}
                    <Card className="relative overflow-hidden !p-0 !rounded-[2.5rem] border-0 shadow-2xl shadow-muted/10">
                        <div className="h-40 bg-gradient-to-r from-primary to-accent" />
                        <div className="px-10 pb-10">
                            <div className="relative flex flex-col md:flex-row justify-between items-end -mt-16 mb-6 gap-4">
                                <div className="relative">
                                    <div className="w-32 h-32 rounded-3xl bg-surface p-1.5 shadow-xl rotate-3">
                                        <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center text-primary">
                                            <User className="w-12 h-12" />
                                        </div>
                                    </div>
                                    <div className="absolute -bottom-3 -right-3 bg-surface p-1.5 rounded-full shadow-md z-10">
                                        <Badge variant="primary" className="border-0 shadow-sm !px-3 !py-1"><Shield className="w-3.5 h-3.5 mr-1" /> {user.role}</Badge>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    {user.role === 'PASSENGER' && !isEditing && (
                                        <Button
                                            variant="accent"
                                            className="!rounded-2xl"
                                            onClick={() => navigate('/driver-details')}
                                            icon={Car}
                                        >
                                            Apply as Driver
                                        </Button>
                                    )}
                                    {!isEditing ? (
                                        <>
                                            <Button variant="outline" className="!rounded-2xl" onClick={() => setIsChangePasswordOpen(true)} icon={Lock}>Change Password</Button>
                                            <Button variant="outline" className="!rounded-2xl" onClick={handleEditClick}>Edit Profile</Button>
                                            <Button variant="destructive" className="!rounded-2xl bg-red-50 text-red-600 hover:bg-red-100 border-red-100" onClick={handleLogout} icon={LogOut}>Logout</Button>
                                        </>
                                    ) : (
                                        <>
                                            <Button variant="outline" className="!rounded-2xl text-red-500 hover:text-red-700 hover:bg-red-50" onClick={handleCancelEdit}>Cancel</Button>
                                            <Button
                                                className="!rounded-2xl"
                                                onClick={handleSave}
                                                isLoading={loading}
                                                icon={CheckCircle}
                                            >
                                                Save Changes
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-10">
                                <div>
                                    {isEditing ? (
                                        <div className="space-y-4 mb-6">
                                            <div>
                                                <label className="text-sm font-bold text-muted ml-1 mb-1 block">Full Name</label>
                                                <input
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 rounded-xl bg-background border border-muted/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-bold text-main"
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <h1 className="text-4xl font-display font-bold text-main mb-2">{user.firstName} {user.lastName}</h1>
                                            <p className="text-muted mb-6 font-medium">Member since 2024</p>
                                        </>
                                    )}

                                    <div className="space-y-3 text-sm text-muted font-medium">
                                        <div className="flex items-center gap-3 bg-background p-3 rounded-xl w-fit">
                                            <Mail className="w-4 h-4 text-primary" />
                                            {user.email}
                                        </div>
                                        {isEditing ? (
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        name="phoneNumber"
                                                        value={formData.phoneNumber}
                                                        onChange={handleChange}
                                                        placeholder="Phone Number"
                                                        className="w-full px-4 py-3 rounded-xl bg-background border border-muted/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                                    />
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        name="address"
                                                        value={formData.address}
                                                        onChange={handleChange}
                                                        placeholder="Address"
                                                        className="w-full px-4 py-3 rounded-xl bg-background border border-muted/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex items-center gap-3 bg-background p-3 rounded-xl w-fit">
                                                    <MapPin className="w-4 h-4 text-primary" />
                                                    {user.address || 'Location not set'}
                                                </div>
                                                {/* Display Phone Number if available */}
                                                {user.contactNumber && (
                                                    <div className="flex items-center gap-3 bg-background p-3 rounded-xl w-fit">
                                                        <span className="text-primary font-bold">📞</span>
                                                        {user.contactNumber}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <StatBox value="4.9" label="Avg Rating" icon={Star} color="text-amber-500 bg-amber-50" />
                                    <StatBox value="12" label="Rides" icon={User} color="text-primary bg-primary/10" />
                                    <StatBox value="100%" label="Response Rate" icon={CheckCircle} color="text-green-500 bg-green-50" />
                                    <StatBox value="45kg" label="CO2 Saved" icon={Shield} color="text-emerald-500 bg-emerald-50" />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Can add reviews/verification here later */}
                    </div>

                </div>
            </DashboardLayout>
        </ErrorBoundary>
    );
};

const StatBox = ({ value, label, icon: IconComponent, color }) => (
    <div className="bg-surface border border-muted/20 p-5 rounded-3xl shadow-sm flex flex-col items-center justify-center">
        <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center mb-2`}>
            <IconComponent className="w-5 h-5" />
        </div>
        <div className="text-2xl font-bold text-main">{value}</div>
        <div className="text-xs text-muted font-bold uppercase tracking-wider">{label}</div>
    </div>
);

export default Profile;
