export function Input({ label, value, onChange, type = "text", placeholder, error }) {
  return (
    <div style={{ marginBottom: 10 }}>
      {label && (
        <label style={{ display: "block", fontSize: 13, marginBottom: 3 }}>
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          padding: "7px 9px",
          border: "1px solid " + (error ? "red" : "#999"),
          borderRadius: 4,
          width: "100%",
          boxSizing: "border-box",
          fontSize: 14,
        }}
      />
      {error && <div style={{ color: "red", fontSize: 12, marginTop: 2 }}>{error}</div>}
    </div>
  );
}