import React from 'react';
import { FileText, CreditCard, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';

const Step4Document = ({ formData, handleChange, handleDocumentTypeChange }) => {
    return (
        <div className="space-y-6">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-main">Identity Verification</h2>
                <p className="text-muted text-sm mt-1">Secure identification protocol</p>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-bold text-main/80 ml-1">Document Type</label>
                <div className="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={() => handleDocumentTypeChange('AADHAAR')}
                        className={`relative group flex flex-col items-center justify-center gap-3 py-6 px-4 rounded-2xl border-2 transition-all duration-300 ${formData.documentType === 'AADHAAR'
                                ? 'bg-primary/5 border-primary text-primary shadow-lg shadow-primary/10'
                                : 'bg-background border-muted/20 text-muted hover:border-primary/50 hover:bg-surface'
                            }`}
                    >
                        {formData.documentType === 'AADHAAR' && (
                            <div className="absolute top-3 right-3 text-primary">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                        )}
                        <div className={`p-3 rounded-full ${formData.documentType === 'AADHAAR' ? 'bg-primary/10' : 'bg-muted/10 group-hover:bg-primary/5'}`}>
                            <FileText className={`w-6 h-6 ${formData.documentType === 'AADHAAR' ? 'text-primary' : 'text-muted group-hover:text-primary'}`} />
                        </div>
                        <span className="font-bold tracking-wide">Aadhaar Card</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => handleDocumentTypeChange('PAN')}
                        className={`relative group flex flex-col items-center justify-center gap-3 py-6 px-4 rounded-2xl border-2 transition-all duration-300 ${formData.documentType === 'PAN'
                                ? 'bg-primary/5 border-primary text-primary shadow-lg shadow-primary/10'
                                : 'bg-background border-muted/20 text-muted hover:border-primary/50 hover:bg-surface'
                            }`}
                    >
                        {formData.documentType === 'PAN' && (
                            <div className="absolute top-3 right-3 text-primary">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                        )}
                        <div className={`p-3 rounded-full ${formData.documentType === 'PAN' ? 'bg-primary/10' : 'bg-muted/10 group-hover:bg-primary/5'}`}>
                            <CreditCard className={`w-6 h-6 ${formData.documentType === 'PAN' ? 'text-primary' : 'text-muted group-hover:text-primary'}`} />
                        </div>
                        <span className="font-bold tracking-wide">PAN Card</span>
                    </button>
                </div>
            </div>

            <Input
                label={formData.documentType === 'AADHAAR' ? "Aadhaar Number" : "PAN Number"}
                name="documentNumber"
                value={formData.documentNumber}
                onChange={handleChange}
                placeholder={formData.documentType === 'AADHAAR' ? "XXXX-XXXX-XXXX" : "ABCDE1234F"}
                icon={FileText}
                required
                className="font-mono tracking-wide"
            />

            <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl text-sm text-blue-700">
                <strong className="block mb-1">Verification Note</strong>
                Verification might take up to 24-48 hours. You will receive login credentials via email after approval.
            </div>
        </div>
    );
};

export default Step4Document;
