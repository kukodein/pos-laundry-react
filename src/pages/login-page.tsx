import { Droplets } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { SHOP_NAME } from "@/lib/data";
import { useAppStore } from "@/store/app-store";

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.9 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 18.9 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.6 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.3 0 10.2-2 13.8-5.3l-6.4-5.4C29.3 35 26.8 36 24 36c-5.4 0-9.9-3.1-11.3-7.5l-6.6 5.1C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1 2.9-3 5.3-5.6 6.9l6.4 5.4C39.9 37.3 44 31.5 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function LoginPage() {
  const { login } = useAppStore();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center px-6 py-16">
      <div className="mb-8 flex flex-col items-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary">
          <Droplets className="size-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">{SHOP_NAME}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sistem Kasir Toko</p>
      </div>

      <Card className="w-full max-w-sm p-6">
        <button
          onClick={handleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-xl border py-2.5 text-sm font-medium transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]"
        >
          <GoogleIcon />
          Masuk dengan Google
        </button>
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          Preview UI — tombol ini langsung membuka Dashboard tanpa proses autentikasi sungguhan.
        </p>
      </Card>
    </div>
  );
}
