import { useEffect, useState } from "react";

export function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash || "#/");
  useEffect(() => {
    const onChange = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export function navigate(path) {
  window.location.hash = path;
}

export function Router({ routes }) {
  const hash = useHashRoute();
  const path = hash.replace(/^#/, "") || "/";
  const route = routes.find((r) => r.path === path);
  return route ? route.element : <div>404 — страница не найдена</div>;
}

export function Link({ to, children }) {
  return (
    <a
      href={"#" + to}
      style={{ color: "#05c", textDecoration: "underline", cursor: "pointer" }}
    >
      {children}
    </a>
  );
}