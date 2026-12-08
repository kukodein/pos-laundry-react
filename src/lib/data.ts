export const SHOP_NAME = "Fresh & Fold Laundry";
export const SHOP_ADDR = "Jl. Melati No. 12, Surabaya";

export type Service = { id: string; name: string; unit: string; price: number };

export const SERVICES: Service[] = [
  { id: "s1", name: "Cuci Kiloan Reguler", unit: "kg", price: 7000 },
  { id: "s2", name: "Cuci Kiloan Express (6 jam)", unit: "kg", price: 12000 },
  { id: "s3", name: "Setrika Saja", unit: "kg", price: 5000 },
  { id: "s4", name: "Dry Clean", unit: "pcs", price: 25000 },
  { id: "s5", name: "Cuci Sepatu", unit: "pasang", price: 20000 },
];

export const CUSTOMERS = ["Budi Santoso", "Sri Wahyuni", "Andi Prasetyo", "Maria Kusuma", "Fajar Ramadhan"];

export const STATUS_FLOW = ["Diterima", "Diproses", "Selesai", "Diambil"] as const;
export type Status = (typeof STATUS_FLOW)[number];

export type TransactionItem = { name: string; qty: number; unit: string; price: number };
export type Transaction = {
  id: string;
  customer: string;
  items: TransactionItem[];
  total: number;
  status: Status;
  time: string;
};

export const SEED_TRANSACTIONS: Transaction[] = [
  { id: "TRX-1042", customer: "Budi Santoso", items: [{ name: "Cuci Kiloan Reguler", qty: 4, unit: "kg", price: 7000 }], total: 28000, status: "Diterima", time: "08:12" },
  { id: "TRX-1043", customer: "Sri Wahyuni", items: [{ name: "Cuci Kiloan Express (6 jam)", qty: 3, unit: "kg", price: 12000 }], total: 36000, status: "Diproses", time: "08:40" },
  { id: "TRX-1044", customer: "Andi Prasetyo", items: [{ name: "Dry Clean", qty: 2, unit: "pcs", price: 25000 }], total: 50000, status: "Diproses", time: "09:05" },
  { id: "TRX-1045", customer: "Maria Kusuma", items: [{ name: "Setrika Saja", qty: 5, unit: "kg", price: 5000 }], total: 25000, status: "Selesai", time: "09:30" },
  { id: "TRX-1046", customer: "Fajar Ramadhan", items: [{ name: "Cuci Sepatu", qty: 2, unit: "pasang", price: 20000 }], total: 40000, status: "Selesai", time: "10:02" },
  { id: "TRX-1047", customer: "Budi Santoso", items: [{ name: "Cuci Kiloan Reguler", qty: 6, unit: "kg", price: 7000 }], total: 42000, status: "Diambil", time: "10:20" },
];

export const STATUS_BADGE_VARIANT: Record<Status, "secondary" | "warning" | "default" | "success"> = {
  Diterima: "secondary",
  Diproses: "warning",
  Selesai: "default",
  Diambil: "success",
};
