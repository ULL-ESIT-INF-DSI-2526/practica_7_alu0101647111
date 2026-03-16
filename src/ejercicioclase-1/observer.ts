import { Order } from "./order.js";

/**
 * Interfaz para las clases observadores
 */
export interface Observer {
  update(order: Order): void;
}