import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CUSTOMERS, SERVICES } from "@/lib/data";
import { rupiah } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

type CartItem = { name: string; qty: number; unit: string; price: number };

export default function POSPage() {
  const { addTransaction } = useAppStore();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(CUSTOMERS[0]);
  const [customCustomer, setCustomCustomer] = useState("");
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [qty, setQty] = useState("1");
  const [cart, setCart] = useState<CartItem[]>([]);

  const service = SERVICES.find((s) => s.id === serviceId)!;
  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0);
  const finalCustomer = customCustomer.trim() || customer;

  const addItem = () => {
    const q = Number(qty);
    if (!q || q <= 0) return;
    setCart((c) => [...c, { name: service.name, unit: service.unit, qty: q, price: service.price }]);
    setQty("1");
  };
  const removeItem = (idx: number) => setCart((c) => c.filter((_, i) => i !== idx));

  const handleSave = () => {
    if (cart.length === 0) return;
    addTransaction({ customer: finalCustomer, items: cart, total });
    setCart([]);
    setCustomCustomer("");
    navigate("/receipt");
  };

  return (
    <div className="p-4 md:p-6">
      <p className="mb-6 text-sm text-muted-foreground">
        Input pesanan — belum tersambung ke sistem, hanya simulasi di layar ini.
      </p>

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Pelanggan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Select value={customer} onValueChange={setCustomer}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CUSTOMERS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                value={customCustomer}
                onChange={(e) => setCustomCustomer(e.target.value)}
                placeholder="Atau ketik nama pelanggan baru"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Tambah Layanan</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <Select value={serviceId} onValueChange={setServiceId}>
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICES.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name} — {rupiah(s.price)}/{s.unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  className="w-full sm:w-24"
                />
              </div><div className="flex flex-col gap-2 sm:flex-row">
                <Button onClick={addItem}>
                  <Plus className="size-4" /> Tambah
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Item di Keranjang</CardTitle>
            </CardHeader>
            <CardContent>
              {cart.length === 0 ? (
                <p className="text-sm text-muted-foreground">Belum ada item ditambahkan.</p>
              ) : (
                <ul className="space-y-2">
                  {cart.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between text-sm">
                      <span>
                        {item.name} × {item.qty} {item.unit}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono">{rupiah(item.qty * item.price)}</span>
                        <button onClick={() => removeItem(idx)} aria-label="Hapus item" className="text-destructive">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="lg:sticky">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Ringkasan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-1 flex justify-between text-sm">
                <span>Pelanggan</span>
                <span className="font-medium">{finalCustomer}</span>
              </div>
              <div className="mb-4 flex justify-between text-sm">
                <span>Jumlah item</span>
                <span className="font-medium">{cart.length}</span>
              </div>
              <div className="mb-5 flex items-baseline justify-between border-t border-dashed pt-3">
                <span className="text-sm font-semibold">Total</span>
                <span className="font-mono text-xl font-bold text-primary">{rupiah(total)}</span>
              </div>
              <Button className="w-full" size="lg" disabled={cart.length === 0} onClick={handleSave}>
                Simpan &amp; Buat Struk
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
