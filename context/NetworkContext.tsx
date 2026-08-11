import { createContext, useEffect, useState, useContext } from "react";
import NetInfo from "@react-native-community/netinfo";

interface NetworkContextValue {
  isConnected: boolean;
  verificarConexion :()=> void;
}

export const NetworkContext = createContext<NetworkContextValue | undefined>(undefined);

export function NetworkProvider({ children }: { children: React.ReactNode }) {

  const [isConnected, setIsConnected] = useState(true)

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => setIsConnected(state.isConnected ?? true));
    return unsubscribe;
  }, []);

  const verificarConexion = async () => {
    const state = await NetInfo.fetch();
    setIsConnected(state.isConnected ?? true);
}

  return (
    <NetworkContext.Provider value={{ isConnected, verificarConexion }}>
      {children}
    </NetworkContext.Provider>
  );

}


export function useNetwork() {
  const context = useContext(NetworkContext);
  if (!context) {
    throw new Error('useNetwork debe utilizarse dentro de NetworkProvider');
  }
  return context;
}