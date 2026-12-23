import { useEffect, useState } from "react";
import { Button } from "../ui/Button/Button";
import { Modal } from "../ui/Modal/Modal";
import { Pagination } from "../ui/Pagination/Pagination";
import "./UsersPage.css";

const PER_PAGE = 12;
const STORAGE_KEY = "users_data";
const API_URL = "https://randomuser.me/api/?results=100";

export function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [country, setCountry] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setUsers(parsed);
          setLoading(false);
          return;
        }
      } catch (e) {
      }
    }

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка сети: " + res.status);
        return res.json();
      })
      .then((data) => {
        const list = data.results || [];
        setUsers(list);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message || "Не удалось загрузить пользователей");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search, gender, country]);

  if (loading) return <div>Загрузка</div>;
  if (error) return <div style={{ color: "red" }}>Ошибка: {error}</div>;

  const countries = Array.from(
    new Set(users.map((u) => u?.location?.country).filter(Boolean))
  ).sort();

  const filtered = users.filter((u) => {
    const fullName = `${u?.name?.first || ""} ${u?.name?.last || ""}`.toLowerCase();
    const email = (u?.email || "").toLowerCase();
    const matchSearch =
      fullName.includes(search.toLowerCase()) || email.includes(search.toLowerCase());
    const matchGender = gender === "all" || u?.gender === gender;
    const matchCountry = country === "all" || u?.location?.country === country;
    return matchSearch && matchGender && matchCountry;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="users-page">
      <h1>Пользователи</h1>

      <div className="users-filters">
        <input
          type="text"
          className="users-input"
          placeholder="Поиск по имени или email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="users-select"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="all">Пол: Любой</option>
          <option value="female">Женщина</option>
          <option value="male">Мужчина</option>
        </select>

        <select
          className="users-select"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="all">Страна: Любая</option>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <Button
          onClick={() => {
            setSearch("");
            setGender("all");
            setCountry("all");
          }}
        >
          Сбросить
        </Button>
      </div>

      {paginated.length === 0 ? (
        <p className="users-empty">Пользователи не найдены</p>
      ) : (
        <div className="users-grid">
          {paginated.map((u, i) => (
            <div key={u?.login?.uuid || i} className="user-card">
              <img
                className="user-card__avatar"
                src={u?.picture?.medium}
                alt="avatar"
              />
              <p className="user-card__name">
                {u?.name?.first} {u?.name?.last}
              </p>
              <p className="user-card__meta">
                {u?.gender === "female" ? "Женщина" : "Мужчина"}, {u?.dob?.age} лет
              </p>
              <p className="user-card__meta">
                {u?.location?.country}, {u?.location?.city}
              </p>
              <p className="user-card__email">{u?.email}</p>
              <Button onClick={() => setSelected(u)}>Подробнее</Button>
            </div>
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Информация о пользователе"
      >
        {selected && (
          <div>
            <img
              className="user-modal__avatar"
              src={selected?.picture?.large}
              alt="avatar"
            />
            <h2 className="user-modal__name">
              {selected?.name?.first} {selected?.name?.last}
            </h2>
            <p className="user-modal__row">
              {selected?.gender === "female" ? "Женщина" : "Мужчина"},{" "}
              {selected?.dob?.age} лет
            </p>
            <hr />
            <p className="user-modal__row">
              <strong>Email:</strong> {selected?.email}
            </p>
            <p className="user-modal__row">
              <strong>Телефон:</strong> {selected?.phone}
            </p>
            <p className="user-modal__row">
              <strong>Мобильный:</strong> {selected?.cell}
            </p>
            <p className="user-modal__row">
              <strong>Адрес:</strong>{" "}
              {selected?.location?.street?.number}{" "}
              {selected?.location?.street?.name},{" "}
              {selected?.location?.city}, {selected?.location?.country}
            </p>
            <p className="user-modal__row">
              <strong>Регистрация:</strong>{" "}
              {selected?.registered?.date
                ? new Date(selected.registered.date).toLocaleDateString("ru-RU")
                : "—"}
            </p>
            <Button onClick={() => setSelected(null)}>Закрыть</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}