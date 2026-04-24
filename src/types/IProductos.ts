import type { IProductoCategoriaRead } from "./ICategoria";
import type { IProductoIngredienteRead } from "./IIngredientes";

export interface IProductoBase {
  id: number;
  nombre: string;
  descripcion: string;
  precio_base: number;
  stock_cantidad: number;
  imagen_url?: string | null;
}

export interface IProducto extends IProductoBase {
  categorias_links?: IProductoCategoriaRead[];
  ingredientes_links?: IProductoIngredienteRead[];
}

export interface IProductoResponse {
  data: IProducto[];
  total: number;
}

export interface IProductoCreate {
  nombre: string;
  descripcion: string;
  precio_base: number;
  stock_cantidad: number;
  categoria_ids: number[];
  ingrediente_ids: number[];
}