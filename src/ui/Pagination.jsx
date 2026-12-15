import { Button } from "./Button";

export function Pagination({ page, totalPages, onChange }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center", margin: "10px 0" }}>
      <Button onClick={() => onChange(page - 1)} disabled={page <= 1}>
        Назад
      </Button>
      <span>
        Стр. {page} из {totalPages || 1}
      </span>
      <Button onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Вперёд
      </Button>
    </div>
  );
}