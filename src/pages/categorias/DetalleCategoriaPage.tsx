import { useParams, Link } from 'react-router-dom'; // <--- AGREGAR Link al import
import { useQuery } from '@tanstack/react-query';
import { getCategoriaById } from '../../api/categorias.actions';
import { QueryWrapper } from '../../components/data/QueryWrapper';
import { RelationList } from '../../components/data/RelationList';

export const DetalleCategoriaPage = () => {
  const { id } = useParams();
  const { data: cat, isLoading, isError, error } = useQuery({
    queryKey: ['categoria', id],
    queryFn: () => getCategoriaById(id as string),
    enabled: !!id
  });

  return (
    <QueryWrapper isLoading={isLoading} isError={isError} error={error}>
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative">
          {/* BADGE: Indicador visual de jerarquía */}
          {cat?.parent_id ? (
            <span className="absolute top-6 right-6 bg-orange-100 text-orange-800 text-xs font-black px-3 py-1 rounded-full border border-orange-200 uppercase">
               Subcategoría
            </span>
          ) : (
            <span className="absolute top-6 right-6 bg-blue-100 text-blue-800 text-xs font-black px-3 py-1 rounded-full border border-blue-200 uppercase">
               Categoría Principal
            </span>
          )}

          <h1 className="text-4xl font-black text-slate-900 italic uppercase pr-32">{cat?.nombre}</h1>
          <p className="text-gray-500 mt-2">{cat?.descripcion}</p>

          {/* NUEVO: Mostrar el padre si existe con un Link navegable */}
          {cat?.parent && (
            <div className="mt-6 flex items-center gap-2 bg-slate-50 inline-flex px-4 py-2 rounded-xl border border-slate-200">
              <span className="text-sm font-bold text-slate-500">Depende de:</span>
              <Link 
                to={`/categorias/${cat.parent.id}`} 
                className="text-sm font-black text-orange-600 hover:text-orange-800 underline transition-colors"
              >
                {cat.parent.nombre}
              </Link>
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Subcategorías</h3>
            <RelationList 
              accentColor="orange"
              emptyMessage="Sin subcategorías."
              items={cat?.hijos?.map(sub => ({
                id: sub.id,
                title: sub.nombre,
                targetPath: "/categorias"
              })) || []}
            />
          </section>

          <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Productos</h3>
            <RelationList 
              accentColor="blue"
              emptyMessage="No hay productos en esta categoría."
              items={cat?.productos_links?.map(link => ({
                id: link.producto_id,
                title: link.producto?.nombre || "Cargando...",
                subtitle: `$${link.producto?.precio_base}`,
                targetPath: "/productos"
              })) || []}
            />
          </section>
        </div>
      </div>
    </QueryWrapper>
  );
};