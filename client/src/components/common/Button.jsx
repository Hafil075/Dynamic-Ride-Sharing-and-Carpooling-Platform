import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const variants = {
    primary: 'bg-primary text-white hover:opacity-90 shadow-xl shadow-primary/20 active:translate-y-0.5',
    secondary: 'bg-secondary text-white hover:opacity-90 shadow-xl shadow-secondary/20 active:translate-y-0.5',
    outline: 'border-2 border-muted/20 text-muted hover:border-primary hover:text-primary active:translate-y-0.5',
    ghost: 'text-muted hover:bg-primary/10 hover:text-primary',
    danger: 'bg-danger text-white hover:opacity-90 shadow-xl shadow-danger/20 active:translate-y-0.5',
};

const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    icon: 'p-3',
};

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    isLoading = false,
    icon: Icon,
    ...props
}) => {
    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            whileHover={{ scale: 1.02 }}
            className={`
        relative inline-flex items-center justify-center font-bold tracking-wide rounded-full transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
            ) : Icon ? (
                <Icon className={`w-5 h-5 ${children ? 'mr-2' : ''}`} />
            ) : null}
            {children}
        </motion.button>
    );
};

export default Button;
