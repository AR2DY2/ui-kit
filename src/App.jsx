import { useState } from "react";
import { Button } from "./ui/Button";
import { Form } from "./ui/Form";
import { Modal } from "./ui/Modal";
import { Pagination } from "./ui/Pagination";
import { Router, Link } from "./ui/Router";
import { createStore, useStore } from "./ui/store";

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

      <Button onClick={() => setModalOpen(true)}>Открыть модальное окно</Button>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Привет">
        <p>модальное окно</p>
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
      {state.user && <p>Добро пожаловать, {state.user.name}</p>}
    </div>
  );
}

function AboutPage() {
  return (
    <div>
      <h1>Страница</h1>
      <p>страница</p>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20, maxWidth: 800 }}>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/">Главная</Link> &nbsp;|&nbsp; <Link to="/page">Страница</Link>
      </nav>
      <Router
        routes={[
          { path: "/", element: <HomePage /> },
          { path: "/page", element: <AboutPage /> },
        ]}
      />
    </div>
  );
}