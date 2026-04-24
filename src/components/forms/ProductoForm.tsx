import React from 'react';
import { useForm } from '../../hooks/useForm';
import type { IProductoCreate } from '../../types/IProductos';
import type { ICategoriaBase } from '../../types/ICategoria';
import type { IIngredienteBase } from '../../types/IIngredientes';

interface ProductoFormProps {
  onSubmit: (data: IProductoCreate) => void;
  isPending: boolean;
  categorias: ICategoriaBase[];
  ingredientes: IIngredienteBase[];
  initialData?: IProductoCreate;
}

export const ProductoForm = ({ onSubmit, isPending, categorias, ingredientes, initialData }: ProductoFormProps) => {
  const { values, handleChange, setAllValues } = useForm<IProductoCreate>(
    initialData ?? { nombre: '', descripcion: '', precio_base: 0, stock_cantidad: 0, categoria_ids: [], ingrediente_ids: [] }
  );

  const toggleCategoria = (id: number) => {
    const ids = values.categoria_ids.includes(id)
      ? values.categoria_ids.filter(c => c !== id)
      : [...values.categoria_ids, id];
    setAllValues({ ...values, categoria_ids: ids });
  };

  const toggleIngrediente = (id: number) => {
    const ids = values.ingrediente_ids.includes(id)
      ? values.ingrediente_ids.filter(i => i !== id)
      : [...values.ingrediente_ids, id];
    setAllValues({ ...values, ingrediente_ids: ids });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-black uppercase text-slate-400 mb-1">Nombre</label>
          <input name="nombre" value={values.nombre} onChange={handleChange} required
            className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-black uppercase text-slate-400 mb-1">Descripción</label>
          <textarea name="descripcion" value={values.descripcion} onChange={handleChange}
            className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label className="block text-xs font-black uppercase text-slate-400 mb-1">Precio ($)</label>
          <input type="number" name="precio_base" value={values.precio_base} onChange={handleChange} required
            className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label className="block text-xs font-black uppercase text-slate-400 mb-1">Stock</label>
          <input type="number" name="stock_cantidad" value={values.stock_cantidad} onChange={handleChange} required
            className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
      </div>

      <div className="border-t pt-4">
        <label className="block text-sm font-black text-slate-800 mb-2">Categorías</label>
        <div className="flex flex-wrap gap-2">
          {categorias.map(cat => (
            <label key={cat.id} className={`cursor-pointer px-3 py-1 rounded-full text-xs font-bold border transition-colors ${values.categoria_ids.includes(cat.id) ? 'bg-blue-100 border-blue-500 text-blue-700' : 'bg-white border-gray-300 text-gray-500'}`}>
              <input type="checkbox" className="hidden" checked={values.categoria_ids.includes(cat.id)} onChange={() => toggleCategoria(cat.id)} />
              {cat.nombre}
            </label>
          ))}
        </div>
      </div>

      <div className="border-t pt-4 border-b pb-4">
        <label className="block text-sm font-black text-slate-800 mb-2">Ingredientes</label>
        <div className="flex flex-wrap gap-2">
          {ingredientes.map(ing => (
            <label key={ing.id} className={`cursor-pointer px-3 py-1 rounded-full text-xs font-bold border transition-colors ${values.ingrediente_ids.includes(ing.id) ? 'bg-orange-100 border-orange-500 text-orange-700' : 'bg-white border-gray-300 text-gray-500'}`}>
              <input type="checkbox" className="hidden" checked={values.ingrediente_ids.includes(ing.id)} onChange={() => toggleIngrediente(ing.id)} />
              {ing.nombre}
            </label>
          ))}
        </div>
      </div>

      <button type="submit" disabled={isPending}
        className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 disabled:opacity-50 transition-colors shadow-lg mt-4">
        {isPending ? 'Guardando...' : 'Confirmar'}
      </button>
    </form>
  );
};