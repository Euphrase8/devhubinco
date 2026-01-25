import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'admin' | 'client';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  company?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, fullName: string, role: UserRole, company?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAdmin: boolean;
  isClient: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration (will be replaced with Supabase auth)
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@devhub.co.tz',
    fullName: 'Joachim Euphrase',
    role: 'admin',
    avatarUrl: '/placeholder.svg',
  },
  {
    id: '2',
    email: 'kevin@devhub.co.tz',
    fullName: 'Kevin Mranda',
    role: 'admin',
    avatarUrl: '/placeholder.svg',
  },
  {
    id: '3',
    email: 'client@example.com',
    fullName: 'Demo Client',
    role: 'client',
    company: 'Demo Company',
    avatarUrl: '/placeholder.svg',
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('devhub_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('devhub_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock authentication - in production, this will use Supabase
    const foundUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (foundUser && password.length >= 6) {
      setUser(foundUser);
      localStorage.setItem('devhub_user', JSON.stringify(foundUser));
      setIsLoading(false);
      return { success: true };
    }
    
    setIsLoading(false);
    return { success: false, error: 'Invalid email or password' };
  };

  const signup = async (
    email: string, 
    password: string, 
    fullName: string, 
    role: UserRole,
    company?: string
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Check if user already exists
    const exists = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      setIsLoading(false);
      return { success: false, error: 'Email already registered' };
    }
    
    // Create new user (mock - will be replaced with Supabase)
    const newUser: User = {
      id: Date.now().toString(),
      email,
      fullName,
      role,
      company,
      avatarUrl: '/placeholder.svg',
    };
    
    mockUsers.push(newUser);
    setUser(newUser);
    localStorage.setItem('devhub_user', JSON.stringify(newUser));
    setIsLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('devhub_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      signup,
      logout,
      isAdmin: user?.role === 'admin',
      isClient: user?.role === 'client',
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
