import { useState } from "react";
import { SessionContext } from "./SessionContext";

export const SessionProvider = ({ children }) => {
  const [sessions, setSessions] = useState([]);

  const addSession = (data) => {
    const newSession = {
      id: Date.now(),
      ...data,
    };
    setSessions((prev) => [...prev, newSession]);
  };

  const deleteSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <SessionContext.Provider value={{ sessions, addSession, deleteSession }}>
      {children}
    </SessionContext.Provider>
  );
};