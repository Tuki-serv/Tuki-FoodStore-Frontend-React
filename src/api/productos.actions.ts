import { get, post, put, remove } from "./apiService";
import type { IProducto, IProductoResponse, IProductoCreate } from "../types/IProductos";

export const getProductos = (params?: string) => 
  get<IProductoResponse>(`/productos/${params || ""}`);

export const getProductoById = (id: string | number) => 
  get<IProducto>(`/productos/${id}`);

export const crearProducto = (data: IProductoCreate) => 
  post<IProductoCreate, IProducto>("/productos/", data);

export const actualizarProducto = (id: number, data: IProductoCreate) => 
  put<IProductoCreate, IProducto>(`/productos/${id}`, data);

export const eliminarProducto = (id: number) => 
  remove<any>(`/productos/${id}`);