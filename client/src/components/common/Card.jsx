import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
    children,
    className = '',
    hover = false,
    glass = false,
    ...props
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`
        rounded-2xl border border-muted/10 p-6
        ${glass ? 'bg-surface/80 backdrop-blur-xl border-surface/20' : 'bg-surface shadow-xl shadow-muted/10'}
        ${hover ? 'hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300' : ''}
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
