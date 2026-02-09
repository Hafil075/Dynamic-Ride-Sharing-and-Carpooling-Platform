import React from 'react';

const Input = ({
    label,
    error,
    icon: Icon,
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
            {label && (
                <label className="text-sm font-medium text-main ml-1">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    className={`
            w-full px-4 py-3 rounded-xl border-2 bg-background transition-all duration-200 outline-none
            placeholder:text-muted/60
            ${Icon ? 'pl-11' : ''}
            ${error
                            ? 'border-danger focus:border-danger focus:ring-4 focus:ring-danger/10'
                            : 'border-muted/20 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-muted/40'}
            ${className}
          `}
                    {...props}
                />
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
                        <Icon className="w-5 h-5" />
                    </div>
                )}
            </div>
            {error && (
                <span className="text-sm text-danger ml-1 mt-0.5">{error}</span>
            )}
        </div>
    );
};

export default Input;
