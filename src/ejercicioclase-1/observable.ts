import { Observer } from "./observer.js";
import { Order } from "./order.js";

/**
 * Interfaz para las clases que van aq ser observadas
 */
export interface Observable {
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(order: Order): void;
}