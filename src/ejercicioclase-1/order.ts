import { OrderStatus } from "./orderstatus.js";

/**
 * Interfaz para definir un pedidio con su id, su estado y sus elementos
 */
export type Order = {
  id: number, 
  status: OrderStatus,
  items: string[]
}