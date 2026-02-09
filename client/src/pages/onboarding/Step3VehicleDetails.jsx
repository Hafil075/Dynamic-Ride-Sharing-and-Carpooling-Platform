import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, FileText, Calendar, ArrowRight } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { onboardingService } from '../../services/onboarding';

const Step3VehicleDetails = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        carMake: '',
        carName: '',
        vehicleNumber: '',
        rcNumber: '',
        rcExpiryDate: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onboardingService.saveVehicleDetails(formData);
            await onboardingService.completeOnboarding();
            navigate('/onboarding/success');
        } catch (error) {
            console.error("Failed to save vehicle details", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-display font-bold text-main">Vehicle Details</h2>
                <p className="text-muted text-sm">Tell us about your car.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Car Make"
                        name="carMake"
                        value={formData.carMake}
                        onChange={handleChange}
                        required
                        icon={Car}
                        placeholder="Toyota"
                        className="!rounded-xl"
                    />
                    <Input
                        label="Car Model"
                        name="carName"
                        value={formData.carName}
                        onChange={handleChange}
                        required
                        icon={Car}
                        placeholder="Camry"
                        className="!rounded-xl"
                    />
                </div>

                <Input
                    label="Vehicle Number"
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    required
                    icon={FileText}
                    placeholder="KA-01-AB-1234"
                    className="!rounded-xl uppercase"
                />

                <Input
                    label="RC Number"
                    name="rcNumber"
                    value={formData.rcNumber}
                    onChange={handleChange}
                    required
                    icon={FileText}
                    placeholder="RC123456789"
                    className="!rounded-xl"
                />

                <Input
                    label="RC Expiry Date"
                    name="rcExpiryDate"
                    type="date"
                    value={formData.rcExpiryDate}
                    onChange={handleChange}
                    required
                    icon={Calendar}
                    className="!rounded-xl"
                />

                <div className="pt-4 flex justify-end">
                    <Button
                        type="submit"
                        isLoading={loading}
                        className="bg-primary hover:bg-primary/90 px-8 rounded-xl shadow-lg shadow-primary/20"
                        icon={ArrowRight}
                    >
                        Finish Registration
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default Step3VehicleDetails;
