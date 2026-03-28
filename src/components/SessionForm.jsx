import { useForm } from "react-hook-form";
import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

function SessionForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { addSession } = useContext(SessionContext);

  const today = new Date().toISOString().split("T")[0];

  const onSubmit = (data) => {
    addSession(data);

    reset({
      date: today,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        placeholder="Topic Name"
        {...register("topic", { required: "Topic is required" })}
      />
      {errors.topic && <p>{errors.topic.message}</p>}

      <select {...register("subject", { required: "Select subject" })}>
        <option value="">Select Subject</option>
        <option value="DSA">DSA</option>
        <option value="WebDev">WebDev</option>
        <option value="DBMS">DBMS</option>
        <option value="OS">OS</option>
        <option value="Others">Others</option>
      </select>

      <input
        type="number"
        placeholder="Duration (min)"
        {...register("duration", {
          required: "Required",
          min: { value: 10, message: "Min 10 min" },
        })}
      />

      <select {...register("priority", { required: true })}>
        <option value="">Priority</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <input
        type="date"
        min={today}
        defaultValue={today}
        {...register("date", { required: true })}
      />

      <button type="submit">Add Session</button>
    </form>
  );
}

export default SessionForm;