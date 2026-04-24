import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getIngredienteById } from '../../api/ingredientes.actions';
import { QueryWrapper } from '../../components/data/QueryWrapper';
import { RelationList } from '../../components/data/RelationList';

export const DetalleIngredientePage = () => {
  const { id } = useParams();
  const { data: ing, isLoading, isError, error } = useQuery({
    queryKey: ['ingrediente', id],
    queryFn: () => getIngredienteById(id as string),
    enabled: !!id
  });

  return (
    <QueryWrapper isLoading={isLoading} isError={isError} error={error}>
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-slate-900">{ing?.nombre}</h1>
            <p className="text-gray-500">{ing?.descripcion || "Sin descripción."}</p>
          </div>
          {ing?.es_alergeno && (
            <span className="bg-red-100 text-red-600 px-4 py-2 rounded-2xl font-black text-xs border border-red-200">
              ALÉRGENO
            </span>
          )}
        </header>

        <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Se encuentra en:</h3>
          <RelationList 
            accentColor="green"
            emptyMessage="Este ingrediente no se usa en ningún producto."
            items={ing?.productos_links?.map(link => ({
              id: link.producto_id,
              title: link.producto?.nombre || "Cargando...",
              subtitle: link.es_removible ? "Opcional" : "Obligatorio",
              targetPath: "/productos"
            })) || []}
          />
        </section>
      </div>
    </QueryWrapper>
  );
};