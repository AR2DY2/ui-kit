import { useState } from "react";
import { Button } from "./ui/Button/Button";
import { Form } from "./ui/Form/Form";
import { Modal } from "./ui/Modal/Modal";
import { Pagination } from "./ui/Pagination/Pagination";
import { Router, Link } from "./ui/Router/Router";
import { createStore, useStore } from "./ui/store";
import { YandexMap } from "./ui/other/YandexMap";
import { UsersPage } from "./users/UsersPage";

const appStore = createStore({
  user: null,
  items: Array.from({ length: 23 }, (_, i) => `Элемент ${i + 1}`),
});

function HomePage() {
  const state = useStore(appStore);
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);

  const perPage = 5;
  const totalPages = Math.ceil(state.items.length / perPage);
  const pageItems = state.items.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <h1>Главная</h1>
      <Button onClick={() => setModalOpen(true)}>Открыть модалку</Button>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Привет">
        <p>Это модальное окно.</p>
        <Button onClick={() => setModalOpen(false)}>Закрыть</Button>
      </Modal>

      <h2>Список с пагинацией</h2>
      <ul>
        {pageItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <h2>Форма</h2>
      <Form
        fields={[
          { name: "name", label: "Имя", required: true },
          { name: "email", label: "Email", type: "email", required: true },
        ]}
        onSubmit={(v) => appStore.set({ user: v })}
      />
      {state.user && <p>Привет, {state.user.name}!</p>}
    </div>
  );
}

function MapPage() {
  return (
    <div>
      <h1>Карта</h1>
      <YandexMap lat={55.7558} lng={37.6173} />
    </div>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20, maxWidth: 800 }}>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/">Главная</Link> |{" "}
        <Link to="/map">Карта</Link> |{" "}
        <Link to="/users">Пользователи</Link>
      </nav>
      <Router
        routes={[
          { path: "/", element: <HomePage /> },
          { path: "/map", element: <MapPage /> },
          { path: "/users", element: <UsersPage /> },
        ]}
      />
    </div>
  );
}