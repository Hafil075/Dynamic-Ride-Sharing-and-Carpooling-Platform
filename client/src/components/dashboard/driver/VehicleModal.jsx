import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Calendar, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import Input from '../../common/Input';
import Button from '../../common/Button';
import api from '../../../services/api';

const VehicleModal = ({ isOpen, onClose, vehicleToEdit = null, onSuccess }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        carName: '',
        carMake: '',
        vehicleNumber: '',
        rcNumber: '',
        rcExpiry: ''
    });

    useEffect(() => {
        if (vehicleToEdit) {
            setFormData({
                carName: vehicleToEdit.carName || '',
                carMake: vehicleToEdit.carMake || '',
                vehicleNumber: vehicleToEdit.vehicleNumber || '',
                rcNumber: vehicleToEdit.rcNumber || '',
                rcExpiry: vehicleToEdit.rcExpiry || ''
            });
        } else {
            setFormData({
                carName: '',
                carMake: '',
                vehicleNumber: '',
                rcNumber: '',
                rcExpiry: ''
            });
        }
        setError('');
    }, [vehicleToEdit, isOpen]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            if (vehicleToEdit) {
                await api.updateVehicle(vehicleToEdit.id, formData);
            } else {
                await api.addVehicle(formData);
            }
            onSuccess();
            onClose();
        } catch (err) {
            setError(err.message || 'Failed to save vehicle');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key="modal-backdrop"
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        key="modal-content"
                        className="bg-surface w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted/10 transition-colors"
                        >
                            <X className="w-6 h-6 text-muted" />
                        </button>

                        <div className="p-8">
                            <div className="text-center mb-6">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <Car className="w-6 h-6 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold text-main">
                                    {vehicleToEdit ? 'Edit Vehicle' : 'Add New Vehicle'}
                                </h2>
                            </div>

                            {error && (
                                <div className="bg-danger/10 text-danger px-4 py-3 rounded-xl flex items-center mb-6 text-sm">
                                    <AlertCircle className="w-4 h-4 mr-2" />
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="Car Make"
                                        name="carMake"
                                        placeholder="e.g. Toyota"
                                        value={formData.carMake}
                                        onChange={handleChange}
                                        required
                                    />
                                    <Input
                                        label="Car Name/Model"
                                        name="carName"
                                        placeholder="e.g. Camry"
                                        value={formData.carName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <Input
                                    label="Vehicle Number"
                                    name="vehicleNumber"
                                    placeholder="e.g. KA-01-AB-1234"
                                    value={formData.vehicleNumber}
                                    onChange={handleChange}
                                    icon={Car}
                                    required
                                />

                                <Input
                                    label="RC Number"
                                    name="rcNumber"
                                    placeholder="Registration Certificate Number"
                                    value={formData.rcNumber}
                                    onChange={handleChange}
                                    icon={FileText}
                                    required
                                />

                                <Input
                                    label="RC Expiry Date"
                                    name="rcExpiry"
                                    type="date"
                                    value={formData.rcExpiry}
                                    onChange={handleChange}
                                    icon={Calendar}
                                    required
                                />

                                <Button
                                    type="submit"
                                    className="w-full mt-2"
                                    isLoading={isLoading}
                                    icon={CheckCircle}
                                >
                                    {vehicleToEdit ? 'Update Vehicle' : 'Register Vehicle'}
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default VehicleModal;
