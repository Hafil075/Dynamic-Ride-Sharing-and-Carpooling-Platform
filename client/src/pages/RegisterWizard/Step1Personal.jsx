import React from 'react';
import { User, Mail, Phone, Car, Users, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';

const Step1Personal = ({ formData, handleChange, role, setRole }) => {
    return (
        <div className="space-y-6">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-main">Personal Details</h2>
                <p className="text-muted text-sm mt-1">Tell us a bit about yourself</p>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-bold text-main/80 ml-1">Role Selection</label>
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => setRole('PASSENGER')}
                        className={`flex-1 py-3 rounded-xl border-2 transition-all font-bold tracking-wide ${role === 'PASSENGER'
                                ? 'bg-primary/10 border-primary text-primary'
                                : 'bg-background border-muted/20 text-muted hover:border-primary/50'
                            }`}
                    >
                        Passenger
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole('DRIVER')}
                        className={`flex-1 py-3 rounded-xl border-2 transition-all font-bold tracking-wide ${role === 'DRIVER'
                                ? 'bg-primary/10 border-primary text-primary'
                                : 'bg-background border-muted/20 text-muted hover:border-primary/50'
                            }`}
                    >
                        Driver
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    icon={User}
                    required
                />
                <Input
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    icon={User}
                    required
                />
            </div>

            <div className="space-y-5">
                <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john.doe@example.com"
                    icon={Mail}
                    required
                />

                <Input
                    label="Phone Number"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    icon={Phone}
                    required
                />
            </div>
        </div>
    );
};

export default Step1Personal;
