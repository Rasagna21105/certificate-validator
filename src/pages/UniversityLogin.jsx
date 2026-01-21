import React from 'react';
import AuthForm from '../components/AuthForm';
import { Building2 } from 'lucide-react';

const UniversityLogin = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <AuthForm
                role="university"
                title="University"
                subtitle=""
                icon={Building2}
                colorClass="text-blue-600 bg-blue-50 border-blue-100"
            />
        </div>
    );
};

export default UniversityLogin;
