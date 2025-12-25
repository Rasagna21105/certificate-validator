import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';
import { ShieldCheck, LogOut } from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen flex flex-col font-sans bg-background text-[var(--color-text)]">
            {/* Navbar */}
            <header className="fixed top-0 inset-x-0 z-50 h-16 glass border-b border-[var(--color-border)]">
                <div className="container h-full mx-auto flex items-center justify-between px-4 sm:px-6">
                    {/* Logo */}
                    <div
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => navigate('/')}
                    >
                        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-primary-500 shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform">
                            <ShieldCheck className="text-white w-6 h-6" />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-slate-800 group-hover:text-primary-600 transition-all">
                            BlockCert
                        </span>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        {user ? (
                            <>

                                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-slate-500 hover:text-slate-900">
                                    <LogOut size={18} />
                                </Button>
                            </>
                        ) : (
                            location.pathname === '/' && (
                                <div className="text-sm font-medium text-slate-500">
                                    Select a role to continue
                                </div>
                            )
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 pt-24 pb-12 px-4 sm:px-6 container mx-auto">
                <Outlet />
            </main>

            {/* Footer */}

        </div>
    );
};

export default Layout;
