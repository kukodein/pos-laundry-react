import * as React from "react";
import { SEED_TRANSACTIONS, STATUS_FLOW, type Transaction, type TransactionItem } from "@/lib/data";

type NewTransactionInput = { customer: string; items: TransactionItem[]; total: number };

type AppStoreValue = {
  loggedIn: boolean;
  login: () => void;
  logout: () => void;
  transactions: Transaction[];
  lastReceipt: Transaction | null;
  addTransaction: (input: NewTransactionInput) => void;
  advanceStatus: (id: string) => void;
  toast: (message: string) => void;
  toastMessage: string | null;
};

const AppStoreContext = React.createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [transactions, setTransactions] = React.useState<Transaction[]>(SEED_TRANSACTIONS);
  const [lastReceipt, setLastReceipt] = React.useState<Transaction | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const login = React.useCallback(() => setLoggedIn(true), []);
  const logout = React.useCallback(() => setLoggedIn(false), []);

  const addTransaction = React.useCallback(({ customer, items, total }: NewTransactionInput) => {
    setTransactions((prev) => {
      const id = "TRX-" + (1040 + prev.length + 1);
      const time = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      const trx: Transaction = { id, customer, items, total, status: "Diterima", time };
      setLastReceipt(trx);
      return [trx, ...prev];
    });
  }, []);

  const advanceStatus = React.useCallback((id: string) => {
    setTransactions((list) =>
      list.map((t) => {
        if (t.id !== id) return t;
        const idx = STATUS_FLOW.indexOf(t.status);
        const next = STATUS_FLOW[idx + 1];
        return next ? { ...t, status: next } : t;
      })
    );
  }, []);

  const toast = React.useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(null), 2500);
  }, []);

  const value = React.useMemo<AppStoreValue>(
    () => ({ loggedIn, login, logout, transactions, lastReceipt, addTransaction, advanceStatus, toast, toastMessage }),
    [loggedIn, login, logout, transactions, lastReceipt, addTransaction, advanceStatus, toast, toastMessage]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const ctx = React.useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used within AppStoreProvider");
  return ctx;
}
