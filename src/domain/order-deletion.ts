export interface OrderDeletionDependencies {
  payments: number;
  stockMovements: number;
  activeReservations: number;
}

export type OrderDeletionDecision =
  | { action: "delete" }
  | { action: "block"; reason: string };

/**
 * Decides whether an order can be permanently deleted.
 *
 * Financial and inventory records are immutable ledgers: deleting the order
 * would silently alter collected money or stock, so those orders must be
 * cancelled instead. Active reservations also block deletion because they
 * hold stock for this order.
 *
 * Technical and auxiliary records (status events, diagnostics, quotes,
 * attachments, released reservations, linked service requests) do not block:
 * the worker snapshots them into the audit trail and removes or unlinks them
 * together with the order.
 */
export function determineOrderDeletionAction(
  dependencies: OrderDeletionDependencies
): OrderDeletionDecision {
  if ((dependencies.payments || 0) > 0) {
    return {
      action: "block",
      reason: "No se puede eliminar: la orden tiene pagos registrados. Cancelala para conservar la trazabilidad financiera."
    };
  }
  if ((dependencies.stockMovements || 0) > 0) {
    return {
      action: "block",
      reason: "No se puede eliminar: la orden tiene movimientos de inventario asociados. Cancelala para conservar la trazabilidad."
    };
  }
  if ((dependencies.activeReservations || 0) > 0) {
    return {
      action: "block",
      reason: "No se puede eliminar: la orden tiene repuestos reservados. Liberá las reservas antes de eliminarla."
    };
  }
  return { action: "delete" };
}
