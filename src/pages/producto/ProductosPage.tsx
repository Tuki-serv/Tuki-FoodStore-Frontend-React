import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProductos, crearProducto, actualizarProducto, eliminarProducto } from '../../api/productos.actions';
import { getCategorias } from '../../api/categorias.actions';
import { getIngredientes } from '../../api/ingredientes.actions';
import { QueryWrapper } from '../../components/data/QueryWrapper';
import { DataGrid } from '../../components/ui/DataGrid';
import { ItemCard } from '../../components/ui/ItemCard';
import { Modal } from '../../components/ui/Modal';
import { ProductoForm } from '../../components/forms/ProductoForm';
import type { IProducto, IProductoCreate } from '../../types/IProductos';

export const ProductosPage = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState<IProducto | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const { data: productosData, isLoading, isError, error } = useQuery({ queryKey: ['productos'], queryFn: () => getProductos() });
  const { data: categoriasData } = useQuery({ queryKey: ['categorias'], queryFn: getCategorias });
  const { data: ingredientesData } = useQuery({ queryKey: ['ingredientes'], queryFn: getIngredientes });

  const createMutation = useMutation({
    mutationFn: crearProducto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
      setIsModalOpen(false);
      setErrorMsg(null);
    },
    onError: (err: any) => setErrorMsg(err.message)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: IProductoCreate }) => actualizarProducto(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
      setIsModalOpen(false);
      setEditando(null);
      setErrorMsg(null);
    },
    onError: (err: any) => setErrorMsg(err.message)
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => eliminarProducto(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
      setDeleteError(null);
    },
    onError: (err: any) => setDeleteError(err.message)
  });

  const handleSubmit = (datos: IProductoCreate) => {
    if (editando) {
      updateMutation.mutate({ id: editando.id, data: datos });
    } else {
      createMutation.mutate(datos);
    }
  };

  const handleEditar = (prod: IProducto) => {
    setEditando(prod);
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
    <QueryWrapper isLoading={isLoading} isError={isError} error={error} loadingMessage="Preparando el menú...">
      <div className="flex flex-col gap-8">
        <header className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Catálogo de Productos</h1>
            <p className="text-slate-500">Gestioná tus hamburguesas, bebidas y más.</p>
          </div>
          <button onClick={handleNuevo} className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md">
            + Nuevo Producto
          </button>
        </header>

        {deleteError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
            {deleteError}
          </div>
        )}

        <DataGrid columns={4}>
          {productosData?.data.map((prod) => (
            <ItemCard 
              key={prod.id} id={prod.id} title={prod.nombre}
              description={prod.descripcion} price={prod.precio_base}
              targetPath="/productos"
              onDelete={handleDelete}
              onEdit={() => handleEditar(prod)}
            />
          ))}
        </DataGrid>

        <Modal 
          isOpen={isModalOpen} 
          onClose={() => { setIsModalOpen(false); setEditando(null); setErrorMsg(null); }}
          title={editando ? `Editar: ${editando.nombre}` : 'Nuevo Producto'}
        >
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
              {errorMsg}
            </div>
          )}
          <ProductoForm 
            onSubmit={handleSubmit}
            isPending={isPending}
            categorias={categoriasData?.data || []}
            ingredientes={ingredientesData?.data || []}
            initialData={editando ? {
              nombre: editando.nombre,
              descripcion: editando.descripcion,
              precio_base: editando.precio_base,
              stock_cantidad: editando.stock_cantidad,
              categoria_ids: editando.categorias_links?.map(l => l.categoria_id) || [],
              ingrediente_ids: editando.ingredientes_links?.map(l => l.ingrediente_id) || []
            } : undefined}
          />
        </Modal>
      </div>
    </QueryWrapper>
  );
};