import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCategorias, crearCategoria, actualizarCategoria, eliminarCategoria } from '../../api/categorias.actions';
import { QueryWrapper } from '../../components/data/QueryWrapper';
import { DataGrid } from '../../components/ui/DataGrid';
import { ItemCard } from '../../components/ui/ItemCard';
import { Modal } from '../../components/ui/Modal';
import { CategoriaForm } from '../../components/forms/CategoriaForm';
import type { ICategoria, ICategoriaCreate } from '../../types/ICategoria';

export const CategoriasPage = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState<ICategoria | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const { data, isLoading, isError, error } = useQuery({ 
    queryKey: ['categorias'], 
    queryFn: getCategorias 
  });

  const createMutation = useMutation({
    mutationFn: crearCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
      setIsModalOpen(false);
      setErrorMsg(null);
    },
    onError: (err: any) => setErrorMsg(err.message)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: ICategoriaCreate }) => actualizarCategoria(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
      setIsModalOpen(false);
      setEditando(null);
      setErrorMsg(null);
    },
    onError: (err: any) => setErrorMsg(err.message)
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => eliminarCategoria(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
      setDeleteError(null);
    },
    onError: (err: any) => setDeleteError(err.message)
  });

  const handleSubmit = (datos: ICategoriaCreate) => {
    if (editando) {
      updateMutation.mutate({ id: editando.id, data: datos });
    } else {
      createMutation.mutate(datos);
    }
  };

  const handleEditar = (cat: ICategoria) => {
    setEditando(cat);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleNuevo = () => {
    setEditando(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => deleteMutation.mutate(id);

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <QueryWrapper isLoading={isLoading} isError={isError} error={error}>
      <div className="flex flex-col gap-8">
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Categorías</h1>
          <button onClick={handleNuevo} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold transition-all active:scale-95">
            + Nueva Categoría
          </button>
        </div>

        {deleteError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
            {deleteError}
          </div>
        )}

        <DataGrid columns={3}>
          {data?.data.map((cat) => (
            <ItemCard 
              key={cat.id} id={cat.id} title={cat.nombre}
              description={cat.descripcion} targetPath="/categorias"
              onDelete={handleDelete}
              onEdit={() => handleEditar(cat)}
            />
          ))}
        </DataGrid>

        <Modal 
          isOpen={isModalOpen} 
          onClose={() => { setIsModalOpen(false); setEditando(null); setErrorMsg(null); }}
          title={editando ? `Editar: ${editando.nombre}` : 'Nueva Categoría'}
        >
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
              {errorMsg}
            </div>
          )}
          <CategoriaForm 
            onSubmit={handleSubmit}
            isPending={isPending}
            categorias={data?.data || []}
            initialData={editando ? { nombre: editando.nombre, descripcion: editando.descripcion, parent_id: editando.parent_id } : undefined}
          />
        </Modal>
      </div>
    </QueryWrapper>
  );
};