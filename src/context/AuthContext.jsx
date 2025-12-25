import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (role) => {
        // Simulate login
        const mockUser = {
            role,
            name: role === 'issuer' ? 'University of Blockchain' : role === 'student' ? 'Alex Student' : 'Global Tech Corp',
            address: '0x123...abc', // Mock address
        };
        setUser(mockUser);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
