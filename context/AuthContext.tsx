
import { createContext, useContext, useReducer } from 'react';
import { authReducer } from '../reducers/authReducer';
import {LoginFormData, UsuarioAutenticado } from '../domain/entities/usuario';
import { loginUser, logoutUser } from '../services/authService';

interface AuthContextValue {
  usuarioActual: UsuarioAutenticado | null;
  login: (datos: LoginFormData) => Promise<{ conExito: boolean; mensaje: string }>;
  logout: () => Promise<void>;
}
export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [state, dispatch] = useReducer(authReducer, {
    usuarioActual: null,
  });

  const login = async (datos: LoginFormData) => {
    try {
      const credential = await loginUser(datos.email , datos.password);

      const usuario: UsuarioAutenticado = {
        id: credential.user.uid,
        name: credential.user.displayName ?? "Ricardo Alberco",
        email: credential.user.email ?? "",
        phone: "Sin telefono",
        address: "Sin direccion",
        favoriteCategory: "Sin categoria",
      };

      dispatch({ type: 'LOGIN', payload: usuario });
      return { conExito: true, mensaje: 'Login exitoso' };
    } catch (error: any) {
      console.log("[LOGIN ERROR]", error.code);
      return { conExito: false, mensaje: 'Correo o contraseña incorrectos' };
    }
  };

  const logout = async () => {
    await logoutUser();
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ usuarioActual: state.usuarioActual, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider');
  }
  return context;
}