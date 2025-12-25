import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Building2, GraduationCap, Search, ArrowRight } from 'lucide-react';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleNavigate = (role) => {
        navigate(`/login/${role}`);
    };

    const roles = [
        {
            id: 'university',
            title: 'University',
            description: '',
            icon: Building2,
            color: "text-blue-600",
            bg: "bg-blue-50",
            border: "border-blue-100",
            hover: "hover:border-blue-300 hover:shadow-blue-500/10",
            action: 'Issuer Portal'
        },
        {
            id: 'student',
            title: 'Student',
            description: '',
            icon: GraduationCap,
            color: "text-purple-600",
            bg: "bg-purple-50",
            border: "border-purple-100",
            hover: "hover:border-purple-300 hover:shadow-purple-500/10",
            action: 'Student Portal'
        },
        {
            id: 'verifier',
            title: 'Verifier',
            description: '',
            icon: Search,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
            hover: "hover:border-emerald-300 hover:shadow-emerald-500/10",
            action: 'Verification Portal'
        }
    ];

    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] gap-12 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] -z-10 animate-blob"></div>
            <div className="absolute top-[20%] -right-[10%] w-[400px] h-[400px] bg-purple-100/50 rounded-full blur-[100px] -z-10 animate-blob delay-200"></div>

            <div className="text-center space-y-6 max-w-3xl animate-slide-up z-10">

                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                    Academic Record validator
                </h1>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl animate-fade-in delay-200 z-10 px-4">
                {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                        <div
                            key={role.id}
                            className={`flex flex-col items-center text-center gap-6 group cursor-pointer border-2 bg-white rounded-3xl p-8 transition-all duration-300 shadow-sm hover:-translate-y-2 ${role.border} ${role.hover}`}
                            onClick={() => handleNavigate(role.id)}
                        >
                            <div className={`p-5 rounded-2xl ${role.bg} ${role.color} group-hover:scale-110 transition-transform duration-300`}>
                                <Icon size={40} strokeWidth={1.5} />
                            </div>
                            <div className="space-y-3">
                                <h2 className="text-2xl font-bold text-slate-900">
                                    {role.title}
                                </h2>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    {role.description}
                                </p>
                            </div>
                            <div className="mt-auto pt-4 w-full">
                                <span className={`text-sm font-semibold flex items-center justify-center gap-2 ${role.color}`}>
                                    {role.action} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Login;
