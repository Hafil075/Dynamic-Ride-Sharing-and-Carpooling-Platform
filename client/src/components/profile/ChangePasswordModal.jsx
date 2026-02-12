import React, { useState, useEffect } from 'react';
import { X, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../common/Button';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ChangePasswordModal = ({ isOpen, onClose, isForced = false }) => {
    const { changePassword } = useAuth(); // Use context for state update on first login
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('');
            setError(null);
            setSuccess(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match");
            return;
        }

        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters long");
            return;
        }

        setLoading(true);
        try {
            if (isForced) {
                // Use context method which updates the user state (firstLogin: false)
                // and calls the endpoint that doesn't need old password
                await changePassword(newPassword);
            } else {
                // Use direct API for standard update with old password verification
                await api.updatePassword({ oldPassword, newPassword });
            }

            setSuccess(true);
            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (err) {
            setError(err.message || "Failed to update password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-surface w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-6 border-b border-muted/10 flex justify-between items-center bg-background/50">
                    <h2 className="text-xl font-display font-bold text-main flex items-center gap-2">
                        <Lock className="w-5 h-5 text-primary" />
                        {isForced ? "Set New Password" : "Change Password"}
                    </h2>
                    {!isForced && (
                        <button onClick={onClose} className="p-2 hover:bg-muted/10 rounded-full transition-colors">
                            <X className="w-5 h-5 text-muted" />
                        </button>
                    )}
                </div>

                <div className="p-6">
                    {isForced && !success && (
                        <div className="mb-6 p-4 bg-amber-50 border border-amber-100 text-amber-800 rounded-xl text-sm">
                            Please set a new secure password to continue accessing your account.
                        </div>
                    )}

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 text-sm font-medium">
                            <AlertCircle className="w-4 h-4" />
                            {error}
                        </div>
                    )}

                    {success ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold text-main">Password Updated!</h3>
                            <p className="text-muted text-sm">Your password has been changed successfully.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!isForced && (
                                <div>
                                    <label className="block text-sm font-bold text-muted mb-1 ml-1">Current Password</label>
                                    <input
                                        type="password"
                                        value={oldPassword}
                                        onChange={(e) => setOldPassword(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-background border border-muted/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium"
                                        placeholder="Enter current password"
                                        required
                                    />
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-bold text-muted mb-1 ml-1">New Password</label>
                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-background border border-muted/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium"
                                    placeholder="Enter new password"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-muted mb-1 ml-1">Confirm New Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-background border border-muted/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium"
                                    placeholder="Confirm new password"
                                    required
                                />
                            </div>

                            <div className="pt-2 flex gap-3">
                                {!isForced && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="flex-1 !rounded-xl"
                                        onClick={onClose}
                                    >
                                        Cancel
                                    </Button>
                                )}
                                <Button
                                    type="submit"
                                    className="flex-1 !rounded-xl"
                                    isLoading={loading}
                                    icon={CheckCircle}
                                >
                                    Update Password
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChangePasswordModal;
