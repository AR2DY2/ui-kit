import "./Button.css";

export function Button({ children, onClick, type = "button", disabled }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="ui-button"
    >
      {children}
    </button>
  );
}