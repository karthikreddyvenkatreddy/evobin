// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

// import { User, UserRole } from '../types';
import type { User, UserRole } from '../types';


interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  phone?: string;
  language?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock users database (in real app, this would be backend API)
const MOCK_USERS = [
  {
    id: 'user-1',
    name: 'Karthik Reddy',
    email: 'karthikreddy@example.com',
    password: 'password123', // In real app, this would be hashed
    role: 'user' as UserRole,
    phone: '+91 98765 43210',
    language: 'en',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Raj',
    points: 1250,
    level: 5,
    totalRecycled: 45,
    co2Saved: 125.5,
    joinedDate: '2024-01-15',
    badges: ['First Device', 'Eco Warrior', 'Community Helper'],
    emailVerified: true,
    phoneVerified: true,
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@ewaste.com',
    password: 'admin123',
    role: 'admin' as UserRole,
    phone: '+91 98765 00000',
    language: 'en',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    points: 5000,
    level: 10,
    totalRecycled: 200,
    co2Saved: 500.0,
    joinedDate: '2023-06-01',
    badges: ['Admin', 'Super Recycler', 'Platform Pioneer'],
    emailVerified: true,
    phoneVerified: true,
  },
  {
    id: 'worker-1',
    name: 'Suresh Worker',
    email: 'worker@ewaste.com',
    password: 'worker123',
    role: 'worker' as UserRole,
    phone: '+91 98765 11111',
    language: 'hi',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh',
    points: 3000,
    level: 7,
    totalRecycled: 150,
    co2Saved: 350.0,
    joinedDate: '2023-09-10',
    badges: ['Safety First', 'Collection Expert'],
    emailVerified: true,
    phoneVerified: true,
  },
  {
    id: 'org-1',
    name: 'GreenTech Recycling',
    email: 'org@greentech.com',
    password: 'org123',
    role: 'organization' as UserRole,
    phone: '+91 98765 22222',
    language: 'en',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=GreenTech',
    points: 10000,
    level: 15,
    totalRecycled: 500,
    co2Saved: 1200.0,
    joinedDate: '2023-03-01',
    badges: ['Verified Organization', 'Gold Partner', 'Impact Leader'],
    emailVerified: true,
    phoneVerified: true,
  },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        
        if (token && userData) {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Find user in mock database
      const foundUser = MOCK_USERS.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      
      if (!foundUser) {
        return { success: false, error: 'Invalid email or password' };
      }

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = foundUser;
      
      // Generate mock token
      const token = `mock_token_${foundUser.id}_${Date.now()}`;
      
      // Store in localStorage
      localStorage.setItem('authToken', token);
      localStorage.setItem('userData', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword as User);
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user already exists
      const existingUser = MOCK_USERS.find(
        u => u.email.toLowerCase() === userData.email.toLowerCase()
      );
      
      if (existingUser) {
        return { success: false, error: 'Email already registered' };
      }

      // Create new user
      const validLanguages: ('en' | 'hi' | 'te')[] = ['en', 'hi', 'te'];
const language = validLanguages.includes(userData.language as any)
  ? (userData.language as 'en' | 'hi' | 'te')
  : 'en';

const newUser: User = {
  id: `user-${Date.now()}`,
  name: userData.name,
  email: userData.email,
  role: userData.role || 'user',
  phone: userData.phone || '',
  language,
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
  points: 0,
  level: 1,
  totalRecycled: 0,
  co2Saved: 0,
  joinedDate: new Date().toISOString().split('T')[0],
  badges: [],
  emailVerified: false,
  phoneVerified: false,
};

      // Generate mock token
      const token = `mock_token_${newUser.id}_${Date.now()}`;
      
      // Store in localStorage
      localStorage.setItem('authToken', token);
      localStorage.setItem('userData', JSON.stringify(newUser));
      
      // Add to mock database (in-memory only)
      MOCK_USERS.push({ ...newUser, password: userData.password } as any);
      
      setUser(newUser);
      
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('userData', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
