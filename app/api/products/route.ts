import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { requireRole } from "@/app/actions/auth";

export async function GET() {
  const db = readDb();
  return NextResponse.json(db.products);
}

export async function POST(req: Request) {
  const auth = await requireRole(["admin"]);
  if ("unauthorized" in auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if ("forbidden" in auth) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { name, price, stock, category, status, image, rating = 0, reviews = 0 } = body;

  if (!name || !price || !category) {
    return NextResponse.json(
      { error: "Missing required fields: name, price, category" },
      { status: 400 }
    );
  }

  const parsedPrice = Number(price);
  if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    return NextResponse.json({ error: "Price must be a positive number" }, { status: 400 });
  }

  const db = readDb();
  const newProduct = {
    id: `${category}-${Date.now()}`,
    name,
    price: parsedPrice,
    stock: Number(stock) || 0,
    category,
    status: status || "in-stock",
    image: image || "",
    rating: Number(rating) || 0,
    reviews: Number(reviews) || 0,
  };

  db.products.push(newProduct);
  writeDb(db);

  return NextResponse.json(newProduct, { status: 201 });
}

export async function DELETE(req: Request) {
  const auth = await requireRole(["admin"]);
  if ("unauthorized" in auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if ("forbidden" in auth) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
  }

  const db = readDb();
  const productIndex = db.products.findIndex((p: { id: string }) => p.id === id);

  if (productIndex === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  db.products.splice(productIndex, 1);
  writeDb(db);

  return NextResponse.json({ message: "Product deleted successfully" });
}

export async function PUT(req: Request) {
  const auth = await requireRole(["admin"]);
  if ("unauthorized" in auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if ("forbidden" in auth) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
  }

  const body = await req.json();
  const { name, price, stock, category, status, image, rating, reviews, description } = body;

  const db = readDb();
  const productIndex = db.products.findIndex((p: { id: string }) => p.id === id);

  if (productIndex === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const parsedPrice = price !== undefined ? Number(price) : db.products[productIndex].price;
  if (parsedPrice !== undefined && (!Number.isFinite(parsedPrice) || parsedPrice <= 0)) {
    return NextResponse.json({ error: "Price must be a positive number" }, { status: 400 });
  }

  db.products[productIndex] = {
    ...db.products[productIndex],
    ...(name !== undefined && { name }),
    ...(price !== undefined && { price: parsedPrice }),
    ...(stock !== undefined && { stock: Number(stock) }),
    ...(category !== undefined && { category }),
    ...(status !== undefined && { status }),
    ...(image !== undefined && { image }),
    ...(rating !== undefined && { rating: Number(rating) }),
    ...(reviews !== undefined && { reviews: Number(reviews) }),
    ...(description !== undefined && { description }),
  };

  writeDb(db);

  return NextResponse.json(db.products[productIndex]);
}
