import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Stepper = ({ currentStep, steps }) => {
    return (
        <div className="w-full py-4 px-4">
            <div className="flex items-center justify-between relative">
                {/* Background Line */}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-muted/20 -z-10 rounded-full"></div>

                {/* Progress Line */}
                <div
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-primary -z-10 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isCompleted = currentStep > stepNumber;
                    const isActive = currentStep === stepNumber;

                    return (
                        <div key={index} className="flex flex-col items-center gap-3 relative z-10">
                            <motion.div
                                initial={false}
                                animate={{
                                    scale: isActive ? 1.2 : 1,
                                }}
                                transition={{ duration: 0.3 }}
                                className={`
                                    w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                                    border-2 shadow-sm transition-colors duration-300
                                    ${isActive || isCompleted
                                        ? 'bg-primary border-primary text-white'
                                        : 'bg-surface border-muted/30 text-muted'}
                                    ${isActive ? 'ring-4 ring-primary/10 shadow-lg shadow-primary/20' : ''}
                                `}
                            >
                                {isCompleted ? <Check className="w-5 h-5" /> : stepNumber}
                            </motion.div>
                            <span
                                className={`
                                    absolute -bottom-8 text-xs font-bold tracking-wide whitespace-nowrap transition-colors duration-300
                                    ${isActive ? 'text-primary' : 'text-muted/60'}
                                `}
                            >
                                {step}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Stepper;
