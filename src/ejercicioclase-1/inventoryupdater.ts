import { Observer } from "./observer.js";
import { Order } from "./order.js";

/**
 * Observador que puede estar observanso a un observable
 */
export class InventoryUpdater implements Observer {
  update(order: Order): void {
    console.log(
      `[INVENTARIO] Actualizando inventario con pedido ${order.id}. Estado actual: ${order.status}`
    );
  }
}
