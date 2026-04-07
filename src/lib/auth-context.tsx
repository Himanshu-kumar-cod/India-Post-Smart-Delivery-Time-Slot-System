import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from './types';
import { mockUsers } from './mock-data';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, phone: string, role: UserRole) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string): boolean => {
    const found = mockUsers.find(u => u.email === email);
    if (found) {
      setUser(found);
      return true;
    }
    // Allow any email to log in with role detection
    const role: UserRole = email.includes('admin') ? 'admin' : email.includes('postman') ? 'postman' : email.includes('receiver') ? 'receiver' : 'sender';
    const newUser: User = {
      id: `u${Date.now()}`,
      name: email.split('@')[0],
      email,
      phone: '+91 00000 00000',
      role,
    };
    setUser(newUser);
    return true;
  };

  const register = (name: string, email: string, phone: string, role: UserRole): boolean => {
    const newUser: User = { id: `u${Date.now()}`, name, email, phone, role };
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
