import api from "../api/axios";
import { useEffect, useState } from "react";

const COUNTRY_CODES = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+1", flag: "🇺🇸", name: "USA" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "+92", flag: "🇵🇰", name: "Pakistan" },
  { code: "+880", flag: "🇧🇩", name: "Bangladesh" },
  { code: "+65", flag: "🇸🇬", name: "Singapore" },
  { code: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "+1", flag: "🇨🇦", name: "Canada" },
];

function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  async function fetchAgents() {
    try {
      const res = await api.get("/get/agents");
      setAgents(res.data.agents);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch agents");
    }
  }

  async function createAgent(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await api.post("/agents", {
        ...form,
        mobile: countryCode + form.mobile,
      });
      setSuccess("Agent created successfully");
      setForm({ name: "", email: "", mobile: "", password: "" });
      setCountryCode("+91");
      fetchAgents();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create agent");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAgents();
  }, []);

  return (
    <div style={styles.wrapper}>
      <div style={styles.left}>
        <h2 style={styles.heading}>Create Agent</h2>
        <form onSubmit={createAgent} style={styles.form}>

          <div style={styles.field}>
            <label style={styles.label}>Name</label>
            <input
              type="text"
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Mobile</label>
            <div style={styles.mobileRow}>
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                style={styles.select}
              >
                {COUNTRY_CODES.map((c, i) => (
                  <option key={i} value={c.code}>
                    {c.flag} {c.code} {c.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="***********"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                style={{ ...styles.input, flex: 1 }}
                required
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Creating..." : "Create Agent"}
          </button>
        </form>
      </div>

      <div style={styles.right}>
        <h2 style={styles.heading}>All Agents ({agents.length})</h2>
        {agents.length === 0 ? (
          <p style={styles.empty}>No agents found</p>
        ) : (
          <div style={styles.list}>
            {agents.map((agent) => (
              <div key={agent._id} style={styles.agentCard}>
                <div style={styles.avatar}>
                  {agent.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={styles.agentName}>{agent.name}</p>
                  <p style={styles.agentEmail}>{agent.email}</p>
                  <p style={styles.agentMobile}>{agent.mobile}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    gap: "32px",
    padding: "32px",
    fontFamily: "'Segoe UI', sans-serif",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  left: {
    flex: "0 0 380px",
    background: "#fff",
    borderRadius: "12px",
    padding: "28px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    height: "fit-content",
  },
  right: {
    flex: 1,
    background: "#fff",
    borderRadius: "12px",
    padding: "28px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  },
  heading: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#111",
    margin: "0 0 20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  label: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1.5px solid #e5e5e5",
    fontSize: "14px",
    outline: "none",
  },
  mobileRow: {
    display: "flex",
    gap: "8px",
  },
  select: {
    padding: "10px 8px",
    borderRadius: "8px",
    border: "1.5px solid #e5e5e5",
    fontSize: "13px",
    outline: "none",
    background: "#fafafa",
    cursor: "pointer",
    maxWidth: "160px",
  },
  btn: {
    padding: "11px",
    background: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "4px",
  },
  error: { color: "#e53e3e", fontSize: "13px", margin: 0 },
  success: { color: "#38a169", fontSize: "13px", margin: 0 },
  empty: { color: "#aaa", fontSize: "14px" },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  agentCard: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 16px",
    border: "1.5px solid #f0f0f0",
    borderRadius: "10px",
    background: "#fafafa",
  },
  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#111",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "16px",
    flexShrink: 0,
  },
  agentName: {
    fontWeight: "600",
    fontSize: "14px",
    color: "#111",
    margin: "0 0 2px",
  },
  agentEmail: {
    fontSize: "12px",
    color: "#888",
    margin: "0 0 2px",
  },
  agentMobile: {
    fontSize: "12px",
    color: "#888",
    margin: 0,
  },
};

export default Agents;