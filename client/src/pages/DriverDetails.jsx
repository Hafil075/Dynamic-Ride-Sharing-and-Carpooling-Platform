import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, CreditCard, Calendar, FileText, CheckCircle, AlertCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { submitDriverDetails } from '../services/api';
import { useAuth } from '../context/AuthContext';

const DriverDetails = () => {
    const navigate = useNavigate();
    const { updateUser: updateAuthUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        panNumber: '',
        carName: '',
        carMake: '',
        vehicleNumber: '',
        rcNumber: '',
        rcExpiry: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        if (error) setError('');
    };

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            console.log('Submitting driver details:', formData);
            const response = await submitDriverDetails(formData);
            console.log('Submission response:', response);

            console.log('Updating user profile...');
            const updatedUser = await updateAuthUser(); // calling context function
            console.log('Updated user:', updatedUser);

            navigate('/dashboard');
        } catch (err) {
            console.error('Driver submission error:', err);
            const errorMsg = err.response?.data?.message || err.response?.data?.error || 'Failed to submit details. Please try again.';
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center mb-10">
            {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-300 ${step === currentStep ? 'bg-accent text-white shadow-lg shadow-accent/30' :
                        step < currentStep ? 'bg-green-500 text-white' : 'bg-surface border border-muted/20 text-muted'
                        }`}>
                        {step < currentStep ? <CheckCircle className="w-6 h-6" /> : step}
                    </div>
                    {step < 3 && (
                        <div className={`w-16 h-1 mx-2 rounded-full transition-colors duration-300 ${step < currentStep ? 'bg-green-500' : 'bg-muted/20'
                            }`} />
                    )}
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
            <div className="w-full max-w-2xl bg-surface p-8 sm:p-12 rounded-[2.5rem] shadow-xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-display font-bold text-main mb-2">Driver Application</h1>
                    <p className="text-muted">Step {currentStep} of 3</p>
                </div>

                {renderStepIndicator()}

                {error && (
                    <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Step 1: Personal Info */}
                    {currentStep === 1 && (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="text-center mb-6">
                                <h2 className="text-xl font-bold text-main">Personal Information</h2>
                                <p className="text-sm text-muted">Please provide your government identification.</p>
                            </div>
                            <Input
                                type="text"
                                name="panNumber"
                                label="PAN Number"
                                placeholder="ABCDE1234F"
                                required
                                value={formData.panNumber}
                                onChange={handleChange}
                                className="uppercase"
                                icon={CreditCard}
                            />
                        </div>
                    )}

                    {/* Step 2: Vehicle Basic */}
                    {currentStep === 2 && (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="text-center mb-6">
                                <h2 className="text-xl font-bold text-main">Vehicle Details</h2>
                                <p className="text-sm text-muted">Tell us about your car.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    type="text"
                                    name="carMake"
                                    label="Car Make"
                                    placeholder="Toyota"
                                    required
                                    value={formData.carMake}
                                    onChange={handleChange}
                                    icon={Car}
                                />
                                <Input
                                    type="text"
                                    name="carName"
                                    label="Car Model"
                                    placeholder="Camry"
                                    required
                                    value={formData.carName}
                                    onChange={handleChange}
                                    icon={Car}
                                />
                                <Input
                                    type="text"
                                    name="vehicleNumber"
                                    label="License Plate"
                                    placeholder="KA-01-AB-1234"
                                    required
                                    value={formData.vehicleNumber}
                                    onChange={handleChange}
                                    className="uppercase md:col-span-2"
                                    icon={FileText}
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 3: Documents */}
                    {currentStep === 3 && (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="text-center mb-6">
                                <h2 className="text-xl font-bold text-main">Registration Documents</h2>
                                <p className="text-sm text-muted">Verify your vehicle ownership.</p>
                            </div>
                            <Input
                                type="text"
                                name="rcNumber"
                                label="RC Number"
                                placeholder="RC123456789"
                                required
                                value={formData.rcNumber}
                                onChange={handleChange}
                                icon={FileText}
                            />
                            <Input
                                type="date"
                                name="rcExpiry"
                                label="RC Expiry Date"
                                required
                                value={formData.rcExpiry}
                                onChange={handleChange}
                                icon={Calendar}
                            />
                        </div>
                    )}

                    <div className="flex gap-4 pt-4">
                        {currentStep > 1 && (
                            <Button
                                type="button"
                                onClick={prevStep}
                                variant="outline"
                                className="flex-1"
                                icon={ChevronLeft}
                            >
                                Back
                            </Button>
                        )}

                        {currentStep === 1 && (
                            <Button
                                type="button"
                                onClick={() => navigate('/profile')}
                                variant="outline"
                                className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                            >
                                Cancel
                            </Button>
                        )}

                        {currentStep < 3 ? (
                            <Button
                                type="button"
                                onClick={nextStep}
                                variant="primary" // Changed from accent to primary for steps
                                className="flex-1"
                                icon={ChevronRight}
                            >
                                Next Step
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                className="flex-1 shadow-accent/20"
                                variant="accent"
                                isLoading={loading}
                                icon={CheckCircle}
                            >
                                Submit Application
                            </Button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DriverDetails;
