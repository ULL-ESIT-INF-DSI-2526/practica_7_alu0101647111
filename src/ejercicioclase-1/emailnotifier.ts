import { Observer } from "./observer.js";
import { Order } from "./order.js";

/**
 * Observador que puede estar observanso a un observable
 */
export class EmailNotifier implements Observer {
  update(order: Order): void {
    console.log(
      `[EMAIL] Notificacion con pedido ${order.id}. Estado actual: ${order.status}`
    );
  }
}