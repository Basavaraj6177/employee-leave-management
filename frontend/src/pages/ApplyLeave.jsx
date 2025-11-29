import { useState } from "react";
import api from "../api/axiosClient";
import toast from "react-hot-toast";

export default function ApplyLeave() {
  const [form, setForm] = useState({
    leaveType: "sick",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/leaves", form);
      toast.success("Leave applied successfully!");
      setForm({ leaveType: "sick", startDate: "", endDate: "", reason: "" });
    } catch {
      toast.error("Error applying leave. Please try again.");
    }
  };

  return (
    <div className="container-box">
      <h2>Apply Leave</h2>

      <form onSubmit={handleSubmit}>
        <select
          name="leaveType"
          value={form.leaveType}
          onChange={handleChange}
        >
          <option value="sick">Sick</option>
          <option value="casual">Casual</option>
          <option value="vacation">Vacation</option>
        </select>

        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
        />

        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
        />

        <textarea
          name="reason"
          value={form.reason}
          onChange={handleChange}
          placeholder="Reason"
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
