import React from 'react';

const Input = ({ label, id, error, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-slate-600 ml-1"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                {...props}
                className={`
                    w-full 
                    bg-white 
                    border border-slate-200 
                    rounded-lg 
                    px-4 py-2.5 
                    text-slate-900 
                    placeholder:text-slate-400 
                    focus:outline-none 
                    focus:border-primary-500 
                    focus:ring-2 focus:ring-primary-500/30 
                    transition-all 
                    ${className}
                `}
            />

            {error && (
                <span className="text-xs text-red-500 ml-1">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
