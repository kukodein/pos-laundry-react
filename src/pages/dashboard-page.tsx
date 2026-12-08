import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATUS_FLOW } from "@/lib/data";
import { rupiah } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

export default function DashboardPage() {
  const { transactions } = useAppStore();
  const omzet = transactions.reduce((sum, t) => sum + t.total, 0);
  const aktif = transactions.filter((t) => t.status !== "Diambil").length;
  const counts = STATUS_FLOW.map((s) => ({
    status: s,
    jumlah: transactions.filter((t) => t.status === s).length,
  }));

  const cards = [
    { label: "Omzet Hari Ini", value: rupiah(omzet) },
    { label: "Total Transaksi", value: String(transactions.length) },
    { label: "Antrian Aktif", value: String(aktif) },
  ];

  return (
    <div className="p-4 md:p-6">
      <p className="mb-6 text-sm text-muted-foreground">
        Ringkasan aktivitas hari ini — data contoh, bukan angka sungguhan.
      </p>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Card key={c.label}>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs font-medium text-muted-foreground">{c.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="font-mono text-2xl font-semibold">{c.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Transaksi per Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={counts} margin={{ left: -20 }}>
                <XAxis dataKey="status" tick={{ fontSize: 12 }} axisLine={{ stroke: "hsl(var(--border))" }} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted))" }}
                  contentStyle={{ borderRadius: 10, border: "1px solid hsl(var(--border))", fontSize: 12 }}
                />
                <Bar dataKey="jumlah" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
