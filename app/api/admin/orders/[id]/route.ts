import { NextResponse } from "next/server";
import { requireRole } from "@/app/actions/auth";
import { readDb, writeDb } from "@/lib/db";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await requireRole(["admin"]);
  if ("unauthorized" in auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if ("forbidden" in auth) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { status } = body;

  if (!status) {
    return NextResponse.json({ error: "Status is required" }, { status: 400 });
  }

  const db = readDb();
  const orderIndex = db.orders.findIndex((o: { id: string }) => o.id === id);

  if (orderIndex === -1) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  db.orders[orderIndex] = {
    ...db.orders[orderIndex],
    status,
  };
  writeDb(db);

  return NextResponse.json(db.orders[orderIndex]);
}
