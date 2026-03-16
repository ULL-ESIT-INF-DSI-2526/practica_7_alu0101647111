import { Observable } from "./observable.js";
import { Observer } from "./observer.js";
import { OrderStatus } from "./orderstatus.js";
import { Order } from "./order.js";


/**
 * Clase para representar todo el manejo de pedidos, esta es nuestra clase que va a ser observada
 */
export class OrderManager implements Observable {
  private observers: Observer[] = [];
  private orders: Order[] = [];

  /**
   * Funcion para añadir un observador
   * @param observer - Observador a añadir
   */
  subscribe(observer: Observer) {
    if (this.observers.includes(observer)) {
      throw new Error('The observer had already been subscribed');
    } else {
      this.observers.push(observer);
    }
  }

  /**
   * Función para eliminar un observador
   * @param observer - Observador a eliminar
   */
  unsubscribe(observer: Observer) {
    const index = this.observers.indexOf(observer);
    if (index === -1) {
      throw new Error('The observer has not been subscribed');
    } else {
      this.observers.splice(index, 1);
    }
  }

  /**
   * Duncion para notificar a los observadores usando su función update
   * @param order - Pedido que actualiza el registro
   */
  notify(order: Order): void {
    this.observers.forEach(observer => observer.update(order));
  }

  /**
   * Funcion para añadir un pedido
   * @param order - Pedido a añadir
   */
  addOrder(order: Order): void {
    // Primero vemos si ya existe un pedido con el mismo id y si es asi mandamos un error 
    const existingOrder = this.orders.find(o => o.id === order.id);
    if (existingOrder) {
      throw new Error(`El pedido con id ${order.id} ya existe`);
    }

    this.orders.push(order);
    this.notify(order);
  }

  /**
   * Funcion para buscar un pedido con su id
   * @param id - Id del pedido a buscar
   * @returns Retornamos el pedido si lo encontramos o undefined sino
   */
  getOrder(id: number): Order | undefined {
    return this.orders.find(order => order.id === id);
  }

  /**
   * Funcion para actualizar el estado de un pedido en nuestro registro
   * @param id - Id del pedido a acyualizar
   * @param newStatus - Nuevo estado del pedido
   * @returns No retornamos nada pero notificamos a los observadores
   */
  updateOrderStatus(id: number, newStatus: OrderStatus): void {
    const order = this.orders.find(o => o.id === id);
    if (!order) {
      throw new Error(`Pedido con id ${id} no encontrado`);
    }
    if (order.status === newStatus) {
      return;
    }
    order.status = newStatus;
    this.notify(order);
  }

}





