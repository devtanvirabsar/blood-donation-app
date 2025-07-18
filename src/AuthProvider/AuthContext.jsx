import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { role: 'donor', name: 'John Doe', email: 'john.doe@example.com' }

    // Simulate user login/role setting
    useEffect(() => {
        // For demonstration, set a default user role. In a real app, this would come from login.
        setUser({ role: 'admin', name: 'Admin User', email: 'admin@example.com' });
        // setUser({ role: 'donor', name: 'John Doe', email: 'john.doe@example.com' });
        // setUser({ role: 'volunteer', name: 'Volunteer User', email: 'volunteer@example.com' });
    }, []);

    const authInfo = {
        user,
        // You can add login, logout functions here later
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
