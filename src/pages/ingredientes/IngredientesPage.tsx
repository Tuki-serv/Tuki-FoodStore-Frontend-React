import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getIngredientes, crearIngrediente, actualizarIngrediente, eliminarIngrediente } from '../../api/ingredientes.actions';
import type { IIngrediente, IIngredienteCreate } from '../../types/IIngredientes';
import { QueryWrapper } from '../../components/data/QueryWrapper';
import { DataGrid } from '../../components/ui/DataGrid';
import { ItemCard } from '../../components/ui/ItemCard';
import { Modal } from '../../components/ui/Modal';
import { IngredienteForm } from '../../components/forms/IngredienteForm';

export const IngredientesPage = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState<IIngrediente | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const { data, isLoading, isError, error } = useQuery({ 
    queryKey: ['ingredientes'], 
    queryFn: getIngredientes 
  });

  const createMutation = useMutation({
    mutationFn: crearIngrediente,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredientes'] });
      setIsModalOpen(false);
      setErrorMsg(null);
    },
    onError: (err: any) => setErrorMsg(err.message)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: IIngredienteCreate }) => actualizarIngrediente(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredientes'] });
      setIsModalOpen(false);
      setEditando(null);
      setErrorMsg(null);
    },
    onError: (err: any) => setErrorMsg(err.message)
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => eliminarIngrediente(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredientes'] });
      setDeleteError(null);
    },
    onError: (err: any) => setDeleteError(err.message)
  });

  const handleSubmit = (datos: IIngredienteCreate) => {
    if (editando) {
      updateMutation.mutate({ id: editando.id, data: datos });
    } else {
      createMutation.mutate(datos);
    }
  };

  const handleEditar = (ing: IIngrediente) => {
    setEditando(ing);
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
        <header className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Despensa</h1>
            <p className="text-slate-500">Administrá los insumos de tus platos.</p>
          </div>
          <button onClick={handleNuevo} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-bold transition-all active:scale-95 shadow-md">
            + Nuevo Ingrediente
          </button>
        </header>

        {deleteError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
            {deleteError}
          </div>
        )}

        <DataGrid columns={4}>
          {data?.data.map((ing) => (
            <ItemCard 
              key={ing.id} id={ing.id} title={ing.nombre}
              badge={ing.es_alergeno ? "⚠️ Alérgeno" : undefined}
              targetPath="/ingredientes"
              onDelete={handleDelete}
              onEdit={() => handleEditar(ing)}
            />
          ))}
        </DataGrid>

        <Modal 
          isOpen={isModalOpen} 
          onClose={() => { setIsModalOpen(false); setEditando(null); setErrorMsg(null); }}
          title={editando ? `Editar: ${editando.nombre}` : 'Nuevo Ingrediente'}
        >
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
              {errorMsg}
            </div>
          )}
          <IngredienteForm 
            onSubmit={handleSubmit}
            isPending={isPending}
            initialData={editando ? { nombre: editando.nombre, descripcion: editando.descripcion ?? '', es_alergeno: editando.es_alergeno } : undefined}
          />
        </Modal>
      </div>
    </QueryWrapper>
  );
};