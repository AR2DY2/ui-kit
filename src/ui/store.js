import { useEffect, useState } from "react";

export function createStore(initial) {
  let state = initial;
  const listeners = new Set();

  return {
    get: () => state,
    set: (partial) => {
      state = typeof partial === "function" ? partial(state) : { ...state, ...partial };
      listeners.forEach((l) => l());
    },
    subscribe: (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

export function useStore(store) {
  const [state, setState] = useState(store.get());
  useEffect(() => {
    return store.subscribe(() => setState(store.get()));
  }, [store]);
  return state;
}