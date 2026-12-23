import "./Input.css";

export function Input({ label, value, onChange, type = "text", placeholder, error }) {
  return (
    <div className="ui-input">
      {label && <label className="ui-input__label">{label}</label>}
      <input
        className={`ui-input__field${error ? " ui-input__field--error" : ""}`}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {error && <div className="ui-input__error">{error}</div>}
    </div>
  );
}