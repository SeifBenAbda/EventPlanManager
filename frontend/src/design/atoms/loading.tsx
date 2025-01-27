import React from 'react';

interface LoadingProps {
    size?: 'small' | 'medium' | 'large';
    color?: string;
}

const Loading: React.FC<LoadingProps> = ({ 
    size = 'medium', 
    color = 'border-blue-500' 
}) => {
    const sizeClasses = {
        small: 'w-6 h-6 border-2',
        medium: 'w-8 h-8 border-3',
        large: 'w-12 h-12 border-4'
    };

    return (
        <div className="flex justify-center items-center">
            <div
                className={`
                    ${sizeClasses[size]}
                    ${color}
                    border-t-transparent
                    rounded-full
                    animate-spin
                `}
                role="status"
                aria-label="loading"
            />
        </div>
    );
};

export default Loading;