import React from 'react';
import { GraduationCap } from 'lucide-react';
import Input from '../../components/common/Input';

const Step3Education = ({ formData, handleChange }) => {
    return (
        <div className="space-y-6">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-main">Education Details</h2>
                <p className="text-muted text-sm mt-1">Your academic background</p>
            </div>

            <div className="space-y-5">
                <Input
                    label="10th Marks (%)"
                    name="tenthMarks"
                    value={formData.tenthMarks}
                    onChange={handleChange}
                    placeholder="e.g. 85.5"
                    icon={GraduationCap}
                    required
                    type="number"
                    step="0.01"
                />

                <Input
                    label="12th Marks (%)"
                    name="twelfthMarks"
                    value={formData.twelfthMarks}
                    onChange={handleChange}
                    placeholder="e.g. 88.0"
                    icon={GraduationCap}
                    required
                    type="number"
                    step="0.01"
                />

                <Input
                    label="UG Marks (CGPA or %)"
                    name="ugMarks"
                    value={formData.ugMarks}
                    onChange={handleChange}
                    placeholder="e.g. 8.5 or 75.0"
                    icon={GraduationCap}
                    required
                    type="number"
                    step="0.01"
                />
            </div>
        </div>
    );
};

export default Step3Education;
