import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";
import SessionItem from "./SessionItem";

function SessionList() {
  const { sessions } = useContext(SessionContext);

  if (sessions.length === 0) {
    return <p>No sessions yet.</p>;
  }

  return (
    <div className="session-list">
      {sessions.map((session) => (
        <SessionItem key={session.id} session={session} />
      ))}
    </div>
  );
}

export default SessionList;
