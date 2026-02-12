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
        <div className={`flex flex-col gap-2 ${containerClassName}`}>
            {label && (
                <label className="text-sm font-bold text-main/80 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                <input
                    className={`
            w-full px-4 py-3.5 rounded-xl border-2 bg-background transition-all duration-300 outline-none font-medium
            placeholder:text-muted/40 placeholder:font-normal
            ${Icon ? 'pl-11' : ''}
            ${error
                            ? 'border-danger/50 focus:border-danger focus:ring-4 focus:ring-danger/10'
                            : 'border-muted/20 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-muted/40'}
            ${className}
          `}
                    {...props}
                />
                {Icon && (
                    <div className={`absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-300 ${error ? 'text-danger/70' : 'text-muted group-focus-within:text-primary'}`}>
                        <Icon className="w-5 h-5" />
                    </div>
                )}
            </div>
            {error && (
                <span className="text-sm text-danger font-medium ml-1 mt-0.5 flex items-center gap-1">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
