import { createContext, useContext, useState } from 'react';

const DatabaseContext = createContext();

export function DatabaseProvider({ children }) {
  const [sessionId, setSessionId] = useState(localStorage.getItem('session_id') || null);
  const [schema, setSchema] = useState(null);

  const login = (id) => {
    localStorage.setItem('session_id', id);
    setSessionId(id);
  };

  const logout = () => {
    localStorage.removeItem('session_id');
    setSessionId(null);
    setSchema(null);
  };

  return (
    <DatabaseContext.Provider value={{ sessionId, login, logout, schema, setSchema }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export const useDatabase = () => useContext(DatabaseContext);
