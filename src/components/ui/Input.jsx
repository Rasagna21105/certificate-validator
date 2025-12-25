import React from 'react';

const Input = ({ label, id, error, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-1.5">
            {label && <label htmlFor={id} className="text-sm font-medium text-gray-400 ml-1">{label}</label>}
            <input
                id={id}
                className={`w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all ${className}`}
                {...props}
            />
            {error && <span className="text-xs text-red-400 ml-1">{error}</span>}
        </div>
    );
};

export default Input;
