import type { IProductoBase } from "./IProductos";

export interface IIngredienteBase {
  id: number;
  nombre: string;
  descripcion: string | null;
  es_alergeno: boolean;
}

export interface IProductoIngredienteRead {
  producto_id: number;
  ingrediente_id: number;
  es_removible: boolean;
  producto?: IProductoBase;
  ingrediente?: IIngredienteBase;
}

export interface IIngrediente extends IIngredienteBase {
  productos_links?: IProductoIngredienteRead[];
}

export interface IIngredienteResponse {
  data: IIngrediente[];
  total: number;
}

export interface IIngredienteCreate {
  nombre: string;
  descripcion: string;
  es_alergeno: boolean;
}