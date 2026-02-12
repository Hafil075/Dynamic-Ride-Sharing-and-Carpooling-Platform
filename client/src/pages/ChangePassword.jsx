import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import carpoolingImg from '../assets/carpooling.jpg'; // Reusing the same image or a new one

const ChangePassword = () => {
    const navigate = useNavigate();
    const { changePassword } = useAuth(); // We need to add this to AuthContext
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        newPassword: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.newPassword !== formData.confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        if (formData.newPassword.length < 8) {
            setError("Password must be at least 8 characters long");
            setLoading(false);
            return;
        }

        try {
            await changePassword(formData.newPassword);
            navigate('/dashboard'); // or wherever appropriate
        } catch (err) {
            setError(err.message || 'Failed to change password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-background/50">

            {/* Visual Side - Keeping consistent with Login */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
                <div className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay" style={{ backgroundImage: `url(${carpoolingImg})` }} />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-black/80" />

                <div className="relative z-10 text-white max-w-lg space-y-8">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/20 mb-4 shadow-xl">
                        <ShieldCheck className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-5xl font-display font-bold leading-[1.1]">
                        Secure your <br /> account
                    </h2>
                    <p className="text-xl text-white/80 leading-relaxed">
                        Please update your password to continue using the platform safely.
                    </p>
                </div>
            </div>

            {/* Form Side */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md bg-surface p-10 rounded-[2.5rem] shadow-2xl shadow-muted/10"
                >
                    <div className="text-center lg:text-left mb-8">
                        <h1 className="text-3xl font-display font-bold text-main mb-2">Change Password</h1>
                        <p className="text-muted">
                            Action Required: Set a new password for security.
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-5">
                            <Input
                                type="password"
                                name="newPassword"
                                label="New Password"
                                placeholder="••••••••"
                                icon={Lock}
                                required
                                value={formData.newPassword}
                                onChange={handleChange}
                                className="!rounded-2xl !bg-background border-transparent focus:bg-surface transition-colors"
                            />
                            <Input
                                type="password"
                                name="confirmPassword"
                                label="Confirm Password"
                                placeholder="••••••••"
                                icon={Lock}
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="!rounded-2xl !bg-background border-transparent focus:bg-surface transition-colors"
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full justify-center text-lg py-4 !rounded-2xl shadow-primary/25"
                            isLoading={loading}
                            icon={ArrowRight}
                        >
                            Update Password
                        </Button>
                    </form>

                </motion.div>
            </div>
        </div>
    );
};

export default ChangePassword;
