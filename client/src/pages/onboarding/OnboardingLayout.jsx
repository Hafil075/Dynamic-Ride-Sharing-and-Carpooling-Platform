import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Check, User, FileText, Car } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { onboardingService } from '../../services/onboarding';

const OnboardingLayout = () => {
    const { user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(true);

    const steps = [
        { id: 1, label: 'Personal Details', icon: User, path: '/onboarding/personal' },
        { id: 2, label: 'KYC & Identity', icon: FileText, path: '/onboarding/kyc' },
        { id: 3, label: 'Vehicle Details', icon: Car, path: '/onboarding/vehicle' } // Only for drivers
    ];

    const filteredSteps = user?.role === 'DRIVER'
        ? steps
        : steps.filter(s => s.id !== 3);

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                // Determine current path and set step
                const currentPath = location.pathname;
                const step = steps.find(s => s.path === currentPath);
                if (step) {
                    setCurrentStep(step.id);
                }

                // TODO: Fetch backend status to redirect if user tries to jump steps?
                // For now, let's rely on frontend navigation flow.
            } catch (error) {
                console.error("Error fetching onboarding status", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStatus();
    }, [location.pathname, user]);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="min-h-screen bg-background flex flex-col items-center pt-10 pb-20 px-4">

            <div className="w-full max-w-2xl bg-surface p-8 sm:p-10 rounded-[2rem] shadow-xl shadow-muted/10 border border-white/20">

                {/* Stepper Logic Moved Here */}
                <div className="mb-12">
                    <div className="flex justify-between items-center relative">
                        {/* Progress Bar Background */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-muted/30 -z-10 rounded-full"></div>

                        {/* Active Progress Bar */}
                        <div
                            className="absolute top-1/2 left-0 h-1 bg-primary -z-10 rounded-full transition-all duration-500"
                            style={{ width: `${((currentStep - 1) / (filteredSteps.length - 1)) * 100}%` }}
                        ></div>

                        {filteredSteps.map((step, index) => {
                            const isActive = step.id === currentStep;
                            const isCompleted = step.id < currentStep;

                            return (
                                <div key={step.id} className="flex flex-col items-center relative group">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 bg-surface
                                            ${isActive ? 'border-primary text-primary shadow-lg shadow-primary/25 scale-110' :
                                                isCompleted ? 'border-primary bg-primary text-white' : 'border-muted text-muted'}
                                        `}
                                    >
                                        {isCompleted ? <Check className="w-5 h-5" /> : step.id}
                                    </div>
                                    <span className={`absolute -bottom-8 text-xs font-bold whitespace-nowrap transition-colors duration-300 ${isActive ? 'text-primary' : 'text-muted'}`}>
                                        {step.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <Outlet />
            </div>
        </div>
    );
};

export default OnboardingLayout;
