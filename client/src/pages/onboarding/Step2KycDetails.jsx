import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Phone, ArrowRight, Shield } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { onboardingService } from '../../services/onboarding';

const Step2KycDetails = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        aadhaarNumber: '',
        panNumber: '',
        phoneNumber: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onboardingService.saveKycDetails(formData);
            if (user?.role === 'DRIVER') {
                navigate('/onboarding/vehicle');
            } else {
                await onboardingService.completeOnboarding(); // Passengers done here
                navigate('/onboarding/success');
            }
        } catch (error) {
            console.error("Failed to save KYC details", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-display font-bold text-main">Identity Verification</h2>
                <p className="text-muted text-sm">We need to verify your identity for safety.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl flex gap-3 text-blue-700 text-sm mb-6">
                    <Shield className="w-5 h-5 shrink-0" />
                    <p>Your data is encrypted and shared only with verified authorities if needed.</p>
                </div>

                <Input
                    label="Phone Number"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                    icon={Phone}
                    placeholder="9876543210"
                    className="!rounded-xl"
                />

                <Input
                    label="Aadhaar Number"
                    name="aadhaarNumber"
                    value={formData.aadhaarNumber}
                    onChange={handleChange}
                    required
                    icon={FileText}
                    placeholder="1234 5678 9012"
                    className="!rounded-xl"
                />

                <Input
                    label="PAN Number"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleChange}
                    required
                    icon={FileText}
                    placeholder="ABCDE1234F"
                    className="!rounded-xl"
                />

                <div className="pt-4 flex justify-end">
                    <Button
                        type="submit"
                        isLoading={loading}
                        className="bg-primary hover:bg-primary/90 px-8 rounded-xl shadow-lg shadow-primary/20"
                        icon={ArrowRight}
                    >
                        {user?.role === 'DRIVER' ? 'Next Step' : 'Finish'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default Step2KycDetails;
