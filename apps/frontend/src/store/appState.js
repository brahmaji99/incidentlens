import { useState, createContext, useContext } from 'react';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [env, setEnv] = useState(import.meta.env.VITE_ENV || 'dev');
  return (
    <AppStateContext.Provider value={{ env, setEnv }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext);
}