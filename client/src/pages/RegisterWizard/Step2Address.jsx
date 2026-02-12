import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import Input from '../../components/common/Input';

const Step2Address = ({ formData, handleChange }) => {
    return (
        <div className="space-y-6">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-main">Address Details</h2>
                <p className="text-muted text-sm mt-1">Where can we reach you?</p>
            </div>

            <div className="space-y-5">
                <Input
                    label="Address Line 1"
                    name="addressLine1"
                    value={formData.addressLine1}
                    onChange={handleChange}
                    placeholder="Apartment, Street Name"
                    icon={MapPin}
                    required
                />

                <Input
                    label="Address Line 2 (Optional)"
                    name="addressLine2"
                    value={formData.addressLine2}
                    onChange={handleChange}
                    placeholder="Landmark, Area, etc."
                    icon={MapPin}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Input
                        label="City"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="City"
                        icon={Navigation}
                        required
                    />
                    <Input
                        label="State"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="State"
                        icon={Navigation}
                        required
                    />
                </div>

                <Input
                    label="Pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="123456"
                    icon={Navigation}
                    required
                    maxLength={6}
                />
            </div>
        </div>
    );
};

export default Step2Address;
