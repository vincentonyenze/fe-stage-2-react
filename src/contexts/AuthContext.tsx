import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { User, AuthContextType } from "../types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for existing session on app load
    const session = localStorage.getItem("ticketapp_session");
    if (session) {
      try {
        const userData = JSON.parse(session);
        setUser(userData);
      } catch (error) {
        localStorage.removeItem("ticketapp_session");
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call with mock data
    const mockUsers = [
      {
        id: "1",
        email: "admin@ticketapp.com",
        password: "admin123",
        name: "Admin User",
      },
      {
        id: "2",
        email: "user@ticketapp.com",
        password: "user123",
        name: "Test User",
      },
    ];

    const foundUser = mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      const userData: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
      };

      setUser(userData);
      localStorage.setItem("ticketapp_session", JSON.stringify(userData));
      return true;
    }

    return false;
  };

  const signup = async (
    name: string,
    email: string,
    _password: string
  ): Promise<boolean> => {
    // Simulate API call - in real app, this would create a new user
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
    };

    setUser(newUser);
    localStorage.setItem("ticketapp_session", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ticketapp_session");
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
