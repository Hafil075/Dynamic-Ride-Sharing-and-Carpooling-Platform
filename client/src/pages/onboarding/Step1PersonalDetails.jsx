import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, ArrowRight } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { onboardingService } from '../../services/onboarding';

const Step1PersonalDetails = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        city: '',
        state: '',
        addressLine1: '',
        addressLine2: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onboardingService.savePersonalDetails(formData);
            navigate('/onboarding/kyc');
        } catch (error) {
            console.error("Failed to save details", error);
            // Optionally show error toast
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-display font-bold text-main">Personal Details</h2>
                <p className="text-muted text-sm">Let us know deeper about you.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        icon={User}
                        placeholder="John"
                        className="!rounded-xl"
                    />
                    <Input
                        label="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        icon={User}
                        placeholder="Doe"
                        className="!rounded-xl"
                    />
                </div>

                <Input
                    label="Address Line 1"
                    name="addressLine1"
                    value={formData.addressLine1}
                    onChange={handleChange}
                    required
                    icon={MapPin}
                    placeholder="123 Main St"
                    className="!rounded-xl"
                />

                <Input
                    label="Address Line 2 (Optional)"
                    name="addressLine2"
                    value={formData.addressLine2}
                    onChange={handleChange}
                    icon={MapPin}
                    placeholder="Apt 4B"
                    className="!rounded-xl"
                />

                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="City"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        icon={MapPin}
                        placeholder="New York"
                        className="!rounded-xl"
                    />
                    <Input
                        label="State"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        icon={MapPin}
                        placeholder="NY"
                        className="!rounded-xl"
                    />
                </div>

                <div className="pt-4 flex justify-end">
                    <Button
                        type="submit"
                        isLoading={loading}
                        className="bg-primary hover:bg-primary/90 px-8 rounded-xl shadow-lg shadow-primary/20"
                        icon={ArrowRight}
                    >
                        Next Step
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default Step1PersonalDetails;
