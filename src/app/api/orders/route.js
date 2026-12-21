
import { NextResponse } from "next/server";
import { connectToMongoDB } from "@/lib/mongodb";

const PRODUCT = {
  id: "product-1",
  name: "Premium Sneakers",
  price: 500,
};

let indexPromise;

export async function POST(request) {
  try {
    const body = await request.json();

    const { productId, quantity, idempotencyKey } = body;

    if (
      !idempotencyKey ||
      typeof idempotencyKey !== "string" ||
      !productId ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 10
    ) {
      return NextResponse.json(
        { message: "Invalid order information." },
        { status: 400 }
      );
    }

    if (productId !== PRODUCT.id) {
      return NextResponse.json(
        { message: "Product not found." },
        { status: 404 }
      );
    }

    const client = await connectToMongoDB();
    const db = client.db();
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

    const existingOrder = await orders.findOne({ idempotencyKey });

    if (existingOrder) {
      if (
        existingOrder.productId !== productId ||
        existingOrder.quantity !== quantity
      ) {
        return NextResponse.json(
          { message: "This order key was already used for another order." },
          { status: 409 }
        );
      }

      return NextResponse.json({
        success: true,
        order: {
          ...existingOrder,
          id: existingOrder._id.toString(),
        },
        alreadyExists: true,
      });
    }

    const totalPrice = PRODUCT.price * quantity;

    const newOrder = {
      idempotencyKey,
      productId: PRODUCT.id,
      productName: PRODUCT.name,
      price: PRODUCT.price,
      quantity,
      totalPrice,
      status: "pending",
      createdAt: new Date(),
    };

    const result = await orders.insertOne(newOrder);

    return NextResponse.json(
      {
        success: true,
        order: {
          ...newOrder,
          id: result.insertedId.toString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error.code === 11000) {
      try {
        const client = await connectToMongoDB();
        const orders = client.db().collection("orders");

        const existingOrder = await orders.findOne({
          idempotencyKey: (await request.clone().json()).idempotencyKey,
        });

        if (existingOrder) {
          return NextResponse.json({
            success: true,
            alreadyExists: true,
            order: {
              ...existingOrder,
              id: existingOrder._id.toString(),
            },
          });
        }
      } catch (duplicateError) {
        console.error("Duplicate order lookup failed:", duplicateError);
      }
    }

    console.error("Order API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong while placing your order." },
      { status: 500 }
    );
  }
}
