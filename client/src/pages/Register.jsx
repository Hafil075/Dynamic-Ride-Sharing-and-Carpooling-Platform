import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Car, AlertCircle, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';


import navDriverImg from '../assets/nav_driver.png';


const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [role, setRole] = useState('passenger'); // 'passenger' or 'driver'
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        if (error) setError('');
    };

    const handleRoleChange = (newRole) => {
        setRole(newRole);
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            const payload = {
                name: "New User", // Placeholder for backend compatibility. Updated in Onboarding Step 1.
                email: formData.email,
                password: formData.password,
                phoneNumber: "",
                address: "",
                role: role.toUpperCase()
            };
            await register(payload);
            navigate('/onboarding');
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-background/50">

            {/* Form Side */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 order-2 lg:order-1 relative">

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md bg-surface p-10 rounded-[2.5rem] shadow-2xl shadow-muted/20"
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
                        <h1 className="text-3xl font-display font-bold text-main mb-2">Create Account</h1>
                        <p className="text-muted">
                            Join us! Are you driving or riding?
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-6">

                        {/* Role Selection Toggle */}
                        <div className="bg-background p-1.5 rounded-2xl flex relative">
                            <button
                                type="button"
                                onClick={() => handleRoleChange('passenger')}
                                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 z-10 ${role === 'passenger' ? 'bg-surface text-primary shadow-sm' : 'text-muted hover:text-main'
                                    }`}
                            >
                                <User className="w-4 h-4" /> Passenger
                            </button>
                            <button
                                type="button"
                                onClick={() => handleRoleChange('driver')}
                                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 z-10 ${role === 'driver' ? 'bg-surface text-accent shadow-sm' : 'text-muted hover:text-main'
                                    }`}
                            >
                                <Car className="w-4 h-4" /> Driver
                            </button>
                        </div>

                        <Input
                            type="text"
                            name="email" // Keeping generic name field for now as backend requires it, but we can send "New User" or partial name if we want, or just ask for Name here too. 
                            // WAIT. Backend "User" entity still has "name" (non-nullable). 
                            // But I refactored AuthService to use "request.getName()".
                            // If I don't send name, it might fail.
                            // The plan said "Step 0 ... Email, Password, Role". Not Name.
                            // But User entity needs name.
                            // I should probably ask for "Full Name" here as a basic identifier, or send a placeholder.
                            // Or refactor backend to allow name to be null (but I didn't change nullable).
                            // A User usually has a name. I'll ask for "Full Name" here to be safe and simple.
                            // Or I can just pass "User" and update it later.
                            // Let's ask for "Full Name" here as it's standard for Signup.
                            // The user request said "Step 1 - Personal Details ... First Name, Last Name".
                            // If I ask for Name here, I'm duplicating Step 1?
                            // No, Step 1 asks for First/Last. 
                            // I'll just send "New User" as placeholder if I don't ask for it, but that's ugly.
                            // Let's look at `AuthService.java` again.
                            // `User.builder().name(request.getName())...`
                            // If I don't send name, it's null? No, DTO field is null.
                            // User entity `name` is nullable=false. So it will fail.
                            // I MUST send a name.
                            // I will send "Valued User" or something, OR change backend to allow null name.
                            // Or better, just ask for Name here. But Step 1 asks for First/Last.
                            // I'll send email as name for now, or just a placeholder string.
                            // "Pending Registration".
                            // Or I can modify `AuthService` to set `name` = `email` if name is missing.
                            // I'll modify `AuthService`? No, I'm in frontend.
                            // I'll send `name: email` or `name: "User"` from frontend to satisfy backend.
                            // And Step 1 will overwrite it with First + Last.
                            // So I won't ask for name here. Only Email/Password/Role.
                            label="Email"
                            placeholder="you@email.com"
                            icon={Mail}
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="!rounded-2xl !bg-background border-transparent focus:bg-surface"
                        />

                        <Input
                            type="password"
                            name="password"
                            label="Password"
                            placeholder="Create a password"
                            icon={Lock}
                            required
                            value={formData.password}
                            onChange={handleChange}
                            className="!rounded-2xl !bg-background border-transparent focus:bg-surface"
                        />

                        <Input
                            type="password"
                            name="confirmPassword"
                            label="Confirm Password"
                            placeholder="Confirm password"
                            icon={Lock}
                            required
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="!rounded-2xl !bg-background border-transparent focus:bg-surface"
                        />

                        <Button
                            type="submit"
                            className={`w-full justify-center text-lg py-4 !rounded-2xl shadow-lg ${role === 'driver' ? 'bg-accent hover:bg-accent/90 shadow-accent/25' : 'bg-primary hover:bg-primary/90 shadow-primary/25'
                                }`}
                            isLoading={loading}
                            icon={ArrowRight}
                        >
                            Create Account
                        </Button>

                        <div className="text-center mt-6 text-sm">
                            <span className="text-muted">Already have an account?</span> <Link to="/login" className="text-primary font-bold hover:underline">Log in</Link>
                        </div>
                    </form>
                </motion.div>
            </div>

            {/* Visual Side */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12 order-1 lg:order-2">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{ backgroundImage: `url(${navDriverImg})` }} />
                <div className="absolute inset-0 bg-gradient-to-bl from-primary/90 to-accent/90" />

                <div className="relative z-10 text-white max-w-lg space-y-8">
                    <div className="w-20 h-2 bg-accent rounded-full mb-6"></div>
                    <h2 className="text-5xl font-display font-bold leading-[1.1]">
                        Join the movement. <br /> Drive safely.
                    </h2>
                    <p className="text-xl text-white/80 leading-relaxed">
                        Whether you are offering a seat or looking for one, you are part of the solution for a greener future.
                    </p>

                    <div className="space-y-4 pt-8">
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-colors">
                                <Car className="w-7 h-7 text-accent" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Verified Ecosystem</h3>
                                <p className="text-white/70 text-sm">Every profile is manually checked.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-colors">
                                <User className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Smart Matching</h3>
                                <p className="text-white/70 text-sm">Find the perfect travel companion instantly.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Register;
