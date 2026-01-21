import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';
import { Mail, Lock, User, ArrowRight, ArrowLeft } from 'lucide-react';
const API = "http://localhost:5000/api/auth";

const AuthForm = ({ role, title, subtitle, icon: Icon, colorClass = "text-primary-600" }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const handleChange = (e) => {
        setFormData(prev => ({
          ...prev,
          [e.target.name]: e.target.value
        }));
      };
      
    const handleSubmit = async (e) => {
        e.preventDefault();
      
        try {
          if (isSignUp) {
            // REGISTER
            const res = await fetch(`${API}/register`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: role
              })
            });
      
            const data = await res.json();
            if (!res.ok) {
              alert(data.msg || "Signup failed");
              return;
            }
      
            alert("Account created successfully! Please sign in.");
            setIsSignUp(false);
            setFormData({ name: "", email: "", password: "" });
            return;
          }
      
          // LOGIN
          const res = await fetch(`${API}/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              email: formData.email,
              password: formData.password,
              role: role
            })
          });
      
          const data = await res.json();
      
          if (!res.ok) {
            alert(data.msg || "Login failed");
            return;
          }
      
          // store token
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
      
          login(data.user);   // update context
          navigate(`/${role}`);
      
        } catch (error) {
          console.error(error);
          alert("Server not responding");
        }
      };
      
    return (
        <div className="w-full max-w-md mx-auto animate-fade-in">
            <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="mb-8 text-slate-500 hover:text-slate-800 p-0"
            >
                <ArrowLeft size={18} className="mr-2" /> Back to Home
            </Button>

            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <div className="p-8 sm:p-10">
                    <div className="flex justify-center mb-6">
                        <div className={`p-4 rounded-full bg-slate-50 border border-slate-100 ${colorClass}`}>
                            <Icon size={32} />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                            {isSignUp ? `Create ${title} Account` : `Welcome Back, ${title}`}
                        </h2>
                        <p className="text-slate-500 text-sm">
                            {subtitle}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {isSignUp && (
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-700 ml-1">Full Name</label>
                                <div className="relative group">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={18} />
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900 placeholder:text-slate-400"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900 placeholder:text-slate-400"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700 ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={18} />
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900 placeholder:text-slate-400"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                            {!isSignUp && (
                                <div className="flex justify-end mt-1">
                                    <button
                                        type="button"
                                        className="text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors"
                                        onClick={() => alert("Forgot Password functionality coming soon!")}
                                    >
                                        Forgot Password?
                                    </button>
                                </div>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full py-3 mt-4 text-base shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40"
                        >
                            {isSignUp ? 'Create Account' : 'Sign In'} <ArrowRight size={18} />
                        </Button>
                    </form>

                    <div className="pt-6 mt-6 border-t border-slate-100 text-center">
                        <p className="text-sm text-slate-500">
                            {isSignUp ? 'Already have an account?' : 'New to BlockCert?'}
                            <button
                                type="button"
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="ml-2 font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                            >
                                {isSignUp ? 'Sign In' : 'Sign Up'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;
