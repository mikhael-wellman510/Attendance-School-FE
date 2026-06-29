import { createContext, useContext, useState } from "react";

type Role = "ADMIN" | "TEACHER" | "PARENT";

interface AuthContextType {
  token: string | null;
  role: Role | null;
  login: (token: string, role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>(null!);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  console.log("tes");
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<Role | null>(null);

  const login = (token: string, role: Role) => {
    // Nanti tari di local storage
    setToken("123");
    setRole("ADMIN");
  };

  const logout = () => {
    setToken(null);
    setRole(null);
  };

  console.log("cek");

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
