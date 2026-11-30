import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./context/AuthProvider";
import { RutaProtegida } from "./components/RutaProtegida";
import { LayoutApp } from "./components/layout/LayoutApp";
import Login from "./pages/auth/Login";
import Registro from "./pages/auth/Registro";
import Inicio from "./pages/Inicio";
import NuevoReporte from "./pages/NuevoReporte";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});

export default function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route element={<RutaProtegida />}>
              <Route element={<LayoutApp />}>
                <Route path="/" element={<Inicio />} />
                <Route path="/reportes/nuevo" element={<NuevoReporte />} />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}