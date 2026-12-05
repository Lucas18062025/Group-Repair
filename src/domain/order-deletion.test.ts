import { describe, expect, it } from "vitest";
import { determineOrderDeletionAction, type OrderDeletionDependencies } from "./order-deletion";

const clean: OrderDeletionDependencies = {
  payments: 0,
  stockMovements: 0,
  activeReservations: 0
};

describe("order deletion policy", () => {
  it("allows deleting an order without financial or inventory history", () => {
    expect(determineOrderDeletionAction(clean)).toEqual({ action: "delete" });
  });

  it("blocks orders with payment transactions", () => {
    const decision = determineOrderDeletionAction({ ...clean, payments: 1 });
    expect(decision.action).toBe("block");
    if (decision.action === "block") expect(decision.reason).toMatch(/pagos/i);
  });

  it("blocks orders with stock movements", () => {
    const decision = determineOrderDeletionAction({ ...clean, stockMovements: 2 });
    expect(decision.action).toBe("block");
    if (decision.action === "block") expect(decision.reason).toMatch(/inventario/i);
  });

  it("blocks orders with active part reservations", () => {
    const decision = determineOrderDeletionAction({ ...clean, activeReservations: 1 });
    expect(decision.action).toBe("block");
    if (decision.action === "block") expect(decision.reason).toMatch(/reservados/i);
  });

  it("treats missing counters as zero", () => {
    const partial = { payments: 0 } as OrderDeletionDependencies;
    expect(determineOrderDeletionAction(partial)).toEqual({ action: "delete" });
  });
});
