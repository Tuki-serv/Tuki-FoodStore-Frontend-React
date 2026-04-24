import { Link, Outlet } from "react-router-dom";

export const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-blue-900 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-black tracking-tighter text-orange-400 hover:scale-105 transition-transform">
              TUKI-FOOD
            </Link>
            
            <div className="flex gap-6 font-semibold text-sm uppercase tracking-wide">
              <Link to="/categorias" className="hover:text-orange-300 transition-colors">Categorías</Link>
              <Link to="/ingredientes" className="hover:text-orange-300 transition-colors">Ingredientes</Link>
              <Link to="/productos" className="hover:text-orange-300 transition-colors">Productos</Link>
            </div>
          </div>

          <div className="text-[10px] bg-blue-800 px-2 py-1 rounded border border-blue-700 font-mono text-blue-300">
            v1.0.0-PROD
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t p-4 text-center text-gray-400 text-xs">
        &copy; {new Date().getFullYear()} Tuki-FoodStore - Backend: FastAPI | Frontend: React
      </footer>
    </div>
  );
};