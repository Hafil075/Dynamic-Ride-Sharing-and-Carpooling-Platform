import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/common/Button';
import Stepper from '../../components/Stepper/Stepper';
import Step1Personal from './Step1Personal';
import Step2Address from './Step2Address';
import Step3Education from './Step3Education';
import Step4Document from './Step4Document';
import { useAuth } from '../../context/AuthContext';
import navDriverImg from '../../assets/nav_driver.png';

const RegisterWizard = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [role, setRole] = useState('PASSENGER');
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    // Unified form data state
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        contactNumber: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        pincode: '',
        tenthMarks: '',
        twelfthMarks: '',
        ugMarks: '',
        documentType: 'AADHAAR',
        documentNumber: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDocumentTypeChange = (type) => {
        setFormData({ ...formData, documentType: type });
    };

    const nextStep = () => {
        setCurrentStep(prev => prev + 1);
    };

    const prevStep = () => {
        setCurrentStep(prev => prev - 1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const payload = {
            ...formData,
            role: role
        };

        try {
            await register(payload);
            // Show success modal
            setShowSuccessModal(true);
        } catch (err) {
            setError(err.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    const steps = ['Personal', 'Address', 'Education', 'Verify'];

    return (
        <div className="min-h-screen flex bg-background/50">

            {/* Success Modal */}
            <AnimatePresence>
                {showSuccessModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-surface rounded-[2rem] shadow-2xl p-10 max-w-md w-full text-center"
                        >
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-14 h-14 text-green-600" />
                            </div>

                            <h2 className="text-3xl font-display font-bold text-main mb-4">
                                Registration Successful!
                            </h2>
                            <p className="text-muted mb-2">
                                Your account has been created successfully.
                            </p>
                            <p className="text-sm text-muted mb-8">
                                Please wait for admin approval. Once approved, you will receive your login credentials.
                            </p>
                            <Button
                                onClick={() => navigate('/login')}
                                className="w-full !rounded-2xl !py-4"
                                icon={LogIn}
                            >
                                Go to Login
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Form Side */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 order-2 lg:order-1 relative">
                <div className="w-full max-w-xl bg-surface p-8 sm:p-10 md:p-12 rounded-[2.5rem] shadow-2xl shadow-muted/10 border border-white/20 relative z-10">
                    <div className="mb-6">
                        <button
                            onClick={() => navigate('/')}
                            className="text-sm font-bold text-muted hover:text-primary transition-colors flex items-center gap-1"
                        >
                            <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
                        </button>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-display font-bold text-main mb-2 text-center">Create Account</h1>

                    <div className="mb-8">
                        <Stepper currentStep={currentStep} steps={steps} />
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={currentStep === 4 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
                        <div className="min-h-[300px] py-4">
                            <AnimatePresence mode='wait'>
                                <motion.div
                                    key={currentStep}
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {currentStep === 1 && <Step1Personal formData={formData} handleChange={handleChange} role={role} setRole={setRole} />}
                                    {currentStep === 2 && <Step2Address formData={formData} handleChange={handleChange} />}
                                    {currentStep === 3 && <Step3Education formData={formData} handleChange={handleChange} />}
                                    {currentStep === 4 && <Step4Document formData={formData} handleChange={handleChange} handleDocumentTypeChange={handleDocumentTypeChange} />}
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="flex gap-4 mt-8 pt-6 border-t border-border">
                            {currentStep > 1 && (
                                <Button
                                    type="button"
                                    onClick={prevStep}
                                    variant="secondary"
                                    className="flex-1 !rounded-2xl"
                                    icon={ArrowLeft}
                                >
                                    Back
                                </Button>
                            )}

                            <Button
                                type="submit"
                                className="flex-1 !rounded-2xl"
                                isLoading={loading}
                                icon={ArrowRight}
                            >
                                {currentStep === 4 ? "Submit Registration" : "Next Step"}
                            </Button>
                        </div>

                        <div className="text-center mt-6 text-sm">
                            <span className="text-muted">Already have an account?</span>{' '}
                            <button onClick={() => navigate('/login')} className="text-primary hover:underline font-bold">
                                Log in
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Visual Side */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12 order-1 lg:order-2">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={{ backgroundImage: `url(${navDriverImg})` }} />
                <div className="absolute inset-0 bg-gradient-to-bl from-primary/90 to-accent/90" />
                <div className="relative z-10 text-white max-w-lg space-y-8">
                    <h2 className="text-5xl font-display font-bold leading-[1.1]">
                        Drive specific.<br />Join the network.
                    </h2>
                    <p className="text-xl text-white/80 leading-relaxed">
                        Complete your profile to get started.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterWizard;
