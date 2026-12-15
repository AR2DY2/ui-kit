export function Button({ children, onClick, type = "button", disabled }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "7px 14px",
        border: "1px solid #333",
        background: disabled ? "#ddd" : "#eee",
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: 14,
        borderRadius: 4,
        margin: "4px 4px 4px 0",
      }}
    >
      {children}
    </button>
  );
}