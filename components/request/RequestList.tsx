"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export type ListItem = { id: string; name: string; qty: string; size: string };

type Ctx = {
  items: ListItem[];
  add: (id: string, name: string) => void;
  update: (id: string, patch: Partial<ListItem>) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  /** Increments on every add, so the header counter can replay its pop. */
  bump: number;
};

const RequestListContext = createContext<Ctx | null>(null);
const KEY = "gog-request-list";

export function RequestListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ListItem[]>([]);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from storage
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (loaded.current) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = useCallback((id: string, name: string) => {
    setItems((cur) => (cur.some((i) => i.id === id) ? cur : [...cur, { id, name, qty: "", size: "" }]));
    setBump((b) => b + 1);
  }, []);
  const update = useCallback((id: string, patch: Partial<ListItem>) => setItems((cur) => cur.map((i) => (i.id === id ? { ...i, ...patch } : i))), []);
  const remove = useCallback((id: string) => setItems((cur) => cur.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);
  const has = useCallback((id: string) => items.some((i) => i.id === id), [items]);

  const value = useMemo(() => ({ items, add, update, remove, clear, has, open, setOpen, bump }), [items, add, update, remove, clear, has, open, bump]);
  return <RequestListContext.Provider value={value}>{children}</RequestListContext.Provider>;
}

export function useRequestList() {
  const ctx = useContext(RequestListContext);
  if (!ctx) throw new Error("useRequestList outside RequestListProvider");
  return ctx;
}
