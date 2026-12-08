import { Navigate, Route, Routes } from "react-router-dom";
import { AppStoreProvider } from "@/store/app-store";
import { ProtectedLayout } from "@/components/layout/protected-layout";
import LoginPage from "@/pages/login-page";
import DashboardPage from "@/pages/dashboard-page";
import POSPage from "@/pages/pos-page";
import ReceiptPage from "@/pages/receipt-page";
import QueuePage from "@/pages/queue-page";

export default function App() {
  return (
    <AppStoreProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/pos" element={<POSPage />} />
          <Route path="/receipt" element={<ReceiptPage />} />
          <Route path="/queue" element={<QueuePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AppStoreProvider>
  );
}
