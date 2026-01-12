import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  universityId: number;
  profileImage?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (data: any) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Mock login - in real app, this would call an API
    if (email === 'admin@test.com') {
      setUser({ id: 1, name: 'Admin User', email, role: 'admin', universityId: 1 });
      return true;
    }
    if (email === 'teacher@test.com') {
      setUser({ id: 2, name: 'Prof. Ahmed', email, role: 'teacher', universityId: 1 });
      return true;
    }
    setUser({ id: 3, name: 'Student User', email, role: 'student', universityId: 1 });
    return true;
  };

  const logout = () => setUser(null);

  const register = async (data: any) => {
    setUser({ ...data, id: Date.now(), role: 'student' });
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
