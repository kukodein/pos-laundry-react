import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { STATUS_BADGE_VARIANT, STATUS_FLOW } from "@/lib/data";
import { rupiah } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

export default function QueuePage() {
  const { transactions, advanceStatus } = useAppStore();

  return (
    <div className="p-4 md:p-6">
      <p className="mb-6 text-sm text-muted-foreground">
        Perubahan status hanya tersimpan sementara di sesi ini.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {transactions.map((t) => {
          const nextIdx = STATUS_FLOW.indexOf(t.status) + 1;
          const next = STATUS_FLOW[nextIdx];
          return (
            <Card key={t.id} className="flex flex-col justify-between p-4">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-muted-foreground">{t.id}</span>
                  <Badge variant={STATUS_BADGE_VARIANT[t.status]}>{t.status}</Badge>
                </div>
                <div className="truncate text-sm font-medium">{t.customer}</div>
                <div className="truncate text-xs text-muted-foreground">
                  {t.items.map((i) => i.name).join(", ")}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-sm font-semibold">{rupiah(t.total)}</span>
                {next ? (
                  <Button size="sm" onClick={() => advanceStatus(t.id)}>
                    → {next}
                  </Button>
                ) : (
                  <span className="text-[11px] text-muted-foreground">Selesai diambil</span>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
