import { createContext, useContext, useState, type ReactNode } from 'react';

type SessionContextValue = {
  hasJoined: boolean;
  markJoined: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [hasJoined, setHasJoined] = useState(false);
  return (
    <SessionContext.Provider value={{ hasJoined, markJoined: () => setHasJoined(true) }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession must be used within a SessionProvider');
  return context;
}
