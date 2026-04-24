import { get, post, put, remove } from "./apiService";
import type { IIngrediente, IIngredienteResponse, IIngredienteCreate } from "../types/IIngredientes";

export const getIngredientes = () => get<IIngredienteResponse>("/ingredientes/");

export const getIngredienteById = (id: string | number) => 
  get<IIngrediente>(`/ingredientes/${id}`);

export const crearIngrediente = (data: IIngredienteCreate) => 
  post<IIngredienteCreate, IIngrediente>("/ingredientes/", data);

export const actualizarIngrediente = (id: number, data: IIngredienteCreate) => 
  put<IIngredienteCreate, IIngrediente>(`/ingredientes/${id}`, data);

export const eliminarIngrediente = (id: number) => 
  remove<any>(`/ingredientes/${id}`);