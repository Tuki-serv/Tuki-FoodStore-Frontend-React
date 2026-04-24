import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProductoById } from '../../api/productos.actions';

import { QueryWrapper } from '../../components/data/QueryWrapper';
import { RelationList } from '../../components/data/RelationList';

export const DetalleProductoPage = () => {
  const { id } = useParams();
  const { data: producto, isLoading, isError, error } = useQuery({
    queryKey: ['producto', id],
    queryFn: () => getProductoById(id as string),
    enabled: !!id
  });

  return (
    <QueryWrapper isLoading={isLoading} isError={isError} error={error}>
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-start">
          <div>
            <h1 className="text-5xl font-black text-slate-900 italic uppercase tracking-tighter">
              {producto?.nombre}
            </h1>
            <p className="text-xl text-green-600 font-bold mt-2">${producto?.precio_base}</p>
            <p className="text-gray-500 mt-4 text-lg leading-relaxed">{producto?.descripcion}</p>
          </div>
          <div className="flex flex-col gap-2">
             <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-xl text-xs font-black uppercase border border-blue-200">
               Stock: {producto?.stock_cantidad} uds
             </span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-slate-800 border-b pb-2">Categorías</h3>
            <RelationList 
              accentColor="blue"
              emptyMessage="Sin categorías asignadas."
              items={producto?.categorias_links?.map(link => ({
                id: link.categoria_id,
                title: link.categoria?.nombre || "Cargando...",
                badge: link.es_principal ? "Principal 🌟" : undefined,
                targetPath: "/categorias"
              })) || []}
            />
          </section>

          <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-slate-800 border-b pb-2">Ingredientes</h3>
            <RelationList 
              accentColor="orange"
              emptyMessage="Sin ingredientes (producto base)."
              items={producto?.ingredientes_links?.map(link => ({
                id: link.ingrediente_id,
                title: link.ingrediente?.nombre || "Cargando...",
                subtitle: link.es_removible ? "Removible" : "Fijo",
                badge: link.ingrediente?.es_alergeno ? "⚠️ Alérgeno" : undefined,
                targetPath: "/ingredientes"
              })) || []}
            />
          </section>
        </div>
      </div>
    </QueryWrapper>
  );
};