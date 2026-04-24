import React from 'react';
import { useForm } from '../../hooks/useForm';
import type { IIngredienteCreate } from '../../types/IIngredientes';

interface IngredienteFormProps {
  onSubmit: (data: IIngredienteCreate) => void;
  isPending: boolean;
  initialData?: IIngredienteCreate;
}

export const IngredienteForm = ({ onSubmit, isPending, initialData }: IngredienteFormProps) => {
  const { values, handleChange } = useForm<IIngredienteCreate>(
    initialData ?? { nombre: '', descripcion: '', es_alergeno: false }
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
          className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      <div>
        <label className="block text-xs font-black uppercase text-slate-400 mb-1">Descripción</label>
        <textarea 
          name="descripcion" value={values.descripcion ?? ''} onChange={handleChange}
          className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-xl">
        <input 
          type="checkbox" id="es_alergeno" name="es_alergeno"
          checked={values.es_alergeno}
          onChange={handleChange}
          className="w-5 h-5 accent-red-500"
        />
        <label htmlFor="es_alergeno" className="text-sm font-bold text-red-700 cursor-pointer">
          ¿Es un alérgeno crítico?
        </label>
      </div>
      <button 
        type="submit" disabled={isPending}
        className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 disabled:opacity-50 transition-colors"
      >
        {isPending ? 'Guardando...' : 'Confirmar'}
      </button>
    </form>
  );
};