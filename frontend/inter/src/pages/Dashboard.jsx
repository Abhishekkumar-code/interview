import { NavLink, Outlet, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
 
  async function logout() {
    navigate("/");
  }

  return (
    <div style={styles.shell}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>AdminPanel</div>
        <nav style={styles.nav}>
          <NavLink
            to="/dashboard/agents"
            style={({ isActive }) => ({
              ...styles.link,
              ...(isActive ? styles.linkActive : {}),
            })}
          >
            Agents
          </NavLink>
          <NavLink
            to="/dashboard/upload"
            style={({ isActive }) => ({
              ...styles.link,
              ...(isActive ? styles.linkActive : {}),
            })}
          >
            Upload
          </NavLink>
        </nav>
        <button style={styles.logoutBtn} onClick={logout}>
          Logout
        </button>
      </aside>

      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

const styles = {
  shell: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
    background: "#f4f5f7",
  },
  sidebar: {
    width: "220px",
    background: "#111",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    padding: "24px 16px",
    flexShrink: 0,
  },
  brand: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "32px",
    paddingLeft: "12px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    flex: 1,
  },
  link: {
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#aaa",
    textDecoration: "none",
  },
  linkActive: {
    background: "#fff",
    color: "#111",
    fontWeight: "600",
  },
  logoutBtn: {
    padding: "10px 12px",
    background: "transparent",
    border: "1.5px solid #333",
    borderRadius: "8px",
    color: "#aaa",
    fontSize: "14px",
    cursor: "pointer",
    textAlign: "left",
  },
  main: {
    flex: 1,
    overflow: "auto",
  },
};

export default Dashboard;