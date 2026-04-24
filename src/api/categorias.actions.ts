import { get, post, put, remove } from "./apiService";
import type { ICategoria, ICategoriaResponse, ICategoriaCreate } from "../types/ICategoria";

export const getCategorias = () => get<ICategoriaResponse>("/categorias/");

export const getCategoriaById = (id: string | number) => get<ICategoria>(`/categorias/${id}`);

export const crearCategoria = (data: ICategoriaCreate) => 
  post<ICategoriaCreate, ICategoria>("/categorias/", data);

export const actualizarCategoria = (id: number, data: ICategoriaCreate) => 
  put<ICategoriaCreate, ICategoria>(`/categorias/${id}`, data);

export const eliminarCategoria = (id: number) => 
  remove<any>(`/categorias/${id}`);