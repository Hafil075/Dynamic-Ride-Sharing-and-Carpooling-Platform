import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Car, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import carpoolingImg from '../assets/carpooling.jpg';


const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error when user types
        if (error) setError('');
    };

    const location = useLocation();
    const from = location.state?.from?.pathname || '/dashboard';

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await login(formData);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.message || 'Failed to login. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-background/50">

            {/* Visual Side */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
                <div className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay" style={{ backgroundImage: `url(${carpoolingImg})` }} />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-black/80" />

                <div className="relative z-10 text-white max-w-lg space-y-8">
                    <Link to="/" className="inline-block">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/20 mb-4 shadow-xl">
                            <Car className="w-8 h-8 text-white" />
                        </div>
                    </Link>
                    <h2 className="text-5xl font-display font-bold leading-[1.1]">
                        Welcome back, <br /> traveler!
                    </h2>
                    <p className="text-xl text-white/80 leading-relaxed">
                        Ready for your next adventure? Sign in to connect with your favorite carpooling community.
                    </p>

                    <div className="pt-4 flex gap-4">
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 w-full transform hover:scale-105 transition-transform duration-300">
                            <div className="text-3xl font-bold mb-1">4.9/5</div>
                            <div className="text-white/60 text-sm font-medium">Community Rating</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 w-full transform hover:scale-105 transition-transform duration-300">
                            <div className="text-3xl font-bold mb-1">100%</div>
                            <div className="text-white/60 text-sm font-medium">Secure Payment</div>
                        </div>
                    </div>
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
                        <div className="flex justify-between items-center lg:block mb-6 lg:mb-8">
                            <Link to="/" className="lg:hidden inline-flex items-center gap-2 text-primary font-bold text-xl">
                                <div className="bg-primary p-1.5 rounded-lg">
                                    <Car className="w-5 h-5 text-white" />
                                </div>
                                RideShare
                            </Link>
                            <Link to="/" className="text-sm font-bold text-muted hover:text-primary transition-colors flex items-center gap-1">
                                <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
                            </Link>
                        </div>
                        <h1 className="text-3xl font-display font-bold text-main mb-2">Sign In</h1>
                        <p className="text-muted">
                            Please enter your details to continue.
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-5">
                            <Input
                                type="email"
                                name="email"
                                label="Email Address"
                                placeholder="you@email.com"
                                icon={Mail}
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="!rounded-2xl !bg-background border-transparent focus:bg-surface transition-colors"
                            />
                            <div>
                                <Input
                                    type="password"
                                    name="password"
                                    label="Password"
                                    placeholder="••••••••"
                                    icon={Lock}
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="!rounded-2xl !bg-background border-transparent focus:bg-surface transition-colors"
                                />
                                <div className="flex justify-end mt-2">
                                    <a href="#" className="text-sm font-bold text-primary hover:text-primary">Forgot password?</a>
                                </div>

                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full justify-center text-lg py-4 !rounded-2xl shadow-primary/25"
                            isLoading={loading}
                            icon={ArrowRight}
                        >
                            Log In
                        </Button>
                        <div className="text-center mt-6 text-sm">
                            <span className="text-muted">Don't have an account?</span> <Link to="/register" className="text-primary font-bold hover:underline">Sign up</Link>
                        </div>

                    </form>

                </motion.div>
            </div>
        </div>
    );
};

export default Login;
