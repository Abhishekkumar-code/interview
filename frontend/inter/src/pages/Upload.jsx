import api from "../api/axios";
import { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return;
    setError("");
    setResult(null);
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Upload Tasks File</h2>
        <p style={styles.sub}>Supported formats: CSV, XLS, XLSX</p>

        <form onSubmit={handleUpload} style={styles.form}>
          <label style={styles.dropzone}>
            <input
              type="file"
              accept=".csv,.xls,.xlsx"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files[0])}
            />
            <div style={styles.dropContent}>
              <span style={styles.icon}></span>
              <p style={styles.dropText}>
                {file ? file.name : "Click to select file"}
              </p>
              <p style={styles.dropSub}>CSV, XLS, XLSX only</p>
            </div>
          </label>

          {error && <p style={styles.error}>{error}</p>}

          {result && (
            <div style={styles.resultBox}>
              <p style={styles.resultText}> {result.message}</p>
              <p style={styles.resultStat}>
                Total Records: <strong>{result.totalRecords}</strong>
              </p>
              <p style={styles.resultStat}>
                Total Agents: <strong>{result.totalAgents}</strong>
              </p>
            </div>
          )}

          <button
            type="submit"
            style={{
              ...styles.btn,
              opacity: !file || loading ? 0.6 : 1,
            }}
            disabled={!file || loading}
          >
            {loading ? "Uploading..." : "Upload File"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "32px",
    fontFamily: "'Segoe UI', sans-serif",
    maxWidth: "600px",
    margin: "0 auto",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  },
  heading: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#111",
    margin: "0 0 4px",
  },
  sub: {
    fontSize: "13px",
    color: "#888",
    margin: "0 0 24px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  dropzone: {
    display: "block",
    border: "2px dashed #e0e0e0",
    borderRadius: "10px",
    padding: "36px",
    textAlign: "center",
    cursor: "pointer",
    background: "#fafafa",
    transition: "border 0.2s",
  },
  dropContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
  },
  icon: { fontSize: "32px" },
  dropText: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    margin: 0,
  },
  dropSub: {
    fontSize: "12px",
    color: "#aaa",
    margin: 0,
  },
  btn: {
    padding: "12px",
    background: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  error: { color: "#e53e3e", fontSize: "13px", margin: 0 },
  resultBox: {
    background: "#f0fff4",
    border: "1.5px solid #c6f6d5",
    borderRadius: "8px",
    padding: "14px 16px",
  },
  resultText: {
    fontWeight: "600",
    color: "#276749",
    margin: "0 0 6px",
    fontSize: "14px",
  },
  resultStat: {
    fontSize: "13px",
    color: "#555",
    margin: "2px 0",
  },
};

export default Upload;