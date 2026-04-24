import React from 'react';
import { useForm } from '../../hooks/useForm';
import type { ICategoriaCreate, ICategoriaBase } from '../../types/ICategoria';

interface CategoriaFormProps {
  onSubmit: (data: ICategoriaCreate) => void;
  isPending: boolean;
  categorias: ICategoriaBase[];
  initialData?: ICategoriaCreate;
}

export const CategoriaForm = ({ onSubmit, isPending, categorias, initialData }: CategoriaFormProps) => {
  const { values, handleChange } = useForm<ICategoriaCreate>(
    initialData ?? { nombre: '', descripcion: '', parent_id: null }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-black uppercase text-slate-400 mb-1">Nombre</label>
        <input 
          name="nombre" value={values.nombre} onChange={handleChange} required
          className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-xs font-black uppercase text-slate-400 mb-1">Descripción</label>
        <textarea 
          name="descripcion" value={values.descripcion ?? ''} onChange={handleChange}
          className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-xs font-black uppercase text-slate-400 mb-1">Categoría Padre (opcional)</label>
        <select 
          name="parent_id" 
          value={values.parent_id ?? ''} 
          onChange={handleChange}
          className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">— Sin padre —</option>
          {categorias.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
          ))}
        </select>
      </div>
      <button 
        type="submit" disabled={isPending}
        className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {isPending ? 'Guardando...' : 'Confirmar'}
      </button>
    </form>
  );
};