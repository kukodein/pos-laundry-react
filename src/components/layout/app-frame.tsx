import type { ReactNode } from "react";

/**
 * Membingkai seluruh aplikasi (sidebar + konten) di tengah layar dengan lebar
 * maksimum seukuran tablet, sesuai revisi: "batas lebar seukuran tablet berlaku
 * untuk seluruh aplikasi, termasuk sidebar", bukan hanya area konten.
 */
export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh bg-muted py-0 md:py-6">
      <div className="mx-auto flex min-h-svh w-full max-w-[860px] overflow-hidden bg-background md:min-h-[calc(100svh-3rem)] md:rounded-2xl md:border md:shadow-sm">
        {children}
      </div>
    </div>
  );
}
