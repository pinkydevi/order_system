
import { NextResponse } from "next/server";
import { connectToMongoDB } from "@/lib/mongodb";



// Demo product
const products = {
  "product-1": {
    name: "Premium T-Shirt",
    price: 500,
  },
};

// Create index once per server instance
let indexPromise;

async function getOrdersCollection() {
  const client = await connectToMongoDB();

  const db = client.db("orderDb");

  const orders = db.collection("orders");

  if (!indexPromise) {
    indexPromise = orders.createIndex(
      { idempotencyKey: 1 },
      { unique: true }
    ).catch((error) => {
      indexPromise = null;
      throw error;
    });
  }

  await indexPromise;

  return orders;
}

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      productId,
      quantity,
      idempotencyKey,
    } = body;

    // 1. Validate request

    if (
      typeof idempotencyKey !== "string" ||
      idempotencyKey.length < 16 ||
      idempotencyKey.length > 100
    ) {
      return NextResponse.json(
        { message: "Invalid idempotency key" },
        { status: 400 }
      );
    }

    if (
      typeof productId !== "string" ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 100
    ) {
      return NextResponse.json(
        { message: "Invalid order information" },
        { status: 400 }
      );
    }

    // 2. Find product from backend

    const product = products[productId];

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    // 3. Connect MongoDB

    const orders = await getOrdersCollection();

    // 4. Check existing order

    const existingOrder = await orders.findOne({
      idempotencyKey,
    });

    if (existingOrder) {
      // Same key must represent same order
      if (
        existingOrder.productId !== productId ||
        existingOrder.quantity !== quantity
      ) {
        return NextResponse.json(
          { message: "Idempotency key payload mismatch" },
          { status: 409 }
        );
      }

      return NextResponse.json({
        success: true,
        duplicate: true,
        message: "Order already exists",
        order: {
          id: existingOrder._id.toString(),
          productName: existingOrder.productName,
          quantity: existingOrder.quantity,
          totalPrice: existingOrder.totalPrice,
        },
      });
    }

    // 5. Calculate price on backend

    const totalPrice = product.price * quantity;

    const newOrder = {
      idempotencyKey,

      productId,
      productName: product.name,

      price: product.price,
      quantity,
      totalPrice,

      status: "pending",

      createdAt: new Date(),
    };

    // 6. Insert order

    try {
      const result = await orders.insertOne(newOrder);

      return NextResponse.json(
        {
          success: true,
          duplicate: false,
          message: "Order placed successfully",

          order: {
            id: result.insertedId.toString(),
            productName: product.name,
            quantity,
            totalPrice,
          },
        },
        { status: 201 }
      );

    } catch (error) {

      // 7. Handle simultaneous duplicate requests

      if (error.code === 11000) {
        const existing = await orders.findOne({
          idempotencyKey,
        });

        if (existing) {
          if (
            existing.productId !== productId ||
            existing.quantity !== quantity
          ) {
            return NextResponse.json(
              { message: "Idempotency key payload mismatch" },
              { status: 409 }
            );
          }

          return NextResponse.json({
            success: true,
            duplicate: true,
            message: "Order already exists",

            order: {
              id: existing._id.toString(),
              productName: existing.productName,
              quantity: existing.quantity,
              totalPrice: existing.totalPrice,
            },
          });
        }
      }

      throw error;
    }

  } catch (error) {
    console.error("Order API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
