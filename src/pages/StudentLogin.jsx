import React from 'react';
import AuthForm from '../components/AuthForm';
import { GraduationCap } from 'lucide-react';

const StudentLogin = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <AuthForm
                role="student"
                title="Student"
                subtitle=""
                icon={GraduationCap}
                colorClass="text-purple-600 bg-purple-50 border-purple-100"
            />
        </div>
    );
};

export default StudentLogin;
