import React from 'react';
import AuthForm from '../components/AuthForm';
import { Search } from 'lucide-react';

const VerifierLogin = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <AuthForm
                role="verifier"
                title="Verifier"
                subtitle=""
                icon={Search}
                colorClass="text-emerald-600 bg-emerald-50 border-emerald-100"
            />
        </div>
    );
};

export default VerifierLogin;
