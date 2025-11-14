// app/api/products/[category]/route.js
import dbConnect from "@/app/_lib/db/dbConnect";
import Product from "@/app/_lib/models/courseModel";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  try {
    await dbConnect(); // connect to MongoDB
    // const { category } = params;

    // Apply filter
    // const filter = category === "all" ? {} : { category };
    const products = await Product.find({}).sort({ createdAt: -1 });

    // Handle empty results
    if (!products || products.length === 0) {
      return NextResponse.json(
        { error: "No items were found for your query." },
        { status: 404 }
      );
    }

    // Return products
    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while fetching products",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
