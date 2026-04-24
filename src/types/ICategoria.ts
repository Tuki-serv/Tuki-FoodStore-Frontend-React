// src/types/ICategoria.ts
import type { IProductoBase } from "./IProductos";

export interface ICategoriaBase {
  id: number;
  nombre: string;
  descripcion: string;
  parent_id?: number | null; 
  imagen_url?: string | null;
}

export interface IProductoCategoriaRead {
  producto_id: number;
  categoria_id: number;
  es_principal: boolean;
  producto?: IProductoBase;
  categoria?: ICategoriaBase;
}

export interface ICategoria extends ICategoriaBase {
  parent?: ICategoriaBase | null;
  hijos?: ICategoriaBase[];
  productos_links?: IProductoCategoriaRead[];
}

export interface ICategoriaResponse {
  data: ICategoria[];
}

export interface ICategoriaCreate {
  nombre: string;
  descripcion: string;
  parent_id?: number | null;
}