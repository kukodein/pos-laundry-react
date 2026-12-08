import { Printer, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SHOP_ADDR, SHOP_NAME } from "@/lib/data";
import { rupiah } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

function Perforation() {
  return (
    <div className="flex justify-center gap-1 bg-background px-4" aria-hidden="true">
      {Array.from({ length: 22 }).map((_, i) => (
        <span key={i} className="block h-2 w-2 shrink-0 rounded-full bg-muted" />
      ))}
    </div>
  );
}

export default function ReceiptPage() {
  const { lastReceipt, toast } = useAppStore();
  const navigate = useNavigate();

  if (!lastReceipt) {
    return (
      <div className="p-4 md:p-6">
        <p className="text-sm text-muted-foreground">
          Belum ada transaksi yang dibuat pada sesi ini. Buat transaksi baru dulu di halaman "Transaksi Baru" untuk
          melihat contoh struk.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center p-4 md:p-6">
      <div className="w-full max-w-sm">
        <div className="rounded-t-2xl border border-b-0 bg-card px-6 pb-4 pt-6">
          <div className="mb-4 text-center">
            <div className="font-bold">{SHOP_NAME}</div>
            <div className="text-[11px] text-muted-foreground">{SHOP_ADDR}</div>
          </div>
          <div className="mb-1 flex justify-between text-xs text-muted-foreground">
            <span>No. Struk</span>
            <span className="font-mono">{lastReceipt.id}</span>
          </div>
          <div className="mb-1 flex justify-between text-xs text-muted-foreground">
            <span>Pelanggan</span>
            <span>{lastReceipt.customer}</span>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Waktu</span>
            <span className="font-mono">{lastReceipt.time}</span>
          </div>
        </div>

        <Perforation />

        <div className="border-x bg-card px-6 py-4">
          <ul className="space-y-2">
            {lastReceipt.items.map((item, idx) => (
              <li key={idx} className="flex justify-between font-mono text-xs">
                <span>
                  {item.name} ×{item.qty}
                  {item.unit}
                </span>
                <span>{rupiah(item.qty * item.price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-baseline justify-between border-t border-dashed pt-3">
            <span className="text-sm font-semibold">Total</span>
            <span className="font-mono text-lg font-bold text-primary">{rupiah(lastReceipt.total)}</span>
          </div>
        </div>

        <Perforation />

        <div className="rounded-b-2xl border border-t-0 bg-card px-6 pb-6 pt-4 text-center">
          <div className="text-[11px] text-muted-foreground">Terima kasih telah mencuci di sini</div>
        </div>
      </div>

      <div className="mt-5 flex w-full max-w-sm gap-3">
        <Button className="flex-1" onClick={() => window.print()}>
          <Printer className="size-4" /> Cetak
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => toast("Fitur kirim struk akan aktif setelah integrasi backend.")}
        >
          <Send className="size-4" /> Kirim
        </Button>
      </div>

      <button onClick={() => navigate("/queue")} className="mt-4 text-xs text-muted-foreground underline">
        Lihat di halaman Antrian
      </button>
    </div>
  );
}
