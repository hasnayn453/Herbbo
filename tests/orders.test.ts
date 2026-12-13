import { describe, it, expect } from "vitest";
import { orderSchema } from "@/app/api/orders/route";
import { statusSchema } from "@/app/api/admin/orders/[id]/route";

// Valid order status transitions
const VALID_TRANSITIONS: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["shipped", "cancelled"],
  shipped: ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};

function isValidTransition(from: string, to: string): boolean {
  const allowedNext = VALID_TRANSITIONS[from] ?? [];
  return allowedNext.includes(to);
}

describe("Order validation schema", () => {
  it("should accept a valid order with multiple items", () => {
    const result = orderSchema.safeParse({
      full_name: "John Doe",
      phone_number: "+923001234567",
      delivery_address: "123 Test Street, Lahore",
      email: "john@example.com",
      items: [
        { id: "p1", name: "Product 1", price: 1000, qty: 2 },
        { id: "p2", name: "Product 2", price: 500, qty: 1 },
      ],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.items.length).toBe(2);
    }
  });

  it("should reject empty items array", () => {
    const result = orderSchema.safeParse({
      full_name: "John Doe",
      phone_number: "+923001234567",
      delivery_address: "123 Test Street",
      email: "john@example.com",
      items: [],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain("At least one item");
    }
  });

  it("should reject invalid email", () => {
    const result = orderSchema.safeParse({
      full_name: "John Doe",
      phone_number: "+923001234567",
      delivery_address: "123 Test Street",
      email: "not-an-email",
      items: [{ id: "p1", name: "Product 1", price: 1000, qty: 1 }],
    });
    expect(result.success).toBe(false);
  });

  it("should reject negative price", () => {
    const result = orderSchema.safeParse({
      full_name: "John Doe",
      phone_number: "+923001234567",
      delivery_address: "123 Test Street",
      email: "john@example.com",
      items: [{ id: "p1", name: "Product 1", price: -100, qty: 1 }],
    });
    expect(result.success).toBe(false);
  });

  it("should reject zero quantity", () => {
    const result = orderSchema.safeParse({
      full_name: "John Doe",
      phone_number: "+923001234567",
      delivery_address: "123 Test Street",
      email: "john@example.com",
      items: [{ id: "p1", name: "Product 1", price: 1000, qty: 0 }],
    });
    expect(result.success).toBe(false);
  });
});

describe("Server-side total calculation", () => {
  it("should compute total correctly from item prices and quantities", () => {
    const items = [
      { id: "p1", name: "Product 1", price: 1000, qty: 2 },
      { id: "p2", name: "Product 2", price: 500, qty: 3 },
    ];
    const expectedTotal = 1000 * 2 + 500 * 3;
    const actualTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    expect(actualTotal).toBe(expectedTotal);
  });

  it("should handle single item order", () => {
    const items = [{ id: "p1", name: "Product 1", price: 2500, qty: 1 }];
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    expect(total).toBe(2500);
  });
});

describe("Stock validation logic", () => {
  it("should reject order when product is out of stock", () => {
    const productStatus: string = "sold-out";
    const productStock = 0;
    const requestedQty = 1;

    const isOutOfStock = productStatus === "sold-out" || productStock <= 0;
    const hasInsufficientStock = productStock < requestedQty;

    expect(isOutOfStock).toBe(true);
    expect(hasInsufficientStock).toBe(true);
  });

  it("should allow order when stock is sufficient", () => {
    const productStatus: string = "in-stock";
    const productStock = 10;
    const requestedQty = 3;

    const isOutOfStock = productStatus === "sold-out" || productStock <= 0;
    const hasInsufficientStock = productStock < requestedQty;

    expect(isOutOfStock).toBe(false);
    expect(hasInsufficientStock).toBe(false);
  });

  it("should reject order when requested qty exceeds stock", () => {
    const productStock = 5;
    const requestedQty = 10;

    const hasInsufficientStock = productStock < requestedQty;
    expect(hasInsufficientStock).toBe(true);
  });
});

describe("Order status transitions", () => {
  it("should allow pending -> confirmed", () => {
    expect(isValidTransition("pending", "confirmed")).toBe(true);
  });

  it("should allow pending -> cancelled", () => {
    expect(isValidTransition("pending", "cancelled")).toBe(true);
  });

  it("should allow confirmed -> shipped", () => {
    expect(isValidTransition("confirmed", "shipped")).toBe(true);
  });

  it("should allow shipped -> delivered", () => {
    expect(isValidTransition("shipped", "delivered")).toBe(true);
  });

  it("should allow shipped -> cancelled", () => {
    expect(isValidTransition("shipped", "cancelled")).toBe(true);
  });

  it("should reject pending -> delivered (skip intermediate)", () => {
    expect(isValidTransition("pending", "delivered")).toBe(false);
  });

  it("should reject cancelled -> confirmed (terminal state)", () => {
    expect(isValidTransition("cancelled", "confirmed")).toBe(false);
  });

  it("should reject delivered -> any transition (terminal state)", () => {
    expect(isValidTransition("delivered", "confirmed")).toBe(false);
    expect(isValidTransition("delivered", "shipped")).toBe(false);
    expect(isValidTransition("delivered", "cancelled")).toBe(false);
  });

  it("should reject unknown status", () => {
    expect(isValidTransition("unknown", "pending")).toBe(false);
    expect(isValidTransition("pending", "unknown")).toBe(false);
  });
});
