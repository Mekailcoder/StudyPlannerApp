import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

function SessionItem({ session }) {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error("SessionItem must be used within SessionProvider");
  }

  const { deleteSession } = context;

  const getPriorityClass = (priority) => {
    if (priority === "High") return "high";
    if (priority === "Medium") return "medium";
    return "low";
  };

  return (
    <div className="session-card">
      <div className={`priority-badge ${getPriorityClass(session.priority)}`}>
        {session.priority}
      </div>

      <h3>{session.topic}</h3>
      <p>📘 {session.subject}</p>
      <p>⏱ {session.duration} min</p>
      <p>📅 {session.date}</p>

      <button className="delete-btn" onClick={() => deleteSession(session.id)}>
        Delete
      </button>
    </div>
  );
}

export default SessionItem;
