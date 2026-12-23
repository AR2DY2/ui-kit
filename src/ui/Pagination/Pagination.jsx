import "./Pagination.css";

export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  function getPages() {
    const pages = [];
    const delta = 1;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }
    return pages;
  }

  return (
    <div className="ui-pagination">
      <button className="ui-pagination__btn" onClick={() => onChange(page - 1)} disabled={page <= 1}>
        Назад
      </button>
      {getPages().map((p, idx) =>
        p === "..." ? (
          <span key={`dots-${idx}`} className="ui-pagination__dots">...</span>
        ) : (
          <button
            key={p}
            className={`ui-pagination__btn${p === page ? " ui-pagination__btn--active" : ""}`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        )
      )}
      <button className="ui-pagination__btn" onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Вперёд
      </button>
    </div>
  );
}