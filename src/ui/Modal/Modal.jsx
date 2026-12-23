import "./Modal.css";

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="ui-modal-overlay" onClick={onClose}>
      <div className="ui-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ui-modal__header">
          <h3 className="ui-modal__title">{title}</h3>
          <button className="ui-modal__close" onClick={onClose}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}