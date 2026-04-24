import { Routes, Route } from "react-router-dom";
import { AdminLayout } from "./components/layout/AdminLayout";

import { CategoriasPage } from "./pages/categorias/CategoriasPage";
import { DetalleCategoriaPage } from "./pages/categorias/DetalleCategoriaPage";

import { IngredientesPage } from "./pages/ingredientes/IngredientesPage";
import { DetalleIngredientePage } from "./pages/ingredientes/DetalleIngredientePage";

import { ProductosPage } from "./pages/producto/ProductosPage";
import { DetalleProductoPage } from "./pages/producto/DetalleProductoPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={
          <div className="p-10 text-center">
            <h1 className="text-4xl font-black text-blue-900 italic">TUKI FOOD STORE</h1>
            <p className="text-gray-500 mt-4">Seleccioná un módulo en la barra superior para comenzar.</p>
          </div>
        } />
        
        <Route path="/categorias" element={<CategoriasPage />} />
        <Route path="/categorias/:id" element={<DetalleCategoriaPage />} />

        <Route path="/ingredientes" element={<IngredientesPage />} />
        <Route path="/ingredientes/:id" element={<DetalleIngredientePage />} />

        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/productos/:id" element={<DetalleProductoPage />} />
      </Route>
    </Routes>
  );
}