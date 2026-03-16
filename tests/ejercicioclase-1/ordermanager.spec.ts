import { describe, expect, test, vi } from "vitest";
import { Order } from "../../src/ejercicioclase-1/order.js";
import { OrderManager} from "../../src/ejercicioclase-1/ordermanager.js";
import { EmailNotifier } from "../../src/ejercicioclase-1/emailnotifier.js";
import { InventoryUpdater } from "../../src/ejercicioclase-1/inventoryupdater.js";




describe("Manager test", () => {
  const order1: Order = {id: 1, status: "pending", items: ["bolsa"]};
  const order2: Order = {id: 2, status: "pending", items: ["bolsa"]};
  let om1: OrderManager = new OrderManager;
  let en: EmailNotifier = new EmailNotifier;
  let iu: InventoryUpdater = new InventoryUpdater;
  test("prueba de add y get order", () => {

    om1.addOrder(order1); // Añadir order válida
    expect(om1.getOrder(1)).toBe(order1); // order añadida

    expect(om1.getOrder(2)).toBe(undefined); // order no añadida
    expect(() => om1.addOrder(order1)).toThrowError(); // Añadir order inválida
  
  });

  test("prueba de suscribir y desuscribir", () => {

    om1.subscribe(en); // Suscribir observer válido
    expect(() => om1.subscribe(en)).toThrowError(); // Suscribir observer inválido

    om1.unsubscribe(en); // Desuscribir observer válido
    expect(() => om1.unsubscribe(en)).toThrowError(); // Suscribir observer inválido

  });

  test("prueba de suscribir y desuscribir", () => {

    om1.subscribe(en); // Suscribir observer válido
    expect(() => om1.subscribe(en)).toThrowError(); // Suscribir observer inválido

    om1.unsubscribe(en); // Desuscribir observer válido
    expect(() => om1.unsubscribe(en)).toThrowError(); // Suscribir observer inválido

  });

  test("prueba de notificaciones", () => {
    const consoleSpy = vi.spyOn(console, 'log');

    om1.subscribe(en);
    om1.subscribe(iu);
    // Notificaciones de añadir order
    om1.addOrder(order2);
  
    expect(consoleSpy).toHaveBeenCalledWith(
      '[EMAIL] Notificacion con pedido 2. Estado actual: pending'
    );

    expect(consoleSpy).toHaveBeenCalledWith(
      `[INVENTARIO] Actualizando inventario con pedido 2. Estado actual: pending`
    );

    // Notificaciones de cambiar el estado de una order
    om1.updateOrderStatus(2, "confirmed");

    expect(consoleSpy).toHaveBeenCalledWith(
      '[EMAIL] Notificacion con pedido 2. Estado actual: confirmed'
    );  

    expect(consoleSpy).toHaveBeenCalledWith(
      `[INVENTARIO] Actualizando inventario con pedido 2. Estado actual: confirmed`
    );

    consoleSpy.mockRestore();

  });

  test("test de actualizar una order no encontrada", () => {

    
    expect(() => om1.updateOrderStatus(3, "confirmed")).toThrowError('Pedido con id 3 no encontrado'); // Suscribir observer inválido
    om1.updateOrderStatus(2, "confirmed"); // con el mismo estado no genera ninguna notificacion;

  });

});
